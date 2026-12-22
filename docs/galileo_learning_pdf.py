from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.lib import colors

# Create PDF document
doc = SimpleDocTemplate(
    "Galileo_GDS_Complete_Reference_Guide.pdf",
    pagesize=A4,
    rightMargin=0.75*inch,
    leftMargin=0.75*inch,
    topMargin=0.75*inch,
    bottomMargin=0.75*inch
)

# Define colors
NAVY = HexColor("#1B2A4A")
ORANGE = HexColor("#E86C00")
BLUE = HexColor("#007BFF")
GREEN = HexColor("#28A745")
DARK_GRAY = HexColor("#2C3E6B")
LIGHT_GRAY = HexColor("#F0F4F8")
WHITE = HexColor("#FFFFFF")

# Get styles
styles = getSampleStyleSheet()

# Custom styles
title_style = ParagraphStyle(
    'CustomTitle',
    parent=styles['Title'],
    fontSize=28,
    leading=34,
    textColor=NAVY,
    spaceAfter=12,
    alignment=TA_CENTER,
    fontName='Helvetica-Bold'
)

subtitle_style = ParagraphStyle(
    'CustomSubtitle',
    parent=styles['Normal'],
    fontSize=16,
    leading=20,
    textColor=ORANGE,
    spaceAfter=20,
    alignment=TA_CENTER,
    fontName='Helvetica'
)

heading1_style = ParagraphStyle(
    'Heading1Custom',
    parent=styles['Heading1'],
    fontSize=20,
    leading=26,
    textColor=NAVY,
    spaceBefore=16,
    spaceAfter=10,
    fontName='Helvetica-Bold',
    borderWidth=0,
    borderPadding=0,
    borderColor=ORANGE,
)

heading2_style = ParagraphStyle(
    'Heading2Custom',
    parent=styles['Heading2'],
    fontSize=16,
    leading=22,
    textColor=DARK_GRAY,
    spaceBefore=12,
    spaceAfter=8,
    fontName='Helvetica-Bold'
)

heading3_style = ParagraphStyle(
    'Heading3Custom',
    parent=styles['Heading3'],
    fontSize=13,
    leading=18,
    textColor=BLUE,
    spaceBefore=8,
    spaceAfter=4,
    fontName='Helvetica-Bold'
)

body_style = ParagraphStyle(
    'BodyCustom',
    parent=styles['Normal'],
    fontSize=11,
    leading=15,
    textColor=DARK_GRAY,
    spaceAfter=6,
    alignment=TA_JUSTIFY,
    fontName='Helvetica'
)

code_style = ParagraphStyle(
    'CodeCustom',
    parent=styles['Normal'],
    fontSize=10,
    leading=13,
    textColor=BLUE,
    spaceAfter=4,
    spaceBefore=2,
    fontName='Courier',
    backColor=LIGHT_GRAY,
    borderWidth=0.5,
    borderColor=BLUE,
    borderPadding=4,
    leftIndent=20
)

code_inline_style = ParagraphStyle(
    'CodeInlineCustom',
    parent=styles['Normal'],
    fontSize=11,
    leading=15,
    textColor=BLUE,
    fontName='Courier'
)

bullet_style = ParagraphStyle(
    'BulletCustom',
    parent=styles['Normal'],
    fontSize=11,
    leading=15,
    textColor=DARK_GRAY,
    spaceAfter=4,
    leftIndent=20,
    bulletIndent=8,
    fontName='Helvetica'
)

note_style = ParagraphStyle(
    'NoteCustom',
    parent=styles['Normal'],
    fontSize=10,
    leading=14,
    textColor=GREEN,
    spaceAfter=6,
    spaceBefore=6,
    leftIndent=20,
    rightIndent=20,
    fontName='Helvetica-Oblique',
    backColor=HexColor("#E8F5E9"),
    borderWidth=0.5,
    borderColor=GREEN,
    borderPadding=6
)

# Build story
story = []

# ==========================================
# COVER PAGE
# ==========================================
story.append(Spacer(1, 2*inch))
story.append(Paragraph("Galileo GDS", title_style))
story.append(Paragraph("Complete Commands & Codes Reference Guide", subtitle_style))
story.append(Spacer(1, 0.5*inch))
story.append(Paragraph("From Beginner to Expert", ParagraphStyle(
    'Tagline', parent=styles['Normal'], fontSize=14, leading=18, textColor=DARK_GRAY, alignment=TA_CENTER
)))
story.append(Spacer(1, 0.3*inch))
story.append(Paragraph("Travel Agency Training Program", ParagraphStyle(
    'Program', parent=styles['Normal'], fontSize=12, leading=16, textColor=BLUE, alignment=TA_CENTER
)))
story.append(Spacer(1, 1.5*inch))
story.append(Paragraph("Comprehensive reference covering all essential Galileo commands,<br/>codes, workflows, and practical demo scenarios.", ParagraphStyle(
    'Desc', parent=styles['Normal'], fontSize=11, leading=16, textColor=DARK_GRAY, alignment=TA_CENTER
)))
story.append(PageBreak())

# ==========================================
# TABLE OF CONTENTS
# ==========================================
story.append(Paragraph("Table of Contents", heading1_style))
story.append(Spacer(1, 0.2*inch))

toc_items = [
    ("1.", "Introduction to Galileo GDS", "3"),
    ("2.", "Sign-In / Sign-Out & Security", "4"),
    ("3.", "Basic Navigation & Display Commands", "6"),
    ("4.", "Airline & Airport Codes", "8"),
    ("5.", "Availability & Schedule Display", "9"),
    ("6.", "Fare Display & Pricing", "12"),
    ("7.", "PNR Creation & Management", "15"),
    ("8.", "Ticketing & Issuance", "22"),
    ("9.", "Queue Management", "26"),
    ("10.", "Hotel & Car Rental Commands", "28"),
    ("11.", "Advanced Features & Shortcuts", "30"),
    ("12.", "Practice Exercises & Demo Scenarios", "33"),
    ("13.", "Quick Reference Card", "38"),
    ("14.", "Next Steps & Resources", "40"),
]

