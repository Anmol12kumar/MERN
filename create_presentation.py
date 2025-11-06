from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor

# Create a presentation object
prs = Presentation()
prs.slide_width = Inches(10)
prs.slide_height = Inches(7.5)

def add_title_slide(prs, title, subtitle):
    """Add a title slide"""
    slide_layout = prs.slide_layouts[6]  # Blank layout
    slide = prs.slides.add_slide(slide_layout)
    
    # Add background color
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = RGBColor(0, 51, 102)  # Dark blue
    
    # Add title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(2.5), Inches(9), Inches(1))
    title_frame = title_box.text_frame
    title_frame.text = title
    title_para = title_frame.paragraphs[0]
    title_para.font.size = Pt(44)
    title_para.font.bold = True
    title_para.font.color.rgb = RGBColor(255, 255, 255)
    title_para.alignment = PP_ALIGN.CENTER
    
    # Add subtitle
    subtitle_box = slide.shapes.add_textbox(Inches(0.5), Inches(4), Inches(9), Inches(0.8))
    subtitle_frame = subtitle_box.text_frame
    subtitle_frame.text = subtitle
    subtitle_para = subtitle_frame.paragraphs[0]
    subtitle_para.font.size = Pt(24)
    subtitle_para.font.color.rgb = RGBColor(200, 220, 255)
    subtitle_para.alignment = PP_ALIGN.CENTER

def add_content_slide(prs, title, content_points, bg_color=RGBColor(240, 248, 255)):
    """Add a content slide with bullet points"""
    slide_layout = prs.slide_layouts[6]  # Blank layout
    slide = prs.slides.add_slide(slide_layout)
    
    # Add background color
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = bg_color
    
    # Add title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.5), Inches(9), Inches(0.8))
    title_frame = title_box.text_frame
    title_frame.text = title
    title_para = title_frame.paragraphs[0]
    title_para.font.size = Pt(36)
    title_para.font.bold = True
    title_para.font.color.rgb = RGBColor(0, 51, 102)
    
    # Add content
    content_box = slide.shapes.add_textbox(Inches(0.8), Inches(1.8), Inches(8.4), Inches(5))
    text_frame = content_box.text_frame
    text_frame.word_wrap = True
    
    for i, point in enumerate(content_points):
        if i == 0:
            p = text_frame.paragraphs[0]
        else:
            p = text_frame.add_paragraph()
        
        p.text = point
        p.level = 0
        p.font.size = Pt(20)
        p.font.color.rgb = RGBColor(51, 51, 51)
        p.space_before = Pt(12)
        p.space_after = Pt(12)

def add_two_column_slide(prs, title, left_title, left_points, right_title, right_points):
    """Add a slide with two columns"""
    slide_layout = prs.slide_layouts[6]
    slide = prs.slides.add_slide(slide_layout)
    
    # Background
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = RGBColor(240, 248, 255)
    
    # Title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.5), Inches(9), Inches(0.8))
    title_frame = title_box.text_frame
    title_frame.text = title
    title_para = title_frame.paragraphs[0]
    title_para.font.size = Pt(36)
    title_para.font.bold = True
    title_para.font.color.rgb = RGBColor(0, 51, 102)
    
    # Left column
    left_box = slide.shapes.add_textbox(Inches(0.5), Inches(1.8), Inches(4.2), Inches(5))
    left_frame = left_box.text_frame
    left_frame.word_wrap = True
    
    # Left title
    p = left_frame.paragraphs[0]
    p.text = left_title
    p.font.size = Pt(24)
    p.font.bold = True
    p.font.color.rgb = RGBColor(0, 102, 204)
    p.space_after = Pt(12)
    
    # Left points
    for point in left_points:
        p = left_frame.add_paragraph()
        p.text = point
        p.font.size = Pt(18)
        p.font.color.rgb = RGBColor(51, 51, 51)
        p.space_before = Pt(8)
    
    # Right column
    right_box = slide.shapes.add_textbox(Inches(5.3), Inches(1.8), Inches(4.2), Inches(5))
    right_frame = right_box.text_frame
    right_frame.word_wrap = True
    
    # Right title
    p = right_frame.paragraphs[0]
    p.text = right_title
    p.font.size = Pt(24)
    p.font.bold = True
    p.font.color.rgb = RGBColor(0, 102, 204)
    p.space_after = Pt(12)
    
    # Right points
    for point in right_points:
        p = right_frame.add_paragraph()
        p.text = point
        p.font.size = Pt(18)
        p.font.color.rgb = RGBColor(51, 51, 51)
        p.space_before = Pt(8)

# Slide 1: Title Slide
add_title_slide(prs, 
    "Human Digital Twin Technology Using IoT in Personalized Healthcare",
    "Revolutionizing Patient Care Through Digital Innovation")

# Slide 2: Introduction
add_content_slide(prs, "Introduction", [
    "• Digital Twin: A virtual replica of a physical entity that mirrors real-time data and behavior",
    "• Human Digital Twin (HDT): A dynamic digital representation of an individual's physiological and health status",
    "• Integration with IoT enables continuous monitoring and personalized healthcare delivery",
    "• Transforms reactive healthcare into proactive, predictive, and preventive care"
])

