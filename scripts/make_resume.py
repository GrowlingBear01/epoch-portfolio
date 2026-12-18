from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_RIGHT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "resume.pdf")

INK = colors.HexColor("#111111")
MUTED = colors.HexColor("#444444")
RULE = colors.HexColor("#999999")
ACCENT = colors.HexColor("#1F3A8A")
LINK = "#1F3A8A"

name_style = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=19, leading=22, textColor=INK, spaceAfter=2)
contact_style = ParagraphStyle("contact", fontName="Helvetica", fontSize=8.6, leading=11.5, textColor=MUTED)
section_style = ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=9.6, leading=11, textColor=ACCENT, spaceBefore=5.5, spaceAfter=2.2)
body_style = ParagraphStyle("body", fontName="Helvetica", fontSize=8.6, leading=11.1, textColor=INK, spaceAfter=1.4)
bullet_style = ParagraphStyle("bullet", parent=body_style, leftIndent=10, bulletIndent=1, spaceAfter=1.0)
role_style = ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=9, leading=11.4, textColor=INK)
meta_style = ParagraphStyle("meta", fontName="Helvetica-Oblique", fontSize=8.4, leading=11.4, textColor=MUTED, alignment=TA_RIGHT)


def link(url, text=None):
    return f'<link href="{url}" color="{LINK}">{text or url}</link>'


def section(title):
    return [Paragraph(title.upper(), section_style),
            HRFlowable(width="100%", thickness=0.6, color=RULE, spaceBefore=0, spaceAfter=4)]


def row(left, right, left_style=role_style, right_style=meta_style):
    t = Table([[Paragraph(left, left_style), Paragraph(right, right_style)]],
              colWidths=[141 * mm, 37 * mm])
    t.setStyle(TableStyle([
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 1.5),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ]))
    return t


def bullet(text):
    return Paragraph(text, bullet_style, bulletText="\u2022")


story = []

# Header
story.append(Paragraph("Nishant Kumar", name_style))
story.append(Paragraph(
    "Gwalior, Madhya Pradesh, India &nbsp;|&nbsp; +91 7974650135 &nbsp;|&nbsp; "
    f'{link("mailto:Nishant.k.singh50@gmail.com", "Nishant.k.singh50@gmail.com")}',
    contact_style))
story.append(Spacer(1, 1.5))
story.append(Paragraph(
    f'{link("https://github.com/GrowlingBear01", "GitHub")} &nbsp;|&nbsp; '
    f'{link("https://www.linkedin.com/in/nishant-singh-000065298/", "LinkedIn")} &nbsp;|&nbsp; '
    f'{link("https://nishant-portfolio-indol.vercel.app/", "Portfolio")}',
    contact_style))
story.append(Spacer(1, 3))

# Summary
story += section("Summary")
story.append(Paragraph(
    "Computer Science undergraduate who enjoys turning ideas into working products, from computer vision "
    "systems for plant disease detection to full-stack web applications. Curious and self-driven, I enjoy "
    "solving practical problems through software development and applied AI.", body_style))

# Education
story += section("Education")
story.append(row("Amity University, Gwalior", "Expected Graduation: 2027"))
story.append(Paragraph("B.Tech in Computer Science &amp; Engineering &nbsp;|&nbsp; CGPA: 7.56 / 10.0", body_style))

# Skills
story += section("Technical Skills")
skills = [
    ("Languages", "Python, Java, JavaScript, C, C++, SQL"),
    ("Frontend", "React.js, HTML, CSS"),
    ("Backend", "Node.js, Express.js, FastAPI, Django, Spring Boot, REST APIs"),
    ("Databases", "MongoDB, MySQL"),
    ("AI/ML", "PyTorch, TensorFlow, Keras, scikit-learn, YOLO, EfficientNet, OpenCV, Pandas, NumPy, Matplotlib"),
    ("Tools", "Git, GitHub, Docker, Postman, Hugging Face"),
    ("CS Fundamentals", "Data Structures & Algorithms, OOP, DBMS, Operating Systems"),
]
skill_rows = [[Paragraph(f"<b>{k}:</b>", body_style), Paragraph(v, body_style)] for k, v in skills]
st = Table(skill_rows, colWidths=[29 * mm, 149 * mm])
st.setStyle(TableStyle([
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
    ("TOPPADDING", (0, 0), (-1, -1), 0),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 1.2),
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
]))
story.append(st)