for num, title, page in toc_items:
    story.append(Paragraph(f"<b>{num}</b>  {title}", ParagraphStyle(
        'TOC', parent=styles['Normal'], fontSize=12, leading=18, textColor=DARK_GRAY, leftIndent=20
    )))

story.append(PageBreak())

# ==========================================
# SECTION 1: INTRODUCTION
# ==========================================
story.append(Paragraph("1. Introduction to Galileo GDS", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("What is Galileo?", heading2_style))
story.append(Paragraph(
    "Galileo is a Global Distribution System (GDS) owned by Travelport. It is used by travel agents worldwide "
    "to access real-time inventory for airlines, hotels, car rentals, cruises, rail, and tour packages. "
    "Galileo's main competitors are Amadeus, Sabre, and Worldspan (also owned by Travelport).",
    body_style
))

story.append(Paragraph("Key Features:", heading3_style))
features = [
    "Real-time airline schedules, availability, and fares",
    "Hotel availability and rates worldwide",
    "Car rental availability and pricing",
    "Cruise, rail, and tour package booking",
    "PNR (Passenger Name Record) management",
    "Automated ticketing and e-ticket issuance",
    "Queue management for workflow organization",
    "Multi-currency and multi-language support"
]
for f in features:
    story.append(Paragraph(f"• {f}", bullet_style))

story.append(Paragraph("System Access Methods:", heading3_style))
access = [
    ("Classic Terminal (Cryptic)", "Command-line interface using cryptic codes — the foundation of all GDS operations"),
    ("Galileo Viewpoint", "Graphical user interface (GUI) for Windows — visual wrapper over cryptic commands"),
    ("Galileo Smartpoint", "Web-based interface — modern, browser-based access"),
    ("Web Services / API", "XML/JSON APIs for system integration and automation")
]
for name, desc in access:
    story.append(Paragraph(f"<b>{name}:</b> {desc}", bullet_style))

story.append(Paragraph("System Architecture:", heading3_style))
story.append(Paragraph(
    "Galileo runs on mainframe processors in multiple redundant data centers worldwide. Communication occurs via "
    "TCP/IP, X.25, or dedicated lines. Typical response time for most queries is sub-second.",
    body_style
))

story.append(PageBreak())

# ==========================================
# SECTION 2: SIGN-IN / SIGN-OUT
# ==========================================
story.append(Paragraph("2. Sign-In / Sign-Out & Security", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Basic Sign-In Commands", heading2_style))

signin_commands = [
    ("Basic Sign-In", "SI/AGENTID/PASSWORD", "SI/JOHN123/PASS456"),
    ("With PCC (Pseudo City Code)", "SI/AGENTID/PASSWORD/PCC", "SI/JOHN123/PASS456/ABC123"),
    ("With Duty Code", "SI/AGENTID/PASSWORD/DUTY", "SI/JOHN123/PASS456/SUP"),
    ("Sign-Out (Current Agent)", "SO", "—"),
    ("Sign-Out Specific Agent", "SO/AGENTID", "SO/JOHN123"),
]
for name, syntax, example in signin_commands:
    story.append(Paragraph(f"<b>{name}:</b>", heading3_style))
    story.append(Paragraph(f"Syntax: <font face='Courier' color='#007BFF'>{syntax}</font>", body_style))
    if example != "—":
        story.append(Paragraph(f"Example: <font face='Courier' color='#007BFF'>{example}</font>", body_style))
    story.append(Spacer(1, 0.05*inch))

story.append(Paragraph("Security & Agent Management", heading2_style))

security_commands = [
    ("Change Password", "SI/AGENTID/OLDPASS/NEWPASS", "SI/JOHN123/PASS456/NEWPASS789"),
    ("Display Current Agent Info", "*A", "—"),
    ("Display Specific Agent Info", "*A/AGENTID", "*A/JOHN123"),
    ("Display All Signed-In Agents", "*S", "—"),
    ("Display Agents in PCC", "*S/PCC", "*S/ABC123"),
    ("Lock Terminal", "LT", "Requires password to unlock"),
    ("Unlock Terminal", "UT", "—"),
]
for name, syntax, example in security_commands:
    story.append(Paragraph(f"<b>{name}:</b>", heading3_style))
    story.append(Paragraph(f"Syntax: <font face='Courier' color='#007BFF'>{syntax}</font>", body_style))
    if example != "—":
        story.append(Paragraph(f"Example: <font face='Courier' color='#007BFF'>{example}</font>", body_style))
    story.append(Spacer(1, 0.05*inch))

story.append(PageBreak())

# ==========================================
# SECTION 3: BASIC NAVIGATION
# ==========================================
story.append(Paragraph("3. Basic Navigation & Display Commands", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Help System", heading2_style))
help_cmds = [
    ("HELP", "Main help menu"),
    ("HELP TOPIC", "Help on specific topic (e.g., HELP AVAILABILITY, HELP PNR, HELP FARE)"),
]
for syntax, desc in help_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("System Information", heading2_style))
sys_cmds = [
    ("*V", "System version"),
    ("*T", "Current time and date"),
    ("*C", "Currency exchange rates"),
    ("*C/USD/EUR", "Specific currency conversion (USD to EUR)"),
    ("*G", "GMT offset"),
    ("CL", "Clear screen"),
]
for syntax, desc in sys_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(PageBreak())

# ==========================================
# SECTION 4: CODES
# ==========================================
story.append(Paragraph("4. Airline & Airport Codes", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Airline Codes", heading2_style))
airline_cmds = [
    ("DN/AIRLINE CODE", "Decode airline code (e.g., DN/BA → British Airways)"),
    ("EN/AIRLINE NAME", "Encode airline name to code (e.g., EM/AMERICAN → AA)"),
]
for syntax, desc in airline_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("Airport / City Codes", heading2_style))
airport_cmds = [
    ("DN/CITY CODE", "Decode city/airport code (e.g., DN/LON → London all airports)"),
    ("DN/AIRPORT CODE", "Decode specific airport (e.g., DN/LHR → London Heathrow)"),
    ("EN/CITY NAME", "Encode city name to code (e.g., EM/NEW YORK → NYC, EM/LONDON → LON)"),
]
for syntax, desc in airport_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("Aircraft & Equipment Codes", heading2_style))
story.append(Paragraph(
    "<font face='Courier' color='#007BFF'>DN/EQUIP CODE</font> — Decode equipment code (e.g., DN/77W → Boeing 777-300ER)",
    bullet_style
))

story.append(Paragraph("Common Airline Codes Reference", heading3_style))
airline_table_data = [
    ['Code', 'Airline', 'Code', 'Airline'],
    ['AA', 'American Airlines', 'BA', 'British Airways'],
    ['AF', 'Air France', 'CA', 'Air China'],
    ['AY', 'Finnair', 'CZ', 'China Southern'],
    ['DL', 'Delta Air Lines', 'EK', 'Emirates'],
    ['EY', 'Etihad Airways', 'GA', 'Garuda Indonesia'],
    ['IB', 'Iberia', 'JL', 'Japan Airlines'],
    ['KE', 'Korean Air', 'KL', 'KLM Royal Dutch'],
    ['LH', 'Lufthansa', 'MH', 'Malaysia Airlines'],
    ['NH', 'ANA', 'QF', 'Qantas'],
    ['QR', 'Qatar Airways', 'SQ', 'Singapore Airlines'],
    ['TG', 'Thai Airways', 'TK', 'Turkish Airlines'],
    ['UA', 'United Airlines', 'VS', 'Virgin Atlantic'],
]
airline_table = Table(airline_table_data, colWidths=[0.6*inch, 2.2*inch, 0.6*inch, 2.2*inch])
airline_table.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), NAVY),
    ('TEXTCOLOR', (0,0), (-1,0), WHITE),
    ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
    ('FONTSIZE', (0,0), (-1,-1), 9),
    ('GRID', (0,0), (-1,-1), 0.5, colors.grey),
    ('ROWBACKGROUNDS', (0,1), (-1,-1), [WHITE, LIGHT_GRAY]),
    ('ALIGN', (0,0), (-1,-1), 'LEFT'),
]))
story.append(airline_table)

