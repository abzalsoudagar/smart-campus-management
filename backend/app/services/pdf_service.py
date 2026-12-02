from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from typing import List, Dict, Any
import io
from datetime import datetime


class PDFService:
    def __init__(self):
        self.styles = getSampleStyleSheet()
        self._setup_custom_styles()
    
    def _setup_custom_styles(self):
        self.styles.add(ParagraphStyle(
            name='CustomTitle',
            parent=self.styles['Title'],
            fontSize=24,
            textColor=HexColor('#1e3a5f'),
            spaceAfter=20,
            alignment=TA_CENTER,
        ))
        
        self.styles.add(ParagraphStyle(
            name='CustomHeading',
            parent=self.styles['Heading1'],
            fontSize=16,
            textColor=HexColor('#2c5f8a'),
            spaceBefore=16,
            spaceAfter=10,
        ))
        
        self.styles.add(ParagraphStyle(
            name='CustomSubHeading',
            parent=self.styles['Heading2'],
            fontSize=13,
            textColor=HexColor('#3a7ab5'),
            spaceBefore=12,
            spaceAfter=8,
        ))
        
        self.styles.add(ParagraphStyle(
            name='CustomBody',
            parent=self.styles['Normal'],
            fontSize=10,
            textColor=HexColor('#333333'),
            spaceAfter=6,
            alignment=TA_JUSTIFY,
        ))
        
        self.styles.add(ParagraphStyle(
            name='CustomSmall',
            parent=self.styles['Normal'],
            fontSize=8,
            textColor=HexColor('#666666'),
            spaceAfter=4,
        ))
    
    def _add_header_footer(self, canvas, doc):
        canvas.saveState()
        # Header
        canvas.setFont('Helvetica-Bold', 8)
        canvas.setFillColor(HexColor('#1e3a5f'))
        canvas.drawString(inch, A4[1] - 0.5*inch, "GM University, Davangere - Smart Campus Management System")
        canvas.line(inch, A4[1] - 0.55*inch, A4[0] - inch, A4[1] - 0.55*inch)
        
        # Footer
        canvas.setFont('Helvetica', 7)
        canvas.setFillColor(HexColor('#666666'))
        canvas.drawString(inch, 0.5*inch, f"Generated on {datetime.now().strftime('%Y-%m-%d %H:%M')}")
        canvas.drawRightString(A4[0] - inch, 0.5*inch, f"Page {doc.page}")
        canvas.restoreState()
    
    def generate_student_performance_report(
        self,
        student_name: str,
        student_id: str,
        department: str,
        semester: int,
        marks_data: List[Dict],
        summary_stats: Dict
    ) -> bytes:
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=1*inch, bottomMargin=1*inch)
        story = []
        
        # Title
        story.append(Paragraph("Student Performance Report", self.styles['CustomTitle']))
        story.append(Spacer(1, 10))
        
        # Student Info
        info_data = [
            ["Student Name:", student_name],
            ["Student ID:", student_id],
            ["Department:", department],
            ["Semester:", str(semester)],
            ["Report Date:", datetime.now().strftime("%Y-%m-%d")],
        ]
        info_table = Table(info_data, colWidths=[2*inch, 4*inch])
        info_table.setStyle(TableStyle([
            ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
            ('FONTNAME', (1, 0), (1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
            ('TEXTCOLOR', (0, 0), (-1, -1), HexColor('#333333')),
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ]))
        story.append(info_table)
        story.append(Spacer(1, 20))
        
        # Summary Stats
        story.append(Paragraph("Performance Summary", self.styles['CustomHeading']))
        stats_data = [
            ["Metric", "Value"],
            ["Total Subjects", str(summary_stats.get('total_subjects', 0))],
            ["Average Percentage", f"{summary_stats.get('average_percentage', 0):.2f}%"],
            ["Highest Score", f"{summary_stats.get('highest_percentage', 0):.2f}%"],
            ["Lowest Score", f"{summary_stats.get('lowest_percentage', 0):.2f}%"],
            ["Subjects Passed", str(summary_stats.get('passed_subjects', 0))],
            ["Subjects Failed", str(summary_stats.get('failed_subjects', 0))],
        ]
        stats_table = Table(stats_data, colWidths=[3*inch, 3*inch])
        stats_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), HexColor('#1e3a5f')),
            ('TEXTCOLOR', (0, 0), (-1, 0), HexColor('#ffffff')),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('GRID', (0, 0), (-1, -1), 1, HexColor('#dddddd')),
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
            ('TOPPADDING', (0, 0), (-1, -1), 8),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
        ]))
        story.append(stats_table)
        story.append(Spacer(1, 20))
        
        # Marks Detail
        story.append(Paragraph("Subject-wise Performance", self.styles['CustomHeading']))
        
        marks_header = ["Subject", "Exam Type", "Marks Obtained", "Max Marks", "Percentage", "Grade"]
        marks_rows = [marks_header]
        
        for mark in marks_data:
            percentage = (mark['marks_obtained'] / mark['max_marks']) * 100 if mark['max_marks'] > 0 else 0
            grade = self._get_grade(percentage)
            marks_rows.append([
                mark['subject_name'],
                mark['exam_type'],
                str(mark['marks_obtained']),
                str(mark['max_marks']),
                f"{percentage:.2f}%",
                grade
            ])
        
        marks_table = Table(marks_rows, colWidths=[1.8*inch, 1*inch, 1*inch, 1*inch, 1*inch, 1*inch])
        marks_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), HexColor('#1e3a5f')),
            ('TEXTCOLOR', (0, 0), (-1, 0), HexColor('#ffffff')),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 0), (-1, -1), 9),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('ALIGN', (0, 1), (0, -1), 'LEFT'),
            ('GRID', (0, 0), (-1, -1), 1, HexColor('#dddddd')),
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
            ('TOPPADDING', (0, 0), (-1, -1), 6),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [HexColor('#ffffff'), HexColor('#f5f5f5')]),
        ]))
        story.append(marks_table)
        story.append(Spacer(1, 20))
        
        # Disclaimer
        story.append(Paragraph("Note: This report is generated for academic purposes. Please verify with official records.", self.styles['CustomSmall']))
        
        doc.build(story, onFirstPage=self._add_header_footer, onLaterPages=self._add_header_footer)
        buffer.seek(0)
        return buffer.read()
    
    def generate_attendance_report(
        self,
        student_name: str,
        student_id: str,
        department: str,
        semester: int,
        attendance_data: List[Dict],
        summary_stats: Dict
    ) -> bytes:
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=1*inch, bottomMargin=1*inch)
        story = []
        
        story.append(Paragraph("Attendance Report", self.styles['CustomTitle']))
        story.append(Spacer(1, 10))
        
        info_data = [
            ["Student Name:", student_name],
            ["Student ID:", student_id],
            ["Department:", department],
            ["Semester:", str(semester)],
            ["Report Date:", datetime.now().strftime("%Y-%m-%d")],
        ]
        info_table = Table(info_data, colWidths=[2*inch, 4*inch])
        info_table.setStyle(TableStyle([
            ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
            ('FONTNAME', (1, 0), (1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
        ]))
        story.append(info_table)
        story.append(Spacer(1, 20))
        
        # Summary
        story.append(Paragraph("Attendance Summary", self.styles['CustomHeading']))
        stats_data = [
            ["Metric", "Value"],
            ["Overall Attendance", f"{summary_stats.get('overall_percentage', 0):.2f}%"],
            ["Total Classes Conducted", str(summary_stats.get('total_classes', 0))],
            ["Total Classes Attended", str(summary_stats.get('total_attended', 0))],
            ["Subjects Below 75%", str(summary_stats.get('below_threshold', 0))],
        ]
        stats_table = Table(stats_data, colWidths=[3*inch, 3*inch])
        stats_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), HexColor('#1e3a5f')),
            ('TEXTCOLOR', (0, 0), (-1, 0), HexColor('#ffffff')),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
            ('GRID', (0, 0), (-1, -1), 1, HexColor('#dddddd')),
        ]))
        story.append(stats_table)
        story.append(Spacer(1, 20))
        
        # Subject-wise attendance
        story.append(Paragraph("Subject-wise Attendance", self.styles['CustomHeading']))
        
        att_header = ["Subject", "Classes Attended", "Total Classes", "Percentage", "Status"]
        att_rows = [att_header]
        
        for att in attendance_data:
            status = "✓ Good" if att['percentage'] >= 75 else "⚠ Low"
            att_rows.append([
                att['subject_name'],
                str(att['classes_attended']),
                str(att['total_classes']),
                f"{att['percentage']:.2f}%",
                status
            ])
        
        att_table = Table(att_rows, colWidths=[2*inch, 1.5*inch, 1.5*inch, 1.5*inch, 1.5*inch])
        att_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), HexColor('#1e3a5f')),
            ('TEXTCOLOR', (0, 0), (-1, 0), HexColor('#ffffff')),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 9),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('ALIGN', (0, 1), (0, -1), 'LEFT'),
            ('GRID', (0, 0), (-1, -1), 1, HexColor('#dddddd')),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [HexColor('#ffffff'), HexColor('#f5f5f5')]),
        ]))
        story.append(att_table)
        story.append(Spacer(1, 20))
        
        story.append(Paragraph("Note: Attendance below 75% may affect eligibility for examinations.", self.styles['CustomSmall']))
        
        doc.build(story, onFirstPage=self._add_header_footer, onLaterPages=self._add_header_footer)
        buffer.seek(0)
        return buffer.read()
    
    def generate_feedback_analysis_report(
        self,
        department: str,
        period: str,
        analysis_data: Dict
    ) -> bytes:
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=1*inch, bottomMargin=1*inch)
        story = []
        
        story.append(Paragraph("Feedback Analysis Report", self.styles['CustomTitle']))
        story.append(Spacer(1, 10))
        
        info_data = [
            ["Department:", department],
            ["Period:", period],
            ["Report Date:", datetime.now().strftime("%Y-%m-%d")],
        ]
        info_table = Table(info_data, colWidths=[2*inch, 4*inch])
        info_table.setStyle(TableStyle([
            ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
        ]))
        story.append(info_table)
        story.append(Spacer(1, 20))
        
        # Sentiment Distribution
        story.append(Paragraph("Sentiment Distribution", self.styles['CustomHeading']))
        sentiment = analysis_data.get('sentiment_distribution', {})
        sent_data = [
            ["Sentiment", "Count", "Percentage"],
            ["Positive", str(sentiment.get('positive', 0)), f"{sentiment.get('positive_pct', 0):.1f}%"],
            ["Neutral", str(sentiment.get('neutral', 0)), f"{sentiment.get('neutral_pct', 0):.1f}%"],
            ["Negative", str(sentiment.get('negative', 0)), f"{sentiment.get('negative_pct', 0):.1f}%"],
        ]
        sent_table = Table(sent_data, colWidths=[2*inch, 2*inch, 2*inch])
        sent_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), HexColor('#1e3a5f')),
            ('TEXTCOLOR', (0, 0), (-1, 0), HexColor('#ffffff')),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
            ('GRID', (0, 0), (-1, -1), 1, HexColor('#dddddd')),
        ]))
        story.append(sent_table)
        story.append(Spacer(1, 20))
        
        # Category-wise stats
        story.append(Paragraph("Category-wise Analysis", self.styles['CustomHeading']))
        cat_data = analysis_data.get('category_stats', [])
        if cat_data:
            cat_header = ["Category", "Total", "Avg Rating", "Positive", "Neutral", "Negative"]
            cat_rows = [cat_header]
            for cat in cat_data:
                cat_rows.append([
                    cat['category'],
                    str(cat['total']),
                    f"{cat['avg_rating']:.2f}",
                    str(cat['positive']),
                    str(cat['neutral']),
                    str(cat['negative'])
                ])
            cat_table = Table(cat_rows, colWidths=[1.3*inch, 0.8*inch, 0.8*inch, 0.8*inch, 0.8*inch, 0.8*inch])
            cat_table.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), HexColor('#1e3a5f')),
                ('TEXTCOLOR', (0, 0), (-1, 0), HexColor('#ffffff')),
                ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                ('FONTSIZE', (0, 0), (-1, -1), 9),
                ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
                ('ALIGN', (0, 1), (0, -1), 'LEFT'),
                ('GRID', (0, 0), (-1, -1), 1, HexColor('#dddddd')),
            ]))
            story.append(cat_table)
            story.append(Spacer(1, 20))
        
        # Common Topics
        story.append(Paragraph("Common Topics Identified", self.styles['CustomHeading']))
        topics = analysis_data.get('common_topics', [])
        if topics:
            for topic in topics[:10]:
                story.append(Paragraph(f"• {topic['topic']} (mentioned {topic['count']} times)", self.styles['CustomBody']))
        else:
            story.append(Paragraph("No common topics identified.", self.styles['CustomBody']))
        story.append(Spacer(1, 20))
        
        # Insights
        story.append(Paragraph("Key Insights", self.styles['CustomHeading']))
        insights = analysis_data.get('insights', [])
        if insights:
            for insight in insights:
                story.append(Paragraph(f"• {insight}", self.styles['CustomBody']))
        else:
            story.append(Paragraph("No specific insights generated.", self.styles['CustomBody']))
        
        doc.build(story, onFirstPage=self._add_header_footer, onLaterPages=self._add_header_footer)
        buffer.seek(0)
        return buffer.read()
    
    def generate_event_report(
        self,
        event_title: str,
        event_date: str,
        venue: str,
        registrations: List[Dict],
        stats: Dict
    ) -> bytes:
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=1*inch, bottomMargin=1*inch)
        story = []
        
        story.append(Paragraph("Event Participation Report", self.styles['CustomTitle']))
        story.append(Spacer(1, 10))
        
        info_data = [
            ["Event Title:", event_title],
            ["Event Date:", event_date],
            ["Venue:", venue],
            ["Report Date:", datetime.now().strftime("%Y-%m-%d")],
        ]
        info_table = Table(info_data, colWidths=[2*inch, 4*inch])
        info_table.setStyle(TableStyle([
            ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
        ]))
        story.append(info_table)
        story.append(Spacer(1, 20))
        
        # Stats
        story.append(Paragraph("Event Statistics", self.styles['CustomHeading']))
        stats_data = [
            ["Metric", "Value"],
            ["Total Registrations", str(stats.get('total_registrations', 0))],
            ["Total Attended", str(stats.get('total_attended', 0))],
            ["Attendance Rate", f"{stats.get('attendance_rate', 0):.1f}%"],
            ["Max Capacity", str(stats.get('max_capacity', 'N/A'))],
        ]
        stats_table = Table(stats_data, colWidths=[3*inch, 3*inch])
        stats_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), HexColor('#1e3a5f')),
            ('TEXTCOLOR', (0, 0), (-1, 0), HexColor('#ffffff')),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
            ('GRID', (0, 0), (-1, -1), 1, HexColor('#dddddd')),
        ]))
        story.append(stats_table)
        story.append(Spacer(1, 20))
        
        # Participant list
        story.append(Paragraph("Participant List", self.styles['CustomHeading']))
        
        part_header = ["Student ID", "Student Name", "Department", "Registration Date", "Status", "Attended"]
        part_rows = [part_header]
        
        for reg in registrations:
            part_rows.append([
                reg['student_id'],
                reg['student_name'],
                reg['department'],
                reg['registration_date'],
                reg['status'],
                "Yes" if reg['attended'] else "No"
            ])
        
        part_table = Table(part_rows, colWidths=[1*inch, 1.5*inch, 1.3*inch, 1.3*inch, 1*inch, 0.8*inch])
        part_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), HexColor('#1e3a5f')),
            ('TEXTCOLOR', (0, 0), (-1, 0), HexColor('#ffffff')),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 8),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('ALIGN', (0, 1), (1, -1), 'LEFT'),
            ('GRID', (0, 0), (-1, -1), 1, HexColor('#dddddd')),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [HexColor('#ffffff'), HexColor('#f5f5f5')]),
        ]))
        story.append(part_table)
        
        doc.build(story, onFirstPage=self._add_header_footer, onLaterPages=self._add_header_footer)
        buffer.seek(0)
        return buffer.read()
    
    def generate_generic_report(
        self,
        title: str,
        subtitle: str,
        headers: List[str],
        data: List[List],
        meta: Dict = None
    ) -> bytes:
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=1*inch, bottomMargin=1*inch)
        story = []
        
        story.append(Paragraph(title, self.styles['CustomTitle']))
        story.append(Paragraph(subtitle, self.styles['CustomSubHeading']))
        story.append(Spacer(1, 20))
        
        if meta:
            meta_data = [[k, str(v)] for k, v in meta.items()]
            meta_table = Table(meta_data, colWidths=[2.5*inch, 3.5*inch])
            meta_table.setStyle(TableStyle([
                ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
                ('FONTSIZE', (0, 0), (-1, -1), 10),
            ]))
            story.append(meta_table)
            story.append(Spacer(1, 20))
        
        table_data = [headers] + data
        col_width = (A4[0] - 2*inch) / len(headers)
        col_widths = [col_width] * len(headers)
        
        table = Table(table_data, colWidths=col_widths)
        table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), HexColor('#1e3a5f')),
            ('TEXTCOLOR', (0, 0), (-1, 0), HexColor('#ffffff')),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 9),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('GRID', (0, 0), (-1, -1), 1, HexColor('#dddddd')),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [HexColor('#ffffff'), HexColor('#f5f5f5')]),
        ]))
        story.append(table)
        
        doc.build(story, onFirstPage=self._add_header_footer, onLaterPages=self._add_header_footer)
        buffer.seek(0)
        return buffer.read()
    
    def _get_grade(self, percentage: float) -> str:
        if percentage >= 90:
            return "A+"
        elif percentage >= 80:
            return "A"
        elif percentage >= 70:
            return "B+"
        elif percentage >= 60:
            return "B"
        elif percentage >= 50:
            return "C"
        elif percentage >= 40:
            return "D"
        else:
            return "F"


pdf_service = PDFService()