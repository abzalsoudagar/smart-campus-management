from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from datetime import date, datetime
from app.core.auth import get_current_active_user, require_faculty_or_admin, require_admin
from app.database.database import get_db
from app.database.models import Event, EventRegistration, Student, User, UserRole, EventStatus
from app.schemas.schemas import EventCreate, EventUpdate, EventResponse, EventRegistrationCreate, EventRegistrationResponse
from app.services.ai_service import get_ai_service

router = APIRouter(prefix="/events", tags=["Event Management"])


@router.post("/", response_model=EventResponse, status_code=status.HTTP_201_CREATED)
def create_event(
    event_data: EventCreate,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    event = Event(
        **event_data.model_dump(),
        created_by=current_user.id
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


@router.post("/{event_id}/generate-announcement")
def generate_event_announcement(
    event_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    ai_service = get_ai_service(db)
    announcement = ai_service.generate_event_announcement(
        current_user.id,
        event.title,
        event.description or "",
        event.event_date.strftime("%Y-%m-%d"),
        event.venue or "TBA"
    )
    
    return {"announcement": announcement}


@router.get("/", response_model=List[EventResponse])
def get_events(
    skip: int = 0,
    limit: int = 100,
    status: Optional[EventStatus] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    query = db.query(Event)
    
    if status:
        query = query.filter(Event.status == status.value)
    if start_date:
        query = query.filter(Event.event_date >= start_date)
    if end_date:
        query = query.filter(Event.event_date <= end_date)
    
    events = query.order_by(Event.event_date.asc()).offset(skip).limit(limit).all()
    return events


@router.get("/upcoming", response_model=List[EventResponse])
def get_upcoming_events(
    limit: int = 10,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    events = db.query(Event).filter(
        Event.status == EventStatus.UPCOMING.value,
        Event.event_date >= date.today()
    ).order_by(Event.event_date.asc()).limit(limit).all()
    return events


@router.get("/{event_id}", response_model=EventResponse)
def get_event(
    event_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event


@router.put("/{event_id}", response_model=EventResponse)
def update_event(
    event_id: int,
    event_update: EventUpdate,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Only creator or admin can update
    if current_user.role != UserRole.ADMIN and event.created_by != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to update this event")
    
    update_data = event_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        if field == "status" and value:
            setattr(event, field, value.value)
        else:
            setattr(event, field, value)
    
    db.commit()
    db.refresh(event)
    return event


@router.delete("/{event_id}")
def delete_event(
    event_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Only creator or admin can delete
    if current_user.role != UserRole.ADMIN and event.created_by != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this event")
    
    db.delete(event)
    db.commit()
    return {"message": "Event deleted successfully"}


# Event Registration routes
@router.post("/{event_id}/register", response_model=EventRegistrationResponse, status_code=status.HTTP_201_CREATED)
def register_for_event(
    event_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Only students can register
    if current_user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Only students can register for events")
    
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    if event.status != EventStatus.UPCOMING:
        raise HTTPException(status_code=400, detail="Event is not open for registration")
    
    if event.event_date < date.today():
        raise HTTPException(status_code=400, detail="Event has already passed")
    
    student = db.query(Student).filter(Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    
    # Check if already registered
    existing = db.query(EventRegistration).filter(
        EventRegistration.event_id == event_id,
        EventRegistration.student_id == student.id
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Already registered for this event")
    
    # Check capacity
    if event.max_participants:
        current_count = db.query(EventRegistration).filter(
            EventRegistration.event_id == event_id
        ).count()
        if current_count >= event.max_participants:
            raise HTTPException(status_code=400, detail="Event is full")
    
    registration = EventRegistration(
        event_id=event_id,
        student_id=student.id
    )
    db.add(registration)
    db.commit()
    db.refresh(registration)
    return registration


@router.delete("/{event_id}/register")
def cancel_registration(
    event_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Only students can cancel registration")
    
    student = db.query(Student).filter(Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    
    registration = db.query(EventRegistration).filter(
        EventRegistration.event_id == event_id,
        EventRegistration.student_id == student.id
    ).first()
    if not registration:
        raise HTTPException(status_code=404, detail="Registration not found")
    
    db.delete(registration)
    db.commit()
    return {"message": "Registration cancelled successfully"}


@router.get("/{event_id}/registrations", response_model=List[EventRegistrationResponse])
def get_event_registrations(
    event_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Only creator or admin can view registrations
    if current_user.role != UserRole.ADMIN and event.created_by != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view registrations")
    
    registrations = db.query(EventRegistration).filter(
        EventRegistration.event_id == event_id
    ).all()
    return registrations


@router.put("/{event_id}/registrations/{registration_id}/attendance")
def mark_attendance(
    event_id: int,
    registration_id: int,
    attended: bool,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Only creator or admin can mark attendance
    if current_user.role != UserRole.ADMIN and event.created_by != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    registration = db.query(EventRegistration).filter(
        EventRegistration.id == registration_id,
        EventRegistration.event_id == event_id
    ).first()
    if not registration:
        raise HTTPException(status_code=404, detail="Registration not found")
    
    registration.attended = attended
    registration.status = "attended" if attended else "registered"
    db.commit()
    
    return {"message": "Attendance updated successfully"}


@router.get("/{event_id}/stats")
def get_event_stats(
    event_id: int,
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Only creator or admin can view stats
    if current_user.role != UserRole.ADMIN and event.created_by != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    total_registrations = db.query(EventRegistration).filter(
        EventRegistration.event_id == event_id
    ).count()
    
    total_attended = db.query(EventRegistration).filter(
        EventRegistration.event_id == event_id,
        EventRegistration.attended == True
    ).count()
    
    attendance_rate = (total_attended / total_registrations * 100) if total_registrations > 0 else 0
    
    return {
        "event_id": event_id,
        "event_title": event.title,
        "total_registrations": total_registrations,
        "total_attended": total_attended,
        "attendance_rate": round(attendance_rate, 1),
        "max_capacity": event.max_participants
    }


@router.get("/my-registrations", response_model=List[EventRegistrationResponse])
def get_my_registrations(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role != UserRole.STUDENT:
        raise HTTPException(status_code=403, detail="Only students can view their registrations")
    
    student = db.query(Student).filter(Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    
    registrations = db.query(EventRegistration).filter(
        EventRegistration.student_id == student.id
    ).all()
    return registrations