story.append(PageBreak())

# ==========================================
# SECTION 5: AVAILABILITY
# ==========================================
story.append(Paragraph("5. Availability & Schedule Display", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Basic Availability Commands", heading2_style))

avail_basic = [
    ("Standard Availability", "AV/DEP-ARR/DATE", "AV/LON-NYC/15DEC", "AV/LHR-JFK/15DEC"),
    ("With Airline Preference", "AV/DEP-ARR/DATE/A-AL", "AV/LON-NYC/15DEC/A-BA", "AV/LHR-JFK/15DEC/A-BA,VS"),
    ("With Time Preference", "AV/DEP-ARR/DATE/T-TIME", "AV/LON-NYC/15DEC/T-1000", "AV/LHR-JFK/15DEC/T-1400-1800"),
    ("With Cabin Class", "AV/DEP-ARR/DATE/C-CLASS", "AV/LON-NYC/15DEC/C-F (First)", "AV/LON-NYC/15DEC/C-C (Business)"),
    ("", "", "AV/LON-NYC/15DEC/C-Y (Economy)", "AV/LON-NYC/15DEC/C-W (Premium Eco)"),
]
for name, syntax, ex1, ex2 in avail_basic:
    if name:
        story.append(Paragraph(f"<b>{name}:</b>", heading3_style))
    story.append(Paragraph(f"Syntax: <font face='Courier' color='#007BFF'>{syntax}</font>", body_style))
    if ex1:
        story.append(Paragraph(f"Example: <font face='Courier' color='#007BFF'>{ex1}</font>", body_style))
    if ex2 and not name:
        story.append(Paragraph(f"Example: <font face='Courier' color='#007BFF'>{ex2}</font>", body_style))
    story.append(Spacer(1, 0.05*inch))

story.append(Paragraph("Advanced Availability Options", heading2_style))

avail_adv = [
    ("Combined Options", "AV/LON-NYC/15DEC/A-BA,VS/T-1000-1400/C-C"),
    ("Direct Flights Only", "AV/LON-NYC/15DEC/D"),
    ("Specific Flight Number", "AV/LON-NYC/15DEC/F-BA178"),
    ("Exclude Airlines", "AV/LON-NYC/15DEC/X-BA,VS"),
    ("Connection Points (Via)", "AV/LON-NYC/15DEC/V-LHR"),
    ("Max Connections", "AV/LON-NYC/15DEC/M-1"),
    ("Return Availability", "AV/LON-NYC/15DEC/RET-22DEC"),
    ("Return with Options", "AV/LHR-JFK/15DEC/RET-22DEC/A-BA/C-C"),
]
for name, syntax in avail_adv:
    story.append(Paragraph(f"<b>{name}:</b> <font face='Courier' color='#007BFF'>{syntax}</font>", bullet_style))

story.append(PageBreak())

story.append(Paragraph("Schedule Display (Timetable)", heading2_style))
sched_cmds = [
    ("TI/DEP-ARR/DATE", "Timetable for city pair (e.g., TI/LON-NYC/15DEC)"),
    ("TI/DEP-ARR/DATE/A-AL", "Timetable with airline filter (e.g., TI/LHR-JFK/15DEC/A-BA)"),
    ("FD/FLIGHT/DATE", "Flight details — equipment, times, days, meals (e.g., FD/BA178/15DEC)"),
    ("MC/ARR-DEP/AIRPORT", "Minimum connect time (e.g., MC/LHR/JFK/LHR)"),
]
for syntax, desc in sched_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("Availability Scrolling", heading3_style))
scroll_cmds = [
    ("MD", "Move down"),
    ("MU", "Move up"),
    ("MT", "Move to top"),
    ("MB", "Move to bottom"),
]
for syntax, desc in scroll_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(PageBreak())

# ==========================================
# SECTION 6: FARES
# ==========================================
story.append(Paragraph("6. Fare Display & Pricing", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Basic Fare Display Commands", heading2_style))

fare_basic = [
    ("FD", "Fare display for selected line in current availability"),
    ("FD/LINE", "Fare display for specific line number (e.g., FD/3)"),
    ("FQ/DEP-ARR", "Fare quote by city pair (e.g., FQ/LON-NYC, FQ/LHR-JFK)"),
    ("FQ/DEP-ARR/DATE", "Fare quote with date (e.g., FQ/LON-NYC/15DEC)"),
    ("FQ/DEP-ARR/A-AL", "Fare quote with airline (e.g., FQ/LON-NYC/A-BA)"),
    ("FQ/DEP-ARR/C-CLASS", "Fare quote with cabin: C-F (First), C-C (Business), C-Y (Economy), C-W (Premium Eco)"),
]
for syntax, desc in fare_basic:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("Advanced Fare Commands", heading2_style))

fare_adv = [
    ("FR/LINE", "Fare rules for fare display line"),
    ("FR/FARE BASIS", "Fare rules for specific fare basis (e.g., FR/YRTEE)"),
    ("FC/ITINERARY", "Fare calculation for itinerary (e.g., FC/LON-NYC-LON/15DEC-22DEC)"),
    ("FP", "Price PNR — auto price all passengers"),
    ("FP/P1", "Price specific passenger"),
    ("FP/P1/INF", "Price for infant"),
    ("FP/P1/CHD", "Price for child"),
    ("FP/P1/ADT", "Price for adult (default)"),
    ("FP/R,U", "Reprice with new fare"),
    ("FQ/.../C-USD", "Display fares in USD"),
    ("FC/.../C-EUR", "Calculate in EUR"),
]
for syntax, desc in fare_adv:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("Common Fare Basis Codes", heading3_style))
fare_table_data = [
    ['Code', 'Meaning', 'Code', 'Meaning'],
    ['Y', 'Full Fare Economy', 'F', 'Full Fare First Class'],
    ['B, M, H', 'Discounted Economy', 'A, P', 'Discounted First Class'],
    ['Q, K, L', 'Deep Discount Economy', 'C, D', 'Full Fare Business Class'],
    ['V, T', 'Lowest Economy', 'J, Z', 'Discounted Business Class'],
    ['W, E, G', 'Premium Economy', 'OW', 'One Way Fare Type'],
    ['RT', 'Round Trip', 'CT', 'Circle Trip'],
    ['NR', 'Non-Refundable', 'NCC', 'No Changes Permitted'],
    ['AP', 'Advance Purchase Req', 'MIN/MAX', 'Min/Max Stay Required'],
]
fare_table = Table(fare_table_data, colWidths=[0.6*inch, 2.2*inch, 0.6*inch, 2.2*inch])
fare_table.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), NAVY),
    ('TEXTCOLOR', (0,0), (-1,0), WHITE),
    ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
    ('FONTSIZE', (0,0), (-1,-1), 9),
    ('GRID', (0,0), (-1,-1), 0.5, colors.grey),
    ('ROWBACKGROUNDS', (0,1), (-1,-1), [WHITE, LIGHT_GRAY]),
    ('ALIGN', (0,0), (-1,-1), 'LEFT'),
]))
story.append(fare_table)

