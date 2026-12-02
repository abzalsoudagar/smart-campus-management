#!/usr/bin/env python3
"""
Database initialization script for Smart Campus Management System.
Creates tables and inserts sample data for development/testing.
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy.orm import Session
from app.database.database import engine, Base, SessionLocal
from app.database.models import (
    User, UserRole, Department, Course, Subject,
    Student, Faculty, FacultySubject,
    Marks, Attendance, AttendanceStatus,
    Feedback, FeedbackCategory, SentimentType,
    Event, EventRegistration, EventStatus,
    Resource, ResourceBooking, ResourceType, BookingStatus,
    GeneratedContent, CareerProfile, AIUsageLog
)
from app.core.security import get_password_hash
from datetime import date, time, datetime, timedelta


def init_db():
    # Create all tables
    Base.metadata.create_all(bind=engine)
    print("Tables created successfully!")
    
    db = SessionLocal()
    
    try:
        # Check if data already exists
        if db.query(User).first():
            print("Database already initialized. Skipping sample data creation.")
            return
        
        print("Creating sample data...")
        
        # Create Departments
        departments = [
            Department(name="Electronics and Communication Engineering", code="ECE", description="Department of Electronics and Communication Engineering"),
            Department(name="Computer Science Engineering", code="CSE", description="Department of Computer Science Engineering"),
            Department(name="Information Science Engineering", code="ISE", description="Department of Information Science Engineering"),
            Department(name="Mechanical Engineering", code="ME", description="Department of Mechanical Engineering"),
        ]
        db.add_all(departments)
        db.commit()
        print(f"Created {len(departments)} departments")
        
        # Create Courses
        courses = [
            Course(name="Bachelor of Technology in Electronics and Communication", code="BTECE", department_id=1, duration_years=4),
            Course(name="Bachelor of Technology in Computer Science", code="BTCSE", department_id=2, duration_years=4),
            Course(name="Bachelor of Technology in Information Science", code="BTISE", department_id=3, duration_years=4),
            Course(name="Bachelor of Technology in Mechanical Engineering", code="BTME", department_id=4, duration_years=4),
        ]
        db.add_all(courses)
        db.commit()
        print(f"Created {len(courses)} courses")
        
        # Create Subjects (ECE subjects for semesters 1-4)
        subjects = [
            # Semester 1
            Subject(name="Engineering Mathematics I", code="MAT101", course_id=1, semester=1, credits=4, description="Calculus and linear algebra"),
            Subject(name="Engineering Physics", code="PHY101", course_id=1, semester=1, credits=4, description="Fundamentals of physics for engineers"),
            Subject(name="Engineering Chemistry", code="CHY101", course_id=1, semester=1, credits=4, description="Chemistry for engineering applications"),
            Subject(name="Basic Electrical Engineering", code="ELE101", course_id=1, semester=1, credits=3, description="Fundamentals of electrical engineering"),
            Subject(name="Programming in C", code="CSE101", course_id=1, semester=1, credits=3, description="C programming fundamentals"),
            
            # Semester 2
            Subject(name="Engineering Mathematics II", code="MAT102", course_id=1, semester=2, credits=4, description="Advanced calculus and differential equations"),
            Subject(name="Semiconductor Physics", code="PHY102", course_id=1, semester=2, credits=3, description="Physics of semiconductor devices"),
            Subject(name="Electronic Devices and Circuits", code="ECE201", course_id=1, semester=2, credits=4, description="Diodes, transistors, and basic circuits"),
            Subject(name="Digital Logic Design", code="ECE202", course_id=1, semester=2, credits=4, description="Boolean algebra, combinational and sequential circuits"),
            Subject(name="Data Structures", code="CSE201", course_id=1, semester=2, credits=4, description="Fundamental data structures and algorithms"),
            
            # Semester 3
            Subject(name="Engineering Mathematics III", code="MAT201", course_id=1, semester=3, credits=4, description="Transforms and complex analysis"),
            Subject(name="Analog Electronic Circuits", code="ECE301", course_id=1, semester=3, credits=4, description="Amplifiers, oscillators, and analog circuits"),
            Subject(name="Network Analysis", code="ECE302", course_id=1, semester=3, credits=4, description="Circuit theorems, AC analysis, filters"),
            Subject(name="Signals and Systems", code="ECE303", course_id=1, semester=3, credits=4, description="Continuous and discrete-time signals"),
            Subject(name="Object Oriented Programming", code="CSE301", course_id=1, semester=3, credits=3, description="OOP concepts with Java/C++"),
            
            # Semester 4
            Subject(name="Microcontrollers and Applications", code="ECE401", course_id=1, semester=4, credits=4, description="8051, ARM, and embedded programming"),
            Subject(name="Control Systems", code="ECE402", course_id=1, semester=4, credits=4, description="Feedback control, stability analysis"),
            Subject(name="Analog Communication", code="ECE403", course_id=1, semester=4, credits=4, description="AM, FM, noise in communication systems"),
            Subject(name="Electromagnetic Theory", code="ECE404", course_id=1, semester=4, credits=4, description="Maxwell's equations, wave propagation"),
            Subject(name="Probability and Random Processes", code="MAT401", course_id=1, semester=4, credits=3, description="Probability theory for communication"),
        ]
        db.add_all(subjects)
        db.commit()
        print(f"Created {len(subjects)} subjects")
        
        # Create Admin User
        admin_user = User(
            email="admin@gmu.edu",
            full_name="System Administrator",
            hashed_password=get_password_hash("admin123"),
            role=UserRole.ADMIN,
            is_active=True
        )
        db.add(admin_user)
        db.commit()
        print("Created admin user")
        
        # Create Faculty Users
        faculty_users = [
            User(email="dr.sharma@gmu.edu", full_name="Dr. Rajesh Sharma", hashed_password=get_password_hash("faculty123"), role=UserRole.FACULTY, is_active=True),
            User(email="prof.patil@gmu.edu", full_name="Prof. Sunita Patil", hashed_password=get_password_hash("faculty123"), role=UserRole.FACULTY, is_active=True),
            User(email="dr.kumar@gmu.edu", full_name="Dr. Amit Kumar", hashed_password=get_password_hash("faculty123"), role=UserRole.FACULTY, is_active=True),
            User(email="prof.reddy@gmu.edu", full_name="Prof. Lakshmi Reddy", hashed_password=get_password_hash("faculty123"), role=UserRole.FACULTY, is_active=True),
        ]
        db.add_all(faculty_users)
        db.commit()
        
        # Create Faculty Profiles
        faculty_profiles = [
            Faculty(user_id=faculty_users[0].id, employee_id="FAC001", department_id=1, designation="Professor", phone="9876543210", specialization="Analog Electronics, VLSI"),
            Faculty(user_id=faculty_users[1].id, employee_id="FAC002", department_id=1, designation="Associate Professor", phone="9876543211", specialization="Digital Systems, Microcontrollers"),
            Faculty(user_id=faculty_users[2].id, employee_id="FAC003", department_id=1, designation="Assistant Professor", phone="9876543212", specialization="Communication Systems, Signal Processing"),
            Faculty(user_id=faculty_users[3].id, employee_id="FAC004", department_id=1, designation="Assistant Professor", phone="9876543213", specialization="Control Systems, Electromagnetics"),
        ]
        db.add_all(faculty_profiles)
        db.commit()
        print(f"Created {len(faculty_profiles)} faculty profiles")
        
        # Assign Faculty to Subjects
        faculty_subjects = [
            FacultySubject(faculty_id=1, subject_id=5, semester=1, academic_year="2024-25"),  # Dr. Sharma - Basic Electrical
            FacultySubject(faculty_id=1, subject_id=10, semester=2, academic_year="2024-25"),  # Dr. Sharma - Electronic Devices
            FacultySubject(faculty_id=2, subject_id=11, semester=2, academic_year="2024-25"),  # Prof. Patil - Digital Logic
            FacultySubject(faculty_id=2, subject_id=14, semester=3, academic_year="2024-25"),  # Prof. Patil - OOP
            FacultySubject(faculty_id=3, subject_id=12, semester=3, academic_year="2024-25"),  # Dr. Kumar - Analog Circuits
            FacultySubject(faculty_id=3, subject_id=13, semester=3, academic_year="2024-25"),  # Dr. Kumar - Network Analysis
            FacultySubject(faculty_id=3, subject_id=15, semester=3, academic_year="2024-25"),  # Dr. Kumar - Signals & Systems
            FacultySubject(faculty_id=4, subject_id=16, semester=4, academic_year="2024-25"),  # Prof. Reddy - Microcontrollers
            FacultySubject(faculty_id=4, subject_id=17, semester=4, academic_year="2024-25"),  # Prof. Reddy - Control Systems
            FacultySubject(faculty_id=4, subject_id=19, semester=4, academic_year="2024-25"),  # Prof. Reddy - Electromagnetics
        ]
        db.add_all(faculty_subjects)
        db.commit()
        print(f"Created {len(faculty_subjects)} faculty-subject assignments")
        
        # Create Student Users
        student_users = []
        for i in range(1, 21):
            student_users.append(User(
                email=f"student{i:02d}@gmu.edu",
                full_name=f"Student {i:02d}",
                hashed_password=get_password_hash("student123"),
                role=UserRole.STUDENT,
                is_active=True
            ))
        db.add_all(student_users)
        db.commit()
        
        # Create Student Profiles
        student_profiles = []
        for i, user in enumerate(student_users):
            sem = (i % 4) + 1  # Distribute across semesters 1-4
            student_profiles.append(Student(
                user_id=user.id,
                student_id=f"GMU24ECE{i:03d}",
                department_id=1,
                course_id=1,
                semester=sem,
                batch_year=2024,
                phone=f"98765432{i:02d}",
                address=f"Hostel Block {chr(65 + (i % 4))}, Room {100 + i}",
                date_of_birth=date(2005, (i % 12) + 1, (i % 28) + 1)
            ))
        db.add_all(student_profiles)
        db.commit()
        print(f"Created {len(student_profiles)} student profiles")
        
        # Create Sample Marks
        marks_data = []
        for student in student_profiles[:10]:  # First 10 students
            for subject in subjects[:5]:  # First 5 subjects (semester 1)
                marks_data.append(Marks(
                    student_id=student.id,
                    subject_id=subject.id,
                    faculty_id=1,
                    exam_type="internal",
                    marks_obtained=35 + (student.id % 15),
                    max_marks=50,
                    exam_date=date(2024, 10, 15)
                ))
                marks_data.append(Marks(
                    student_id=student.id,
                    subject_id=subject.id,
                    faculty_id=1,
                    exam_type="external",
                    marks_obtained=60 + (student.id % 20),
                    max_marks=100,
                    exam_date=date(2024, 12, 20)
                ))
        db.add_all(marks_data)
        db.commit()
        print(f"Created {len(marks_data)} marks records")
        
        # Create Sample Attendance
        attendance_data = []
        start_date = date(2024, 8, 1)
        for student in student_profiles[:10]:
            for subject in subjects[:5]:
                for week in range(12):  # 12 weeks
                    class_date = start_date + timedelta(weeks=week)
                    # 85% attendance rate
                    status = AttendanceStatus.PRESENT if (student.id + week) % 10 != 0 else AttendanceStatus.ABSENT
                    attendance_data.append(Attendance(
                        student_id=student.id,
                        subject_id=subject.id,
                        faculty_id=1,
                        date=class_date,
                        status=status
                    ))
        db.add_all(attendance_data)
        db.commit()
        print(f"Created {len(attendance_data)} attendance records")
        
        # Create Sample Feedback
        feedback_data = []
        categories = list(FeedbackCategory)
        for student in student_profiles[:10]:
            for _ in range(2):
                cat = categories[student.id % len(categories)]
                feedback_data.append(Feedback(
                    student_id=student.id,
                    category=cat.value,
                    subject=f"Subject {(student.id % 5) + 1}",
                    rating=3 + (student.id % 3),
                    comments=f"Sample feedback from student {student.student_id} for {cat.value}",
                    is_anonymous=False,
                    sentiment="positive" if student.id % 3 == 0 else ("neutral" if student.id % 3 == 1 else "negative")
                ))
        db.add_all(feedback_data)
        db.commit()
        print(f"Created {len(feedback_data)} feedback records")
        
        # Create Sample Events
        events = [
            Event(
                title="Technical Symposium 2024",
                description="Annual technical symposium with paper presentations, workshops, and competitions",
                event_date=date(2024, 11, 15),
                start_time=time(9, 0),
                end_time=time(17, 0),
                venue="Main Auditorium",
                max_participants=200,
                created_by=admin_user.id,
                status=EventStatus.UPCOMING
            ),
            Event(
                title="Industry Expert Talk - 5G Technology",
                description="Guest lecture by industry expert on 5G and beyond",
                event_date=date(2024, 10, 20),
                start_time=time(14, 0),
                end_time=time(16, 0),
                venue="Seminar Hall 1",
                max_participants=100,
                created_by=faculty_users[0].id,
                status=EventStatus.UPCOMING
            ),
            Event(
                title="Hackathon - IoT Solutions",
                description="24-hour hackathon for IoT-based smart campus solutions",
                event_date=date(2024, 11, 30),
                start_time=time(10, 0),
                end_time=time(22, 0),
                venue="Computer Lab 1 & 2",
                max_participants=50,
                created_by=faculty_users[1].id,
                status=EventStatus.UPCOMING
            ),
            Event(
                title="Alumni Meet 2024",
                description="Annual alumni meet for networking and mentorship",
                event_date=date(2024, 12, 15),
                start_time=time(11, 0),
                end_time=time(15, 0),
                venue="Conference Hall",
                max_participants=150,
                created_by=admin_user.id,
                status=EventStatus.UPCOMING
            ),
        ]
        db.add_all(events)
        db.commit()
        
        # Create Event Registrations
        registrations = []
        for i, student in enumerate(student_profiles[:8]):
            for event in events[:2]:
                registrations.append(EventRegistration(
                    event_id=event.id,
                    student_id=student.id,
                    status="registered"
                ))
        db.add_all(registrations)
        db.commit()
        print(f"Created {len(events)} events and {len(registrations)} registrations")
        
        # Create Resources
        resources = [
            Resource(name="Classroom 101", resource_type=ResourceType.CLASSROOM, location="Block A, Floor 1", capacity=60, description="Standard classroom with projector", is_available=True),
            Resource(name="Classroom 102", resource_type=ResourceType.CLASSROOM, location="Block A, Floor 1", capacity=60, description="Standard classroom with projector", is_available=True),
            Resource(name="Digital Logic Lab", resource_type=ResourceType.LABORATORY, location="Block B, Floor 1", capacity=30, description="Lab with FPGA boards and logic analyzers", is_available=True),
            Resource(name="Microcontroller Lab", resource_type=ResourceType.LABORATORY, location="Block B, Floor 1", capacity=30, description="Lab with 8051, ARM development boards", is_available=True),
            Resource(name="Communication Lab", resource_type=ResourceType.LABORATORY, location="Block B, Floor 2", capacity=25, description="Lab with spectrum analyzers, function generators", is_available=True),
            Resource(name="Oscilloscope Set", resource_type=ResourceType.EQUIPMENT, location="Block B, Lab Store", capacity=1, description="Digital storage oscilloscope 100MHz", is_available=True),
            Resource(name="FPGA Development Board", resource_type=ResourceType.EQUIPMENT, location="Block B, Lab Store", capacity=1, description="Xilinx Artix-7 FPGA board", is_available=True),
            Resource(name="Seminar Hall 1", resource_type=ResourceType.SEMINAR_HALL, location="Block C, Floor 1", capacity=100, description="Seminar hall with audio-visual system", is_available=True),
            Resource(name="Conference Room", resource_type=ResourceType.SEMINAR_HALL, location="Block A, Floor 2", capacity=30, description="Conference room with video conferencing", is_available=True),
        ]
        db.add_all(resources)
        db.commit()
        print(f"Created {len(resources)} resources")
        
        # Create Resource Bookings
        bookings = []
        for i, student in enumerate(student_profiles[:5]):
            bookings.append(ResourceBooking(
                resource_id=3 + (i % 3),  # Lab resources
                user_id=student.user_id,
                booking_date=date(2024, 10, 25) + timedelta(days=i),
                start_time=time(14, 0),
                end_time=time(17, 0),
                purpose="Project work",
                status=BookingStatus.APPROVED
            ))
        db.add_all(bookings)
        db.commit()
        print(f"Created {len(bookings)} resource bookings")
        
        # Create Career Profiles
        career_profiles = []
        for student in student_profiles[:5]:
            career_profiles.append(CareerProfile(
                student_id=student.id,
                interests="Embedded systems, IoT, robotics",
                technical_skills="C, Python, Arduino, PCB design, Verilog",
                non_technical_skills="Problem solving, teamwork, communication",
                preferred_domains='["embedded_systems", "internet_of_things", "robotics"]'
            ))
        db.add_all(career_profiles)
        db.commit()
        print(f"Created {len(career_profiles)} career profiles")
        
        print("\n✅ Database initialization completed successfully!")
        print("\nDefault login credentials:")
        print("  Admin: admin@gmu.edu / admin123")
        print("  Faculty: dr.sharma@gmu.edu / faculty123")
        print("  Student: student01@gmu.edu / student123")
        
    except Exception as e:
        print(f"Error during initialization: {e}")
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    init_db()