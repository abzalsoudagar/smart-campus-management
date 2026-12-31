import os
import json
from typing import Optional, List, Dict, Any
from openai import OpenAI
from app.core.config import settings
from app.database.models import AIUsageLog, User
from sqlalchemy.orm import Session


class AIService:
    def __init__(self, db: Session = None):
        self.db = db
        self.client = None
        if settings.OPENAI_API_KEY:
            self.client = OpenAI(api_key=settings.OPENAI_API_KEY)
    
    def _log_usage(
        self,
        user_id: int,
        module: str,
        action: str,
        input_tokens: int = 0,
        output_tokens: int = 0,
        status: str = "success",
        error_message: str = None
    ):
        if self.db:
            log = AIUsageLog(
                user_id=user_id,
                module=module,
                action=action,
                input_tokens=input_tokens,
                output_tokens=output_tokens,
                status=status,
                error_message=error_message
            )
            self.db.add(log)
            self.db.commit()
    
    def _call_ai(self, prompt: str, system_prompt: str = None, max_tokens: int = 2000) -> Optional[str]:
        if not self.client:
            return self._get_fallback_response(prompt)
        
        try:
            messages = []
            if system_prompt:
                messages.append({"role": "system", "content": system_prompt})
            messages.append({"role": "user", "content": prompt})
            
            response = self.client.chat.completions.create(
                model=settings.OPENAI_MODEL,
                messages=messages,
                max_tokens=max_tokens,
                temperature=0.7
            )
            
            return response.choices[0].message.content
        except Exception as e:
            print(f"AI Service Error: {e}")
            return self._get_fallback_response(prompt)
    
    def _get_fallback_response(self, prompt: str) -> str:
        prompt_lower = prompt.lower()
        if any(w in prompt_lower for w in ["attendance"]):
            return "To mark attendance, go to Faculty Dashboard → Mark Attendance, select your subject and date, then mark each student as Present/Absent. You can also bulk upload attendance via CSV."
        if any(w in prompt_lower for w in ["marks", "grade", "grade"]):
            return "To enter marks, go to Faculty Dashboard → Enter Marks, select subject and exam type, then input marks for each student. Students can view their marks in the Student portal."
        if any(w in prompt_lower for w in ["assignment", "create assignment"]):
            return "To create an assignment, go to Faculty Dashboard → Create Assignment, fill in title, description, due date, and select the subject. Students will see it in their portal."
        if any(w in prompt_lower for w in ["study material", "upload", "resource"]):
            return "To upload study materials, go to Faculty Dashboard → Upload Study Material, select file type, upload the file, and share with your class."
        if any(w in prompt_lower for w in ["timetable", "schedule", "class"]):
            return "View your timetable in Faculty Dashboard → Timetable. It shows your classes, rooms, and time slots for the current semester."
        if any(w in prompt_lower for w in ["event", "events", "campus event"]):
            return "Campus events are listed in Faculty Dashboard → Events. You can register for events or create new ones as faculty."
        if any(w in prompt_lower for w in ["student", "students", "profile"]):
            return "View student profiles and performance in Faculty Dashboard → Students. You can see attendance, marks, and overall performance for each student."
        if any(w in prompt_lower for w in ["leave", "apply leave", "absence"]):
            return "To apply for leave, use the Faculty Dashboard → Profile → Leave Application. Submit your leave request and it will be routed to the HOD for approval."
        if any(w in prompt_lower for w in ["feedback", "student feedback"]):
            return "View and analyze student feedback in Faculty Dashboard → Feedback. You can see sentiment analysis and common themes from student responses."
        if any(w in prompt_lower for w in ["career", "guidance", "placement"]):
            return "Career guidance is available in Faculty Dashboard → Career. Students can create profiles and get AI-powered career recommendations."
        if any(w in prompt_lower for w in ["hello", "hi", "hey", "good morning", "good afternoon"]):
            return "Hello! I'm your Smart Campus AI assistant. I can help you with attendance, marks, assignments, study materials, timetable, events, and more. What would you like to know?"
        if any(w in prompt_lower for w in ["help", "what can you do"]):
            return "I'm your Smart Campus AI assistant! I can help you with:\n• Marking and viewing attendance\n• Entering and checking marks\n• Creating assignments\n• Uploading study materials\n• Viewing timetable and events\n• Managing student profiles\n• Applying for leave\n• Analyzing feedback\n\nJust ask me anything about campus management!"
        return "I'm your Smart Campus AI assistant. I can help with attendance, marks, assignments, study materials, timetable, events, and campus services. Please ask me something specific!"
    
    # Academic Assistance
    def generate_academic_content(
        self,
        user_id: int,
        subject: str,
        topic: str,
        content_type: str,
        additional_instructions: str = ""
    ) -> str:
        prompts = {
            "summary": f"Generate a comprehensive chapter summary for {subject} on the topic '{topic}'. {additional_instructions}",
            "notes": f"Generate detailed study notes for {subject} on the topic '{topic}'. Include key concepts, formulas, diagrams descriptions, and examples. {additional_instructions}",
            "mcq": f"Generate 10 multiple choice questions with answers for {subject} on the topic '{topic}'. Include explanations for correct answers. {additional_instructions}",
            "short_answer": f"Generate 10 short answer questions with model answers for {subject} on the topic '{topic}'. {additional_instructions}",
            "question_paper": f"Generate a practice question paper for {subject} on the topic '{topic}'. Include sections: MCQs (10), Short Answer (5), Long Answer (3), with marks distribution. {additional_instructions}",
            "revision_topics": f"List the most important revision topics for {subject} on the topic '{topic}' with brief descriptions of what to focus on. {additional_instructions}"
        }
        
        prompt = prompts.get(content_type, prompts["notes"])
        system_prompt = "You are an expert educational content generator for engineering students. Create clear, accurate, and well-structured academic content."
        
        result = self._call_ai(prompt, system_prompt, max_tokens=3000)
        
        self._log_usage(user_id, "academic_assistance", f"generate_{content_type}", status="success" if result else "error")
        
        return result or "Failed to generate content. Please try again."
    
    # Feedback Analysis
    def analyze_feedback(self, user_id: int, feedback_texts: List[str], categories: List[str]) -> Dict[str, Any]:
        if not feedback_texts:
            return {"error": "No feedback to analyze"}
        
        combined_text = "\n".join([f"Category: {cat}\nFeedback: {text}" for cat, text in zip(categories, feedback_texts)])
        
        prompt = f"""
        Analyze the following student feedback and provide:
        1. Overall sentiment distribution (positive, neutral, negative percentages)
        2. Common topics/themes mentioned
        3. Category-wise analysis
        4. Key actionable insights
        
        Feedback Data:
        {combined_text}
        
        Return as JSON with keys: sentiment_distribution, common_topics, category_analysis, insights
        """
        
        system_prompt = "You are an expert feedback analyst for educational institutions. Provide structured, actionable analysis."
        
        result = self._call_ai(prompt, system_prompt, max_tokens=2000)
        
        self._log_usage(user_id, "feedback_analysis", "analyze_feedback", status="success" if result else "error")
        
        try:
            return json.loads(result) if result else {"error": "Failed to analyze feedback"}
        except:
            return {"error": "Failed to parse AI response", "raw_response": result}
    
    # Career Guidance
    def generate_career_guidance(
        self,
        user_id: int,
        interests: str,
        technical_skills: str,
        non_technical_skills: str,
        preferred_domains: List[str]
    ) -> Dict[str, Any]:
        prompt = f"""
        As a career counselor for ECE students, analyze this profile and provide:
        1. Top 5 career recommendations with explanations
        2. Skill gaps identified
        3. Learning roadmap with priority order
        
        Student Profile:
        - Interests: {interests}
        - Technical Skills: {technical_skills}
        - Non-technical Skills: {non_technical_skills}
        - Preferred Domains: {', '.join(preferred_domains)}
        
        Focus on ECE-related careers: Electronics, AI/ML, IoT, Embedded Systems, Software Development, Data Science, Robotics, Cybersecurity.
        
        Return as JSON with keys: career_recommendations, skill_gaps, learning_roadmap
        """
        
        system_prompt = "You are an expert career counselor for engineering students. Provide personalized, actionable career guidance."
        
        result = self._call_ai(prompt, system_prompt, max_tokens=2500)
        
        self._log_usage(user_id, "career_guidance", "generate_recommendations", status="success" if result else "error")
        
        try:
            return json.loads(result) if result else {"error": "Failed to generate career guidance"}
        except:
            return {"error": "Failed to parse AI response", "raw_response": result}
    
    # Content Generation
    def generate_content(
        self,
        user_id: int,
        content_type: str,
        topic: str,
        description: str = "",
        tone: str = "professional"
    ) -> str:
        prompts = {
            "announcement": f"Write a university announcement about '{topic}'. Description: {description}. Tone: {tone}.",
            "event_description": f"Write an engaging event description for '{topic}'. Details: {description}. Tone: {tone}.",
            "assignment_draft": f"Create an assignment draft for '{topic}'. Requirements: {description}. Tone: academic.",
            "quiz_questions": f"Generate quiz questions for '{topic}'. Context: {description}. Include 10 questions with answers.",
            "academic_report": f"Write an academic report on '{topic}'. Details: {description}. Tone: formal.",
            "notice": f"Write a formal notice for '{topic}'. Details: {description}.",
            "event_invitation": f"Write an event invitation for '{topic}'. Details: {description}. Tone: {tone}."
        }
        
        prompt = prompts.get(content_type, prompts["announcement"])
        system_prompt = "You are an expert content writer for university communications. Create professional, clear, and engaging content."
        
        result = self._call_ai(prompt, system_prompt, max_tokens=2000)
        
        self._log_usage(user_id, "content_generation", f"generate_{content_type}", status="success" if result else "error")
        
        return result or "Failed to generate content. Please try again."
    
    def generate_event_announcement(self, user_id: int, event_title: str, event_description: str, event_date: str, venue: str) -> str:
        prompt = f"""
        Generate an engaging event announcement for:
        Title: {event_title}
        Description: {event_description}
        Date: {event_date}
        Venue: {venue}
        
        Make it exciting and informative for students. Include key details and a call to action.
        """
        
        system_prompt = "You are an expert event marketer for university events. Create engaging announcements that drive attendance."
        
        result = self._call_ai(prompt, system_prompt, max_tokens=1500)
        
        self._log_usage(user_id, "content_generation", "generate_event_announcement", status="success" if result else "error")
        
        return result or "Failed to generate announcement."
    
    def analyze_sentiment(self, user_id: int, text: str) -> str:
        prompt = f"Analyze the sentiment of this feedback: '{text}'. Return only: positive, neutral, or negative."
        
        result = self._call_ai(prompt, max_tokens=50)
        
        self._log_usage(user_id, "feedback_analysis", "analyze_sentiment", status="success" if result else "error")
        
        sentiment = result.lower().strip() if result else "neutral"
        if sentiment not in ["positive", "neutral", "negative"]:
            sentiment = "neutral"
        return sentiment


def get_ai_service(db: Session = None) -> AIService:
    return AIService(db)