story.append(PageBreak())

# ==========================================
# SECTION 7: PNR CREATION
# ==========================================
story.append(Paragraph("7. PNR Creation & Management", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("The 5 Mandatory PNR Elements", heading2_style))
story.append(Paragraph(
    "Every PNR must contain these 5 elements before End Transaction (ET):",
    body_style
))

pnr_elements = [
    ("1. Phone Field (AP)", "AP/AGENCY PHONE", "AP/LON1234567"),
    ("", "AP/AGENCY PHONE/ADDITIONAL", "AP/LON1234567/FAX9876543"),
    ("2. Name Field (NM)", "NM/PASSENGER NAME", "NM/SMITH/JOHN MR"),
    ("", "Multiple passengers", "NM/1SMITH/JOHN MR 2SMITH/JANE MRS"),
    ("", "With child", "NM/1SMITH/JOHN MR/CHD"),
    ("", "With infant", "NM/1SMITH/JOHN MR/INF/SMITH/EMMA MISS/15JAN20"),
    ("3. Itinerary (SS)", "SS/LINE/CLASS", "SS/1/Y (Sell line 1, Economy)"),
    ("", "Multiple segments", "SS/1,3/Y (Sell lines 1 & 3)"),
    ("", "Business class", "SS/1/C (Sell line 1, Business)"),
    ("4. Ticketing Time Limit (TK)", "TK/TL-DATE/TIME", "TK/TL-15DEC/1700 (Ticket by Dec 15, 5PM)"),
    ("", "OK to ticket", "TK/OK"),
    ("", "No ticketing (waitlist)", "TK/NO"),
    ("5. Received From (RF)", "RF/CONTACT NAME", "RF/JOHN SMITH"),
    ("", "Company", "RF/ABC CORP TRAVEL DEPT"),
]
for name, syntax, example in pnr_elements:
    if name:
        story.append(Paragraph(f"<b>{name}:</b>", heading3_style))
    story.append(Paragraph(f"Syntax: <font face='Courier' color='#007BFF'>{syntax}</font>", body_style))
    story.append(Paragraph(f"Example: <font face='Courier' color='#007BFF'>{example}</font>", body_style))
    story.append(Spacer(1, 0.03*inch))

story.append(Paragraph("End Transaction Commands", heading2_style))
et_cmds = [
    ("ET", "End transaction — saves PNR"),
    ("ETR", "End transaction and retrieve"),
    ("ER", "End transaction and redisplay"),
    ("ET/SEG", "End transaction and send to queue"),
]
for syntax, desc in et_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(PageBreak())

story.append(Paragraph("PNR Retrieval & Display", heading2_style))

retrieve_cmds = [
    ("RT/RECORD LOCATOR", "Retrieve by record locator (e.g., RT/ABC123)"),
    ("RT/NAME", "Retrieve by name (e.g., RT/SMITH/JOHN)"),
    ("*R", "Retrieve last PNR worked on"),
    ("*R/ITIN", "Display itinerary only"),
    ("*R/FARE", "Display fare only"),
    ("*R/RMK", "Display remarks only"),
    ("*R/SSR", "Display special services only"),
    ("*R/TKT", "Display ticket info only"),
    ("*H", "PNR history"),
    ("*H/LINE", "Specific history line"),
]
for syntax, desc in retrieve_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("PNR Modification Commands", heading2_style))