# Slide 3: What is Human Digital Twin?
add_content_slide(prs, "What is Human Digital Twin?", [
    "• Virtual model that simulates a person's biological systems and health conditions",
    "• Continuously updated with real-time data from IoT sensors and medical devices",
    "• Incorporates genetic information, lifestyle data, and medical history",
    "• Uses AI and machine learning to predict health outcomes and treatment responses",
    "• Enables personalized treatment plans tailored to individual patient characteristics"
])

# Slide 4: IoT in Healthcare
add_content_slide(prs, "IoT in Healthcare Ecosystem", [
    "• Wearable Devices: Smartwatches, fitness trackers, biosensors monitoring vital signs",
    "• Implantable Sensors: Continuous glucose monitors, cardiac monitors, smart pacemakers",
    "• Remote Monitoring Systems: Home-based health monitoring devices",
    "• Smart Medical Equipment: Connected diagnostic tools and treatment devices",
    "• Real-time Data Collection: 24/7 monitoring of heart rate, blood pressure, oxygen levels, activity, sleep patterns"
])

# Slide 5: Architecture & Technology Stack
add_content_slide(prs, "Technology Architecture", [
    "• Data Collection Layer: IoT sensors, wearables, medical devices, EHR systems",
    "• Communication Layer: 5G networks, Bluetooth, Wi-Fi, cloud connectivity",
    "• Data Processing Layer: Edge computing, cloud platforms, big data analytics",
    "• Intelligence Layer: AI/ML algorithms, predictive models, simulation engines",
    "• Application Layer: Clinical decision support, patient dashboards, alert systems"
])

# Slide 6: Key Applications
add_content_slide(prs, "Key Applications in Healthcare", [
    "• Chronic Disease Management: Real-time monitoring of diabetes, hypertension, heart disease",
    "• Predictive Diagnostics: Early detection of health deterioration and disease onset",
    "• Personalized Treatment: Customized medication dosages and therapy plans",
    "• Surgical Planning: Virtual simulation of procedures before actual surgery",
    "• Remote Patient Monitoring: Continuous care for elderly and post-operative patients",
    "• Clinical Trials: Virtual testing of drug efficacy and side effects"
])

# Slide 7: Benefits - Two Column
add_two_column_slide(prs, "Benefits of HDT with IoT",
    "For Patients",
    [
        "• Personalized care plans",
        "• Early disease detection",
        "• Reduced hospital visits",
        "• Better treatment outcomes",
        "• Improved quality of life",
        "• Patient empowerment"
    ],
    "For Healthcare Providers",
    [
        "• Data-driven decisions",
        "• Predictive analytics",
        "• Optimized resource allocation",
        "• Reduced healthcare costs",
        "• Enhanced patient engagement",
        "• Improved care coordination"
    ])

# Slide 8: Real-World Use Cases
add_content_slide(prs, "Real-World Use Cases", [
    "• Cardiovascular Monitoring: Digital twins predict heart attack risks using continuous ECG data",
    "• Diabetes Management: Automated insulin delivery based on real-time glucose monitoring",
    "• Cancer Treatment: Personalized chemotherapy dosing using patient-specific tumor models",
    "• Rehabilitation: Virtual physical therapy with motion sensors and progress tracking",
    "• Mental Health: Mood tracking and intervention through wearable stress sensors"
])

# Slide 9: Challenges
add_content_slide(prs, "Challenges & Considerations", [
    "• Data Privacy & Security: Protecting sensitive health information from breaches",
    "• Interoperability: Integration of diverse IoT devices and healthcare systems",
    "• Data Quality & Accuracy: Ensuring reliable sensor data and model validation",
    "• Regulatory Compliance: Meeting healthcare regulations (HIPAA, GDPR, FDA)",
    "• High Implementation Costs: Infrastructure, technology, and training investments",
    "• Ethical Concerns: Data ownership, consent, and algorithmic bias"
])

# Slide 10: Future Trends
add_content_slide(prs, "Future Trends & Opportunities", [
    "• AI-Powered Precision Medicine: Hyper-personalized treatments based on genetic profiles",
    "• 5G & Edge Computing: Faster data processing and real-time interventions",
    "• Blockchain Integration: Secure, decentralized health data management",
    "• Virtual Clinical Trials: Reduced costs and faster drug development",
    "• Preventive Healthcare: Shift from treatment to prevention through continuous monitoring",
    "• Global Health Equity: Accessible healthcare through remote monitoring technologies"
])

# Slide 11: Conclusion
add_content_slide(prs, "Conclusion", [
    "• Human Digital Twin technology represents a paradigm shift in healthcare delivery",
    "• IoT integration enables continuous, real-time health monitoring and intervention",
    "• Personalized healthcare becomes achievable through data-driven insights",
    "• Challenges exist but are outweighed by potential benefits for patients and providers",
    "• The future of healthcare is predictive, preventive, and personalized",
    "• Collaboration between technology and healthcare sectors is essential for success"
])

# Slide 12: Thank You
add_title_slide(prs,
    "Thank You",
    "Questions & Discussion")

# Save the presentation
prs.save('/vercel/sandbox/Human_Digital_Twin_Healthcare_IoT.pptx')
print("✓ Presentation created successfully!")
print("✓ File saved as: Human_Digital_Twin_Healthcare_IoT.pptx")
print("✓ Total slides: 12")
