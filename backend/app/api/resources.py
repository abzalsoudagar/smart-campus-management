from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from datetime import date, time
from app.core.auth import get_current_active_user, require_faculty_or_admin, require_admin
from app.database.database import get_db
from app.database.models import Resource, ResourceBooking, User, UserRole, ResourceType, BookingStatus
from app.schemas.schemas import ResourceCreate, ResourceUpdate, ResourceResponse, ResourceBookingCreate, ResourceBookingUpdate, ResourceBookingResponse

router = APIRouter(prefix="/resources", tags=["Resource Management"])


@router.post("/", response_model=ResourceResponse, status_code=status.HTTP_201_CREATED)
def create_resource(
    resource_data: ResourceCreate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    resource = Resource(**resource_data.model_dump())
    db.add(resource)
    db.commit()
    db.refresh(resource)
    return resource


@router.get("/", response_model=List[ResourceResponse])
def get_resources(
    skip: int = 0,
    limit: int = 100,
    resource_type: Optional[ResourceType] = None,
    is_available: Optional[bool] = None,
    search: Optional[str] = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    query = db.query(Resource)
    
    if resource_type:
        query = query.filter(Resource.resource_type == resource_type.value)
    if is_available is not None:
        query = query.filter(Resource.is_available == is_available)
    if search:
        query = query.filter(Resource.name.ilike(f"%{search}%"))
    
    resources = query.offset(skip).limit(limit).all()
    return resources


@router.get("/availability")
def get_resource_availability(
    resource_type: Optional[ResourceType] = None,
    booking_date: Optional[date] = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    query = db.query(Resource)
    
    if resource_type:
        query = query.filter(Resource.resource_type == resource_type.value)
    
    resources = query.all()
    
    result = []
    for resource in resources:
        # Get bookings for the specified date
        bookings = []
        if booking_date:
            bookings = db.query(ResourceBooking).filter(
                ResourceBooking.resource_id == resource.id,
                ResourceBooking.booking_date == booking_date,
                ResourceBooking.status.in_([BookingStatus.APPROVED.value, BookingStatus.PENDING.value])
            ).all()
        
        result.append({
            "resource": resource,
            "bookings": [
                {
                    "id": b.id,
                    "start_time": b.start_time.strftime("%H:%M"),
                    "end_time": b.end_time.strftime("%H:%M"),
                    "purpose": b.purpose,
                    "status": b.status,
                    "user_name": b.user.full_name if b.user else "Unknown"
                } for b in bookings
            ],
            "is_available": resource.is_available and len(bookings) == 0
        })
    
    return result


@router.get("/{resource_id}", response_model=ResourceResponse)
def get_resource(
    resource_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    resource = db.query(Resource).filter(Resource.id == resource_id).first()
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")
    return resource


@router.put("/{resource_id}", response_model=ResourceResponse)
def update_resource(
    resource_id: int,
    resource_update: ResourceUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    resource = db.query(Resource).filter(Resource.id == resource_id).first()
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")
    
    update_data = resource_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        if field == "resource_type" and value:
            setattr(resource, field, value.value)
        else:
            setattr(resource, field, value)
    
    db.commit()
    db.refresh(resource)
    return resource


@router.delete("/{resource_id}")
def delete_resource(
    resource_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    resource = db.query(Resource).filter(Resource.id == resource_id).first()
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")
    
    db.delete(resource)
    db.commit()
    return {"message": "Resource deleted successfully"}


# Resource Booking routes
@router.post("/bookings", response_model=ResourceBookingResponse, status_code=status.HTTP_201_CREATED)
def create_booking(
    booking_data: ResourceBookingCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    resource = db.query(Resource).filter(Resource.id == booking_data.resource_id).first()
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")
    
    if not resource.is_available:
        raise HTTPException(status_code=400, detail="Resource is not available")
    
    # Check for conflicting bookings
    conflict = db.query(ResourceBooking).filter(
        ResourceBooking.resource_id == booking_data.resource_id,
        ResourceBooking.booking_date == booking_data.booking_date,
        ResourceBooking.status.in_([BookingStatus.APPROVED.value, BookingStatus.PENDING.value]),
        ResourceBooking.start_time < booking_data.end_time,
        ResourceBooking.end_time > booking_data.start_time
    ).first()
    
    if conflict:
        raise HTTPException(status_code=400, detail="Resource already booked for this time slot")
    
    booking = ResourceBooking(
        **booking_data.model_dump(),
        user_id=current_user.id,
        status=BookingStatus.PENDING.value
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking


@router.get("/bookings", response_model=List[ResourceBookingResponse])
def get_bookings(
    skip: int = 0,
    limit: int = 100,
    resource_id: Optional[int] = None,
    booking_date: Optional[date] = None,
    status: Optional[BookingStatus] = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    query = db.query(ResourceBooking)
    
    if resource_id:
        query = query.filter(ResourceBooking.resource_id == resource_id)
    if booking_date:
        query = query.filter(ResourceBooking.booking_date == booking_date)
    if status:
        query = query.filter(ResourceBooking.status == status.value)
    
    # Students can only view their own bookings
    if current_user.role == UserRole.STUDENT:
        query = query.filter(ResourceBooking.user_id == current_user.id)
    # Faculty can view bookings for resources in their department (or all if admin)
    elif current_user.role == UserRole.FACULTY:
        # For simplicity, faculty can view all bookings
        pass
    
    bookings = query.order_by(ResourceBooking.booking_date.desc(), ResourceBooking.start_time).offset(skip).limit(limit).all()
    return bookings


@router.get("/bookings/my", response_model=List[ResourceBookingResponse])
def get_my_bookings(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    bookings = db.query(ResourceBooking).filter(
        ResourceBooking.user_id == current_user.id
    ).order_by(ResourceBooking.booking_date.desc()).all()
    return bookings


@router.put("/bookings/{booking_id}", response_model=ResourceBookingResponse)
def update_booking(
    booking_id: int,
    booking_update: ResourceBookingUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    booking = db.query(ResourceBooking).filter(ResourceBooking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    # Students can only update their own pending bookings
    if current_user.role == UserRole.STUDENT:
        if booking.user_id != current_user.id:
            raise HTTPException(status_code=403, detail="Not authorized")
        if booking.status != BookingStatus.PENDING.value:
            raise HTTPException(status_code=400, detail="Can only update pending bookings")
        # Students can only cancel
        if booking_update.status and booking_update.status != BookingStatus.CANCELLED:
            raise HTTPException(status_code=403, detail="Students can only cancel bookings")
    
    # Faculty/Admin can approve/reject
    if current_user.role in [UserRole.FACULTY, UserRole.ADMIN]:
        if booking_update.status:
            booking.status = booking_update.status.value
    
    db.commit()
    db.refresh(booking)
    return booking


@router.delete("/bookings/{booking_id}")
def delete_booking(
    booking_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    booking = db.query(ResourceBooking).filter(ResourceBooking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    # Students can only delete their own pending/cancelled bookings
    if current_user.role == UserRole.STUDENT:
        if booking.user_id != current_user.id:
            raise HTTPException(status_code=403, detail="Not authorized")
        if booking.status not in [BookingStatus.PENDING.value, BookingStatus.CANCELLED.value]:
            raise HTTPException(status_code=400, detail="Can only delete pending or cancelled bookings")
    
    db.delete(booking)
    db.commit()
    return {"message": "Booking deleted successfully"}


@router.get("/stats")
def get_resource_stats(
    current_user: User = Depends(require_faculty_or_admin),
    db: Session = Depends(get_db)
):
    total = db.query(Resource).count()
    available = db.query(Resource).filter(Resource.is_available == True).count()
    by_type = {}
    
    for rtype in ResourceType:
        count = db.query(Resource).filter(Resource.resource_type == rtype.value).count()
        by_type[rtype.value] = count
    
    pending_bookings = db.query(ResourceBooking).filter(
        ResourceBooking.status == BookingStatus.PENDING.value
    ).count()
    
    return {
        "total_resources": total,
        "available_resources": available,
        "unavailable_resources": total - available,
        "by_type": by_type,
        "pending_bookings": pending_bookings
    }