modify_cmds = [
    ("NM/1NEW/OLD", "Change name element 1 (e.g., NM/1SMITH/JOHN MR/JONES/JOHN MR)"),
    ("NM/3NEW/PAX", "Add new passenger as element 3"),
    ("NM/X/1", "Delete name element 1"),
    ("XE/LINE", "Cancel segment (e.g., XE/2, XE/2,4)"),
    ("SS/LINE/CLASS", "Add new segment from availability"),
    ("AP/NEWPHONE", "Replace phone number"),
    ("RF/NEWCONTACT", "Replace received from"),
    ("TK/TL-NEWDATE/TIME", "Update ticketing time limit"),
    ("TK/OK / TK/NO", "Set ticketing OK or NO"),
]
for syntax, desc in modify_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(PageBreak())

story.append(Paragraph("Special Service Requests (SSR)", heading2_style))
story.append(Paragraph("Format: <font face='Courier' color='#007BFF'>SR/CODE-FREE TEXT/PAX</font>", body_style))

ssr_codes = [
    ("MEAL", "Meal requests: VGML (Vegan), DBML (Diabetic), KSML (Kosher), MOML (Muslim), etc."),
    ("SEAT", "Seat requests"),
    ("WCHR/WCHS/WCHC", "Wheelchair: Ramp / Steps / Cabin"),
    ("PETC", "Pet in cabin"),
    ("MAAS", "Meet and assist"),
    ("FQTV", "Frequent flyer number"),
    ("DOCS", "Passport/APIS data"),
]
for code, desc in ssr_codes:
    story.append(Paragraph(f"<b>SSR {code}:</b> {desc}", bullet_style))

story.append(Paragraph("SSR Examples:", heading3_style))
ssr_examples = [
    ("SR/MEAL-VGML/P1", "Vegan meal for passenger 1"),
    ("SR/SEAT-12A/P2", "Seat 12A for passenger 2"),
    ("SR/FQTV-BA-123456789/P1", "British Airways frequent flyer number"),
    ("SR/DOCS-P-P-123456789-GBR-15JAN80-M-15JAN30/P1", "Passport data: Type P, UK, DOB 15JAN80, Male, Exp 15JAN30"),
]
for syntax, desc in ssr_examples:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("Delete SSR: <font face='Courier' color='#007BFF'>XE/LINE</font> (SSR line number from *R)", body_style))

story.append(Paragraph("Remarks", heading3_style))
remarks = [
    ("RM/TEXT", "General remark (e.g., RM/CORPORATE FARE - NON REFUNDABLE)"),
    ("RC/TEXT", "Confidential remark — agent eyes only"),
]
for syntax, desc in remarks:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(PageBreak())

story.append(Paragraph("Frequent Flyer, APIS & Seat Maps", heading2_style))

ff_cmds = [
    ("SR/FQTV-AL-NUM/PAX", "Add frequent flyer (e.g., SR/FQTV-BA-123456789/P1)"),
    ("SR/DOCS-P-P-NUM-NAT-DOB-GEN-EXP/PAX", "APIS/Secure Flight data"),
    ("SM/SEG", "Seat map for segment (e.g., SM/1)"),
    ("SM/SEG/PAX", "Seat map for specific passenger (e.g., SM/1/P1)"),
    ("SS/SEAT/SEG/PAX", "Select seat (e.g., SS/12A/1/P1)"),
]
for syntax, desc in ff_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(PageBreak())