# Projects
story += section("Projects")
story.append(row("CropSafe Advisor – AI Plant Disease Detection", "PyTorch, YOLOv11n, EfficientNet, Gemini"))
story.append(Paragraph(f'GitHub: {link("https://github.com/GrowlingBear01/CropSafe_Advisor")}', body_style))
story.append(bullet(
    "Built a two-stage computer vision pipeline: YOLOv11n for leaf detection and EfficientNet-B0 for disease "
    "classification, achieving 99.74% test accuracy on 54K+ PlantVillage images across 38 classes."))
story.append(bullet(
    "Integrated a Gemini-powered advisory layer for disease explanations, treatment and prevention guidance; "
    "deployed on Hugging Face Spaces."))

story.append(Spacer(1, 2.5))
story.append(row("Matty – Full-Stack Design Editor", "React, Node.js, Express.js, MongoDB, Docker"))
story.append(Paragraph(
    f'GitHub: {link("https://github.com/GrowlingBear01/matty-design-tool")} &nbsp;|&nbsp; '
    f'Live demo: {link("https://matty-design-tool-eight.vercel.app/")}', body_style))
story.append(bullet(
    "Developed a full-stack graphic design editor with an interactive Konva.js canvas for creating, editing, "
    "saving and exporting designs."))
story.append(bullet(
    "Implemented JWT authentication, MongoDB design storage, Cloudinary image uploads, templates, undo/redo and "
    "PNG/PDF export; containerized with Docker Compose."))

story.append(Spacer(1, 2.5))
story.append(row("SahayakAI – Bilingual AI Web Assistant", "React, FastAPI, Gemini, SSE"))
story.append(Paragraph(f'GitHub: {link("https://github.com/GrowlingBear01/SahayakAI")}', body_style))
story.append(bullet(
    "Built a bilingual, voice-enabled assistant prototype for public-information discovery and guided "
    "form-completion workflows."))
story.append(bullet(
    "Implemented AI-based task planning, structured data validation, user approval checkpoints and real-time "
    "progress updates using Server-Sent Events (SSE)."))

# Experience
story += section("Experience")
story.append(row("GlobalNext Consulting India Pvt. Ltd. (GNCIPL)", "Aug 2025 – Sept 2025"))
story.append(Paragraph("AI-ML Intern", role_style))
story.append(bullet(
    "Developed a TensorFlow/Keras emotion classification model using tokenization, sequence padding, embeddings, "
    "and multi-class prediction."))
story.append(bullet(
    "Performed EDA and data visualization on retail and Indian cybercrime datasets using Python, Pandas, NumPy, "
    "Matplotlib, and Seaborn."))
story.append(Spacer(1, 2.5))
story.append(row("All India Council for Technical Education (AICTE)", ""))
story.append(Paragraph("AI-ML Virtual Intern", role_style))
story.append(bullet(
    "Completed project-based training in machine learning workflows, model development, and data-driven applications."))

# Certifications
story += section("Certifications")
certs = [
    "Virtual Internship Certification in AI-ML – AICTE",
    "Data Science Master Virtual Internship – EduSkills, supported by Siemens",
    "Machine Learning and Image Processing – Nasscom Foundation (thingQubator)",
    "EduSkills TECH CAMP on Google Android – Supported by Google for Developers",
    "Introduction to Docker and Kubernetes – thingQbator, Nasscom Foundation",
]
for c in certs:
    story.append(bullet(c))

doc = SimpleDocTemplate(OUT, pagesize=A4,
                        leftMargin=16 * mm, rightMargin=16 * mm,
                        topMargin=11 * mm, bottomMargin=10 * mm,
                        title="Nishant Kumar — Resume", author="Nishant Kumar",
                        subject="Resume")
doc.build(story)
print("wrote", OUT)