# ==========================================
# SECTION 8: TICKETING
# ==========================================
story.append(Paragraph("8. Ticketing & Issuance", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Ticketing Workflow", heading2_style))
story.append(Paragraph("Follow these 4 steps in order:", body_style))

steps = [
    ("Step 1: Price the PNR", "FP (auto price all) | FP/P1 (specific pax) | FP/P1/INF | FP/P1/CHD | FP/R,U (reprice)"),
    ("Step 2: Check Fare Rules", "FR/LINE (rules for priced fare)"),
    ("Step 3: Set Ticketing Time Limit", "TK/TL-DATE/TIME | TK/OK (immediate)"),
    ("Step 4: Issue Ticket", "TKT/ET (e-ticket) | TKT (paper ticket - legacy)"),
]
for title, cmds in steps:
    story.append(Paragraph(f"<b>{title}:</b> <font face='Courier' color='#007BFF'>{cmds}</font>", bullet_style))

story.append(Paragraph("Ticket Issuance Commands", heading2_style))

ticket_cmds = [
    ("TKT/ET", "Issue e-ticket for all passengers"),
    ("TKT/ET/P1", "Issue e-ticket for passenger 1"),
    ("TKT/ET/P1,P2", "Issue for multiple passengers"),
    ("TKT/ET/F-FARE", "Override fare amount"),
    ("TKT/ET/C-CURRENCY", "Override currency"),
    ("TKT/ET/T-TOURCODE", "Add tour code"),
    ("TKT/ET/FOP-CASH", "Form of payment: Cash"),
    ("TKT/ET/FOP-CC", "Form of payment: Credit Card"),
    ("TKT/ET/FOP-CHK", "Form of payment: Check"),
    ("TKT/ET/FOP-CC/CA-1234567890123456", "Credit card with number"),
    ("*T", "Display tickets in current PNR"),
    ("*T/TKTNUM", "Display specific ticket"),
    ("TWD/TKTNUM", "Ticket display with full details"),
]
for syntax, desc in ticket_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("Void, Refund, Exchange & Reissue", heading2_style))

void_refund = [
    ("TVT/TKTNUM", "Void ticket (same day only)"),
    ("TVT/TKTNUM/P1", "Void specific passenger"),
    ("TRF/TKTNUM", "Refund ticket"),
    ("TRF/TKTNUM/FULL", "Full refund"),
    ("TRF/TKTNUM/PART", "Partial refund"),
    ("TRD/TKTNUM", "Display refund details"),
    ("TXE/TKTNUM", "Exchange ticket"),
    ("TXE/TKTNUM/NEWITIN", "Exchange with new itinerary"),
    ("TKT/ET/EXCH", "Reissue with exchange"),
    ("TKT/ET/E-ENDORSEMENT", "Add endorsement (e.g., E-NONREF/NOCHG)"),
]
for syntax, desc in void_refund:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(PageBreak())

# ==========================================
# SECTION 9: QUEUES
# ==========================================
story.append(Paragraph("9. Queue Management", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Queue Commands", heading2_style))

queue_cmds = [
    ("QT", "Queue count — all queues"),
    ("QT/Q", "Queue count for specific queue (e.g., QT/0, QT/1)"),
    ("QN/Q", "Next PNR in queue (e.g., QN/0, QN/1)"),
    ("QN/Q/C", "Next PNR in queue with category (e.g., QN/1/C1)"),
    ("QE/Q", "Queue current PNR (e.g., QE/1)"),
    ("QE/Q/C", "Queue with category (e.g., QE/1/C2)"),
    ("QR", "Remove current PNR from queue"),
    ("QR/Q", "Remove from specific queue"),
    ("QL", "List PNRs on current queue"),
]
for syntax, desc in queue_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("Standard Queue Structure", heading3_style))
queue_table_data = [
    ['Queue', 'Purpose', 'Queue', 'Purpose'],
    ['0', 'General / Default', '5', 'Hotel / Car / Other'],
    ['1', 'Ticketing / Time Limits', '6', 'Accounting / Billing'],
    ['2', 'Schedule Changes', '7', 'Management / Supervisor'],
    ['3', 'Waitlist / Confirmations', '8', 'Messages / Communication'],
    ['4', 'Groups / Meetings', '9', 'System / Admin'],
]
queue_table = Table(queue_table_data, colWidths=[0.6*inch, 2.2*inch, 0.6*inch, 2.2*inch])
queue_table.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), NAVY),
    ('TEXTCOLOR', (0,0), (-1,0), WHITE),
    ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
    ('FONTSIZE', (0,0), (-1,-1), 9),
    ('GRID', (0,0), (-1,-1), 0.5, colors.grey),
    ('ROWBACKGROUNDS', (0,1), (-1,-1), [WHITE, LIGHT_GRAY]),
    ('ALIGN', (0,0), (-1,-1), 'LEFT'),
]))
story.append(queue_table)

story.append(Paragraph("Categories (within each queue):", heading3_style))
cat_items = [
    "Cat 0: General",
    "Cat 1: Urgent / Today",
    "Cat 2: This Week",
    "Cat 3: Future / Follow-up",
    "Cat 4-9: Custom per agency",
]
for c in cat_items:
    story.append(Paragraph(f"• {c}", bullet_style))

story.append(Paragraph("<b>Best Practice:</b> Check queues first thing every morning!", note_style))

story.append(PageBreak())

# ==========================================
# SECTION 10: HOTEL & CAR
# ==========================================
story.append(Paragraph("10. Hotel & Car Rental Commands", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Hotel Commands", heading2_style))

hotel_cmds = [
    ("HA/CITY/DATE/NIGHTS", "Hotel availability (e.g., HA/LON/15DEC/3)"),
    ("HA/CITY/DATE/NIGHTS/HOTEL", "Specific hotel (e.g., HA/LON/15DEC/3/HILTON)"),
    ("HD/LINE", "Hotel details from availability list"),
    ("HP/LINE", "Hotel property details"),
    ("HS/LINE/ROOMTYPE/RATE", "Hotel sell (e.g., HS/1/SGL/STD, HS/2/DBL/CORP)"),
    ("XH/LINE", "Cancel hotel segment"),
]
for syntax, desc in hotel_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("Car Rental Commands", heading2_style))

car_cmds = [
    ("CA/LOC/DT-TM/DT-TM", "Car availability (e.g., CA/LON/15DEC-1000/18DEC-1000)"),
    ("CA/LOC/DT-TM/DT-TM/VENDOR", "Specific vendor (e.g., CA/LHR/15DEC-1000/18DEC-1000/HERTZ)"),
    ("CD/LINE", "Car details from availability"),
    ("CP/LINE", "Car property details"),
    ("CS/LINE/CARTYPE/RATE", "Car sell (e.g., CS/1/ECAR/STD, CS/2/FCAR/CORP)"),
    ("XC/LINE", "Cancel car segment"),
]
for syntax, desc in car_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(PageBreak())

# ==========================================
# SECTION 11: ADVANCED
# ==========================================
story.append(Paragraph("11. Advanced Features & Shortcuts", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Function Keys (Classic Terminal)", heading2_style))

fn_keys = [
    ("F1", "Help"),
    ("F2", "Availability (AV)"),
    ("F3", "Schedule (TI)"),
    ("F4", "Fare Quote (FQ)"),
    ("F5", "Fare Display (FD)"),
    ("F6", "PNR Retrieve (RT)"),
    ("F7", "Sell (SS)"),
    ("F8", "Price (FP)"),
    ("F9", "Ticket (TKT)"),
    ("F10", "Queue (QN)"),
    ("F11", "End Transaction (ET)"),
    ("F12", "Ignore / Clear"),
]
fn_table_data = [['Key', 'Function', 'Key', 'Function']]
for i in range(0, len(fn_keys), 2):
    row = [fn_keys[i][0], fn_keys[i][1]]
    if i+1 < len(fn_keys):
        row.extend([fn_keys[i+1][0], fn_keys[i+1][1]])
    else:
        row.extend(['', ''])
    fn_table_data.append(row)

fn_table = Table(fn_table_data, colWidths=[0.5*inch, 2.3*inch, 0.5*inch, 2.3*inch])
fn_table.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), NAVY),
    ('TEXTCOLOR', (0,0), (-1,0), WHITE),
    ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
    ('FONTSIZE', (0,0), (-1,-1), 9),
    ('GRID', (0,0), (-1,-1), 0.5, colors.grey),
    ('ROWBACKGROUNDS', (0,1), (-1,-1), [WHITE, LIGHT_GRAY]),
    ('ALIGN', (0,0), (-1,-1), 'LEFT'),
]))
story.append(fn_table)

story.append(Paragraph("Control Keys:", heading3_style))
ctrl_keys = [
    ("Ctrl+R", "Redisplay PNR (*R)"),
    ("Ctrl+P", "Print screen"),
]
for key, desc in ctrl_keys:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{key}</font> — {desc}", bullet_style))

story.append(Paragraph("Advanced PNR Features", heading2_style))

adv_pnr = [
    ("SP/PAX", "Split passenger to new PNR (e.g., SP/P2)"),
    ("SP/SEG", "Split segment to new PNR (e.g., SP/2)"),
    ("NG/GROUPNAME/NUM", "New group PNR (e.g., NG/ABC CORP/10)"),
    ("NL/NAME1,NAME2...", "Name list (e.g., NL/SMITH/JOHN,JONES/MARY,BROWN/TOM)"),
    ("RI/SEG/TEXT", "Remark on itinerary segment (e.g., RI/1/CONFIRMED WITH CLIENT)"),
    ("SK/SEG", "Sell confirmed — waitlist to confirm"),
    ("SC/SEG", "Sell confirmed from waitlist"),
]
for syntax, desc in adv_pnr:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(Paragraph("Miscellaneous Useful Commands", heading2_style))

misc_cmds = [
    ("TZ/CITY", "Time zone (e.g., TZ/LON → GMT+0, TZ/NYC → GMT-5)"),
    ("MC/ARR-DEP/APT", "Minimum connect time (e.g., MC/LHR/JFK/LHR)"),
    ("BA/FLIGHT/DATE", "Baggage allowance (e.g., BA/BA178/15DEC)"),
    ("VI/NAT/DEST", "Visa/entry requirements (e.g., VI/IND/USA)"),
    ("HE/DEST", "Health requirements"),
    ("WE/CITY", "Weather forecast"),
    ("CA/EXPR", "Calculator (e.g., CA/100*1.2 → 120)"),
]
for syntax, desc in misc_cmds:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{syntax}</font> — {desc}", bullet_style))

story.append(PageBreak())

# ==========================================
# SECTION 12: PRACTICE DEMOS
# ==========================================
story.append(Paragraph("12. Practice Exercises & Demo Scenarios", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Demo 1: Complete Round-Trip Booking", heading2_style))
story.append(Paragraph("<b>Scenario:</b> Book LHR → JFK round trip for John Smith. Depart: Dec 15 | Return: Dec 22. Cabin: Business Class | Airline: British Airways", body_style))

demo1_steps = [
    "1. AV/LHR-JFK/15DEC/A-BA/C-C",
    "2. SS/1/C  (Select business class)",
    "3. AV/JFK-LHR/22DEC/A-BA/C-C",
    "4. SS/1/C  (Select return)",
    "5. NM/SMITH/JOHN MR",
    "6. AP/LON1234567",
    "7. TK/TL-10DEC/1700",
    "8. RF/JOHN SMITH",
    "9. ET  (End transaction)",
    "10. FP  (Price PNR)",
    "11. TKT/ET  (Issue e-ticket)",
]
for step in demo1_steps:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{step}</font>", bullet_style))

story.append(Paragraph("Demo 2: Multi-City Itinerary", heading2_style))
story.append(Paragraph("<b>Scenario:</b> LHR → DXB → SIN → LHR (Emirates, Business Class)", body_style))

demo2_steps = [
    "1. AV/LHR-DXB/10JAN/A-EK/C-C",
    "2. SS/1/C",
    "3. AV/DXB-SIN/15JAN/A-EK/C-C",
    "4. SS/1/C",
    "5. AV/SIN-LHR/20JAN/A-EK/C-C",
    "6. SS/1/C",
    "7. Add name, phone, TK, RF, ET",
]
for step in demo2_steps:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{step}</font>", bullet_style))

story.append(Paragraph("Demo 3: Family Booking (2 Adults + 1 Child + 1 Infant)", heading2_style))

demo3_steps = [
    "NM/1SMITH/JOHN MR",
    "2SMITH/JANE MRS",
    "3SMITH/TOM MST/CHD",
    "4SMITH/EMMA MISS/INF/15JAN20",
    "FP/P1/ADT",
    "FP/P2/ADT",
    "FP/P3/CHD",
    "FP/P4/INF",
]
for step in demo3_steps:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{step}</font>", bullet_style))

story.append(PageBreak())

story.append(Paragraph("Demo 4: Hotel + Car + Flight Package", heading2_style))
story.append(Paragraph("<b>Complete Package Booking:</b>", body_style))

demo4_sections = [
    ("FLIGHT:", [
        "AV/LON-NYC/15DEC/A-BA/C-Y",
        "SS/1/Y",
    ]),
    ("HOTEL:", [
        "HA/NYC/15DEC/5",
        "HD/1  (Check details)",
        "HS/1/DBL/STD  (Double room)",
    ]),
    ("CAR:", [
        "CA/JFK/15DEC-1000/20DEC-1000",
        "CS/1/FCAR/STD  (Full-size car)",
    ]),
    ("PNR COMPLETION:", [
        "NM/PASSENGER NAMES",
        "AP/PHONE",
        "TK/TL-DATE/TIME",
        "RF/CONTACT",
        "ET  (Save all)",
        "FP  (Price all)",
        "TKT/ET  (Ticket flight only)",
    ]),
]

for section, steps in demo4_sections:
    story.append(Paragraph(f"<b>{section}</b>", heading3_style))
    for step in steps:
        story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{step}</font>", bullet_style))

story.append(Paragraph("Demo 5: Schedule Change & Rebooking", heading2_style))

demo5_steps = [
    "1. Check queue 2 for schedule changes: QN/2",
    "2. Review changed segment: *R",
    "3. Check new schedule: TI/DEP-ARR/DATE",
    "4. If acceptable — confirm: SK/SEG",
    "5. If NOT acceptable — rebook:",
    "   XE/SEG  (Cancel changed segment)",
    "   AV/DEP-ARR/DATE  (New availability)",
    "   SS/LINE/CLASS  (Sell new)",
    "6. Reprice & reissue:",
    "   FP  (Reprice)",
    "   TKT/ET/EXCH  (Reissue ticket)",
    "7. Notify client & queue for follow-up: QE/1/C1",
]
for step in demo5_steps:
    story.append(Paragraph(f"<font face='Courier' color='#007BFF'>{step}</font>", bullet_style))

story.append(PageBreak())

# ==========================================
# SECTION 13: QUICK REFERENCE
# ==========================================
story.append(Paragraph("13. Quick Reference Card", heading1_style))
story.append(Spacer(1, 0.1*inch))
story.append(Paragraph("Essential Commands at a Glance — Print this page for your desk!", note_style))

quick_ref = [
    ("SIGN IN/OUT", "SI/ID/PASS | SO"),
    ("AVAILABILITY", "AV/DEP-ARR/DATE | AV/DEP-ARR/DATE/A-AL/C-C"),
    ("SELL", "SS/LINE/CLASS"),
    ("PNR CREATE", "NM/NAME | AP/PHONE | TK/TL | RF/NAME | ET"),
    ("PNR RETRIEVE", "RT/RECLOC | RT/NAME | *R"),
    ("PRICING", "FP | FP/P1 | FQ/DEP-ARR"),
    ("TICKETING", "TKT/ET | TKT/ET/P1"),
    ("QUEUE", "QT | QN/Q | QE/Q | QR"),
    ("CODES", "DN/CODE | EN/NAME"),
    ("MODIFY PNR", "XE/LINE (Cancel) | SS/... (Add) | NM/1NEW/OLD | AP/NEW | RF/NEW | TK/TL-NEWDATE"),
    ("SSR", "SR/CODE-TEXT/PAX | XE/LINE (Delete)"),
    ("SEAT MAP", "SM/SEG | SS/SEAT/SEG/PAX"),
    ("HOTEL", "HA/CITY/DATE/NTS | HS/LINE/TYP/RAT"),
    ("CAR", "CA/LOC/DT-TM/DT-TM | CS/LINE/TYP/RAT"),
    ("VOID/REFUND", "TVT/TKT | TRF/TKT"),
    ("HELP", "HELP TOPIC | *V | *T | *C"),
]

qr_table_data = [['Category', 'Commands']]
for cat, cmds in quick_ref:
    qr_table_data.append([cat, cmds])

qr_table = Table(qr_table_data, colWidths=[1.5*inch, 5.0*inch])
qr_table.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), NAVY),
    ('TEXTCOLOR', (0,0), (-1,0), WHITE),
    ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
    ('FONTSIZE', (0,0), (-1,-1), 8),
    ('GRID', (0,0), (-1,-1), 0.5, colors.grey),
    ('ROWBACKGROUNDS', (0,1), (-1,-1), [WHITE, LIGHT_GRAY]),
    ('ALIGN', (0,0), (-1,-1), 'LEFT'),
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('FONTNAME', (1,1), (-1,-1), 'Courier'),
]))
story.append(qr_table)

story.append(PageBreak())

# ==========================================
# SECTION 14: NEXT STEPS
# ==========================================
story.append(Paragraph("14. Next Steps & Resources", heading1_style))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Practice Recommendations", heading2_style))

story.append(Paragraph("<b>Daily Practice (30 minutes):</b>", heading3_style))
daily = [
    "Sign in/out routine",
    "5 availability searches with different options",
    "3 PNR creates with different scenarios (round-trip, multi-city, family)",
    "Practice queue management",
]
for d in daily:
    story.append(Paragraph(f"• {d}", bullet_style))

story.append(Paragraph("<b>Weekly Challenges:</b>", heading3_style))
weekly = [
    "Multi-city itinerary (3+ segments)",
    "Family booking with infant/child",
    "Hotel + Car + Flight package",
    "Schedule change handling",
    "Exchange/Reissue practice",
]
for w in weekly:
    story.append(Paragraph(f"• {w}", bullet_style))

story.append(Paragraph("<b>Mastery Goals:</b>", heading3_style))
mastery = [
    "Week 1-2: Basic PNR creation fluently",
    "Week 3-4: Fare pricing & ticketing",
    "Week 5-6: Complex itineraries & changes",
    "Week 7-8: Hotel/Car + advanced features",
]
for m in mastery:
    story.append(Paragraph(f"• {m}", bullet_style))

story.append(Paragraph("Official Resources", heading2_style))
resources = [
    "Travelport Galileo Help System (HELP command in terminal)",
    "Travelport Academy (online training courses)",
    "Galileo Reference Guides (PDF documentation)",
    "Smartpoint User Guides",
]
for r in resources:
    story.append(Paragraph(f"• {r}", bullet_style))

story.append(Paragraph("Quick Reference:", heading3_style))
quick_ref_items = [
    "Save this PDF for offline access",
    "Print the Quick Reference Card (Section 13) for your desk",
    "Create your personal cheat sheet with frequently used commands",
]
for q in quick_ref_items:
    story.append(Paragraph(f"• {q}", bullet_style))

story.append(Paragraph("Community & Support:", heading3_style))
community = [
    "Your agency trainer / supervisor",
    "Experienced colleagues & mentors",
    "Travelport community forums",
    "LinkedIn Galileo user groups",
]
for c in community:
    story.append(Paragraph(f"• {c}", bullet_style))

story.append(Spacer(1, 0.5*inch))
story.append(Paragraph("Happy Learning & Successful Bookings!", ParagraphStyle(
    'Final', parent=styles['Normal'], fontSize=16, leading=22, textColor=ORANGE, alignment=TA_CENTER, fontName='Helvetica-Bold'
)))
story.append(Paragraph("Galileo GDS Complete Reference Guide | Travel Agency Training Program", ParagraphStyle(
    'Footer', parent=styles['Normal'], fontSize=10, leading=14, textColor=colors.grey, alignment=TA_CENTER
)))

# Build PDF
doc.build(story)
print("PDF created successfully!")