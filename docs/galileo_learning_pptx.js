const PptxGenJS = require('pptxgenjs');
const pres = new PptxGenJS();

// Define theme colors
const THEME = {
    name: "Galileo GDS Learning",
    headFontFace: "Calibri",
    bodyFontFace: "Calibri",
    colors: {
        dk1: "1B2A4A",      // Dark navy
        lt1: "FFFFFF",      // White
        dk2: "2C3E6B",      // Medium navy
        lt2: "F0F4F8",      // Light gray
        accent1: "E86C00",  // Orange
        accent2: "007BFF",  // Blue
        accent3: "28A745",  // Green
        accent4: "DC3545",  // Red
        accent5: "6F42C1",  // Purple
        accent6: "FD7E14",  // Orange-red
        hlink: "007BFF",
        folHlink: "6F42C1"
    }
};

pres.layout = 'LAYOUT_16x9';
pres.theme = THEME;
pres.company = "Galileo GDS Training";
pres.subject = "Complete Galileo GDS Commands & Codes Reference";
pres.author = "Travel Agency Training";

// Define slide layouts
const titleLayout = pres.defineSlideMaster({
    title: "TITLE_SLIDE",
    background: { color: "1B2A4A" },
    objects: [
        { placeholder: { name: "title", options: { x: 1, y: 1.5, w: 11.3, h: 1.5, color: "FFFFFF", fontFace: "Calibri", fontSize: 44, bold: true, align: "center" } } },
        { placeholder: { name: "subtitle", options: { x: 1, y: 3.2, w: 11.3, h: 1, color: "FD7E14", fontFace: "Calibri", fontSize: 24, align: "center" } } },
        { placeholder: { name: "footer", options: { x: 1, y: 4.8, w: 11.3, h: 0.5, color: "CADCFC", fontFace: "Calibri", fontSize: 14, align: "center" } } }
    ]
});

const sectionLayout = pres.defineSlideMaster({
    title: "SECTION_DIVIDER",
    background: { color: "1B2A4A" },
    objects: [
        { placeholder: { name: "title", options: { x: 1, y: 2, w: 11.3, h: 1.2, color: "FFFFFF", fontFace: "Calibri", fontSize: 36, bold: true, align: "center" } } },
        { placeholder: { name: "subtitle", options: { x: 1, y: 3.3, w: 11.3, h: 0.8, color: "FD7E14", fontFace: "Calibri", fontSize: 18, align: "center" } } }
    ]
});

const contentLayout = pres.defineSlideMaster({
    title: "CONTENT_SLIDE",
    background: { color: "FFFFFF" },
    objects: [
        { placeholder: { name: "title", options: { x: 0.5, y: 0.3, w: 12.3, h: 0.8, color: "1B2A4A", fontFace: "Calibri", fontSize: 36, bold: true, align: "left" } } },
        { placeholder: { name: "body", options: { x: 0.5, y: 1.3, w: 12.3, h: 4, color: "2C3E6B", fontFace: "Calibri", fontSize: 16, align: "left" } } },
        { placeholder: { name: "footer", options: { x: 0.5, y: 5.2, w: 12.3, h: 0.3, color: "CADCFC", fontFace: "Calibri", fontSize: 10, align: "center" } } }
    ]
});

const codeLayout = pres.defineSlideMaster({
    title: "CODE_DEMO",
    background: { color: "F8F9FA" },
    objects: [
        { placeholder: { name: "title", options: { x: 0.5, y: 0.3, w: 12.3, h: 0.8, color: "1B2A4A", fontFace: "Calibri", fontSize: 36, bold: true, align: "left" } } },
        { placeholder: { name: "body", options: { x: 0.5, y: 1.3, w: 12.3, h: 4, color: "2C3E6B", fontFace: "Consolas", fontSize: 13, align: "left" } } },
        { placeholder: { name: "footer", options: { x: 0.5, y: 5.2, w: 12.3, h: 0.3, color: "CADCFC", fontFace: "Calibri", fontSize: 10, align: "center" } } }
    ]
});

const twoColLayout = pres.defineSlideMaster({
    title: "TWO_COLUMN",
    background: { color: "FFFFFF" },
    objects: [
        { placeholder: { name: "title", options: { x: 0.5, y: 0.3, w: 12.3, h: 0.8, color: "1B2A4A", fontFace: "Calibri", fontSize: 36, bold: true, align: "left" } } },
        { placeholder: { name: "left", options: { x: 0.5, y: 1.3, w: 5.8, h: 4, color: "2C3E6B", fontFace: "Calibri", fontSize: 15, align: "left" } } },
        { placeholder: { name: "right", options: { x: 6.5, y: 1.3, w: 5.8, h: 4, color: "2C3E6B", fontFace: "Calibri", fontSize: 15, align: "left" } } },
        { placeholder: { name: "footer", options: { x: 0.5, y: 5.2, w: 12.3, h: 0.3, color: "CADCFC", fontFace: "Calibri", fontSize: 10, align: "center" } } }
    ]
});

// ==========================================
// SLIDE 1: TITLE SLIDE
// ==========================================
let slide = pres.addSlide({ masterName: "TITLE_SLIDE", sectionTitle: "Introduction" });
slide.addText("Galileo GDS", { placeholder: "title" });
slide.addText("Complete Commands & Codes Reference", { placeholder: "subtitle" });
slide.addText("From Beginner to Expert | Travel Agency Training Program", { placeholder: "footer" });

// ==========================================
// SLIDE 2: AGENDA
// ==========================================
slide = pres.addSlide({ masterName: "CONTENT_SLIDE", sectionTitle: "Introduction" });
slide.addText("Course Agenda", { placeholder: "title" });
slide.addText([
    { text: "1. Introduction to Galileo GDS", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "2. Sign-In / Sign-Out & Security", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "3. Basic Navigation & Display Commands", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "4. Airline & Airport Codes", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "5. Availability & Schedule Display", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "6. Fare Display & Pricing", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "7. PNR Creation & Management", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "8. Ticketing & Issuance", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "9. Queue Management", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "10. Hotel & Car Rental Commands", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "11. Advanced Features & Shortcuts", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "12. Practice Exercises & Demo Scenarios", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: INTRODUCTION
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Introduction" });
slide.addText("Introduction to Galileo GDS", { placeholder: "title" });
slide.addText("Global Distribution System for Travel Professionals", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CONTENT_SLIDE", sectionTitle: "Introduction" });
slide.addText("What is Galileo?", { placeholder: "title" });
slide.addText([
    { text: "Galileo is a Global Distribution System (GDS) owned by Travelport", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "Used by travel agents worldwide to access real-time inventory:", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "  • Airline schedules, availability & fares", options: { bullet: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "  • Hotel availability & rates", options: { bullet: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "  • Car rental availability & pricing", options: { bullet: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "  • Cruise, rail, and tour packages", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "Key Competitors: Amadeus, Sabre, Worldspan", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "Galileo uses a command-line interface (Cryptic format)", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } },
    { text: "Also available: Galileo Viewpoint (GUI) and Smartpoint (Web)", options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CONTENT_SLIDE", sectionTitle: "Introduction" });
slide.addText("Galileo System Architecture", { placeholder: "title" });
slide.addText([
    { text: "Host System: Mainframe processors handling transactions", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "Communication: TCP/IP, X.25, or dedicated lines", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "Terminal Types:", options: { bullet: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "  • Smartpoint / Viewpoint (Graphical)", options: { bullet: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "  • Classic Terminal (Cryptic/Command-line)", options: { bullet: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "  • Web Services / API (XML/JSON)", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "Data Centers: Multiple redundant locations worldwide", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } },
    { text: "Response Time: Sub-second for most queries", options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: SIGN-IN / SIGN-OUT
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Sign-In/Sign-Out" });
slide.addText("Sign-In / Sign-Out & Security", { placeholder: "title" });
slide.addText("Authentication & Agent Management", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Sign-In/Sign-Out" });
slide.addText("Sign-In Commands", { placeholder: "title" });
slide.addText([
    { text: "BASIC SIGN-IN:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SI/AGENTID/PASSWORD", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SI/JOHN123/PASS456", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "SIGN-IN WITH PSEUDO CITY CODE (PCC):", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SI/AGENTID/PASSWORD/PCC", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SI/JOHN123/PASS456/ABC123", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "SIGN-IN WITH DUTY CODE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SI/AGENTID/PASSWORD/DUTY", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SI/JOHN123/PASS456/SUP", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "SIGN-OUT:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SO", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "SO/AGENTID  (Sign out specific agent)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Sign-In/Sign-Out" });
slide.addText("Security & Agent Management Commands", { placeholder: "title" });
slide.addText([
    { text: "CHANGE PASSWORD:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SI/AGENTID/OLDPASS/NEWPASS", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SI/JOHN123/PASS456/NEWPASS789", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "DISPLAY AGENT INFO:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "*A  (Current agent info)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*A/AGENTID  (Specific agent info)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "DISPLAY SIGNED-IN AGENTS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "*S  (All signed-in agents)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*S/PCC  (Agents in specific PCC)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "LOCK/UNLOCK TERMINAL:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "LT  (Lock terminal - requires password to unlock)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "UT  (Unlock terminal)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: BASIC NAVIGATION
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Basic Navigation" });
slide.addText("Basic Navigation & Display Commands", { placeholder: "title" });
slide.addText("Essential Commands for Daily Operations", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Basic Navigation" });
slide.addText("Help & Information Commands", { placeholder: "title" });
slide.addText([
    { text: "HELP SYSTEM:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "HELP  (Main help menu)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "HELP TOPIC  (Help on specific topic)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "HELP AVAILABILITY  (Availability help)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "HELP PNR  (PNR help)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "HELP FARE  (Fare help)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "SYSTEM INFORMATION:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "*V  (System version)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*T  (Current time/date)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*C  (Currency rates)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*C/USD/EUR  (Specific currency conversion)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "*G  (GMT offset)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "CLEAR SCREEN:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "CL  (Clear screen)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Basic Navigation" });
slide.addText("Code & Reference Tables", { placeholder: "title" });
slide.addText([
    { text: "AIRLINE CODES:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "DN/AIRLINE CODE  (Decode airline code)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: DN/BA  → British Airways", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "EN/AIRLINE NAME  (Encode airline name)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: EM/AMERICAN  → AA", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "AIRPORT/CITY CODES:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "DN/CITY CODE  (Decode city/airport code)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: DN/LON  → London (all airports)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "DN/LHR  → London Heathrow", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "EN/CITY NAME  (Encode city name)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: EM/NEW YORK  → NYC", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: EM/LONDON  → LON", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "AIRCRAFT & EQUIPMENT:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "DN/EQUIP CODE  (Decode equipment)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: DN/77W  → Boeing 777-300ER", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: AVAILABILITY
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Availability" });
slide.addText("Availability & Schedule Display", { placeholder: "title" });
slide.addText("Finding Flights - The Core of GDS Operations", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Availability" });
slide.addText("Basic Availability Commands", { placeholder: "title" });
slide.addText([
    { text: "STANDARD AVAILABILITY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/DEP-ARR/DATE", options: { fontFace: "Consolas", fontSize: 18, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: AV/LON-NYC/15DEC", options: { fontFace: "Consolas", fontSize: 16, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: AV/LHR-JFK/15DEC", options: { fontFace: "Consolas", fontSize: 16, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "WITH AIRLINE PREFERENCE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/LON-NYC/15DEC/A-BA", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: AV/LHR-JFK/15DEC/A-BA,VS", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "WITH TIME PREFERENCE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/LON-NYC/15DEC/T-1000", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: AV/LHR-JFK/15DEC/T-1400-1800", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "WITH CABIN CLASS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/LON-NYC/15DEC/C-F  (First)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "AV/LON-NYC/15DEC/C-C  (Business)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "AV/LON-NYC/15DEC/C-Y  (Economy)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "AV/LON-NYC/15DEC/C-W  (Premium Economy)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Availability" });
slide.addText("Advanced Availability Options", { placeholder: "title" });
slide.addText([
    { text: "COMBINED OPTIONS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/LON-NYC/15DEC/A-BA,VS/T-1000-1400/C-C", options: { fontFace: "Consolas", fontSize: 15, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "DIRECT FLIGHTS ONLY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/LON-NYC/15DEC/D", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "SPECIFIC FLIGHT NUMBER:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/LON-NYC/15DEC/F-BA178", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "EXCLUDE AIRLINES:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/LON-NYC/15DEC/X-BA,VS", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "CONNECTION POINTS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/LON-NYC/15DEC/V-LHR  (Via London Heathrow)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "MAXIMUM CONNECTIONS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/LON-NYC/15DEC/M-1  (Max 1 connection)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "RETURN AVAILABILITY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AV/LON-NYC/15DEC/RET-22DEC", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: AV/LHR-JFK/15DEC/RET-22DEC/A-BA/C-C", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Availability" });
slide.addText("Schedule Display (Timetable)", { placeholder: "title" });
slide.addText([
    { text: "FLIGHT SCHEDULES:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TI/DEP-ARR/DATE  (Timetable)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: TI/LON-NYC/15DEC", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: TI/LHR-JFK/15DEC/A-BA", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "FLIGHT DETAILS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FD/FLIGHT/DATE  (Flight details)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: FD/BA178/15DEC", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Shows: Equipment, times, days of operation, meals", options: { fontFace: "Consolas", fontSize: 13, breakLine: true, paraSpaceAfter: 10 } },
    { text: "MINIMUM CONNECT TIME:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "MC/ARR-DEP/AIRPORT  (Minimum connect time)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: MC/LHR/JFK/LHR", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "AVAILABILITY SCROLLING:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "MD  (Move down)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "MU  (Move up)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "MT  (Move top)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "MB  (Move bottom)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: FARES
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Fares" });
slide.addText("Fare Display & Pricing", { placeholder: "title" });
slide.addText("Understanding Fare Calculations & Rules", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Fares" });
slide.addText("Basic Fare Display Commands", { placeholder: "title" });
slide.addText([
    { text: "FARE DISPLAY FROM AVAILABILITY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FD  (Fare display for selected line in availability)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FD/LINE  (Specific line number)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: FD/3  (Fare for line 3)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "FARE DISPLAY BY CITY PAIR:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FQ/DEP-ARR  (Fare quote)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: FQ/LON-NYC", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: FQ/LHR-JFK", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "FARE DISPLAY WITH DATE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FQ/LON-NYC/15DEC", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FARE DISPLAY WITH AIRLINE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FQ/LON-NYC/A-BA", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FARE DISPLAY WITH CABIN:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FQ/LON-NYC/C-F  (First class fares)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FQ/LON-NYC/C-C  (Business class fares)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FQ/LON-NYC/C-Y  (Economy fares)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Fares" });
slide.addText("Advanced Fare Commands", { placeholder: "title" });
slide.addText([
    { text: "FARE RULES DISPLAY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FR/LINE  (Fare rules for fare display line)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FR/FARE BASIS  (Rules for specific fare basis)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: FR/YRTEE  (Rules for YRTEE fare)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "FARE CALCULATION:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FC/ITINERARY  (Fare calculation)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: FC/LON-NYC-LON/15DEC-22DEC", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "PRICING PNR (INFANT/CHILD):", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FP/P1/INF  (Price PNR for infant)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP/P1/CHD  (Price PNR for child)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP/P1/ADT  (Price PNR for adult - default)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "CURRENCY CONVERSION:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FQ/.../C-USD  (Display in USD)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FC/.../C-EUR  (Calculate in EUR)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Fares" });
slide.addText("Fare Types & Codes Reference", { placeholder: "title" });
slide.addText([
    { text: "COMMON FARE BASIS CODES:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "Y  = Full Fare Economy", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "B/M/H/Q/K/L/V/T  = Discounted Economy (various)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "C/D/J/Z  = Business Class", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F/A/P  = First Class", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "W/E/G  = Premium Economy", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "FARE TYPE INDICATORS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "OW  = One Way", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "RT  = Round Trip", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "CT  = Circle Trip", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "OPEN JAW  = Open Jaw", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "RESTRICTION CODES:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "NR  = Non-refundable", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "NCC  = No changes permitted", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "AP  = Advance purchase required", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "MIN/MAX  = Minimum/Maximum stay", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "BLACKOUT  = Blackout dates apply", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: PNR
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "PNR Management" });
slide.addText("PNR Creation & Management", { placeholder: "title" });
slide.addText("Passenger Name Record - The Heart of Every Booking", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "PNR Management" });
slide.addText("Creating a New PNR - The 5 Mandatory Elements", { placeholder: "title" });
slide.addText([
    { text: "1. PHONE FIELD:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AP/AGENCY PHONE", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: AP/LON1234567", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "AP/AGENCY PHONE/ADDITIONAL", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: AP/LON1234567/FAX9876543", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "2. NAME FIELD:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "NM/PASSENGER NAME", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: NM/SMITH/JOHN MR", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: NM/1SMITH/JOHN MR 2SMITH/JANE MRS", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "With Title: NM/1SMITH/JOHN MR/CHD  (Child)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "With Infant: NM/1SMITH/JOHN MR/INF/SMITH/EMMA MISS/15JAN20", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "3. ITINERARY (SELL FROM AVAILABILITY):", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SS/LINE/CLASS  (Sell segment)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SS/1/Y  (Sell line 1, Economy)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SS/1,3/Y  (Sell lines 1 & 3)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SS/1/C  (Sell line 1, Business)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "PNR Management" });
slide.addText("Creating a PNR (cont.) - Elements 4 & 5", { placeholder: "title" });
slide.addText([
    { text: "4. TICKETING TIME LIMIT:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TK/TL-DATE/TIME  (Ticketing time limit)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: TK/TL-15DEC/1700  (Ticket by Dec 15, 5PM)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "TK/OK  (OK to ticket - immediate)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TK/NO  (No ticketing - waitlist)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "5. RECEIVED FROM:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "RF/CONTACT NAME", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: RF/JOHN SMITH", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: RF/ABC CORP TRAVEL DEPT", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "RF/AGENT/COMPANY", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "END TRANSACTION:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "ET  (End transaction - saves PNR)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "ETR  (End transaction & retrieve)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "ER  (End transaction & redisplay)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "ET/SEG  (End & send to queue)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "PNR Management" });
slide.addText("PNR Retrieval & Display", { placeholder: "title" });
slide.addText([
    { text: "RETRIEVE PNR:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "RT/RECORD LOCATOR  (Retrieve by record locator)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: RT/ABC123", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "RT/NAME  (Retrieve by name)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: RT/SMITH/JOHN", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "*R  (Retrieve last PNR worked on)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "DISPLAY OPTIONS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "*R  (Full PNR display)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*R/ITIN  (Itinerary only)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*R/FARE  (Fare only)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*R/RMK  (Remarks only)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*R/SSR  (Special services only)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*R/TKT  (Ticket info only)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "PNR HISTORY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "*H  (PNR history)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*H/LINE  (Specific history line)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "PNR Management" });
slide.addText("PNR Modification Commands", { placeholder: "title" });
slide.addText([
    { text: "MODIFY NAME:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "NM/1NEWNAME/OLDNAME  (Change name element 1)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: NM/1SMITH/JOHN MR/JONES/JOHN MR", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "ADD/DELETE NAME:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "NM/3NEW/PASSENGER  (Add as element 3)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "NM/X/1  (Delete name element 1)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "MODIFY ITINERARY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "XE/LINE  (Cancel segment)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: XE/2  (Cancel segment 2)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "XE/2,4  (Cancel segments 2 & 4)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "SS/LINE/CLASS  (Add new segment)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "PHONE/RECEIVED FROM:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "AP/NEWPHONE  (Replace phone)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "RF/NEWCONTACT  (Replace received from)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TICKETING TIME LIMIT:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TK/TL-NEWDATE/TIME  (Update time limit)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TK/OK  / TK/NO", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "PNR Management" });
slide.addText("Special Service Requests (SSR) & Remarks", { placeholder: "title" });
slide.addText([
    { text: "SPECIAL SERVICE REQUESTS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SR/CODE-FREE TEXT/PAX  (Add SSR)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Common SSR Codes:", options: { fontFace: "Consolas", fontSize: 14, breakLine: true, paraSpaceAfter: 4 } },
    { text: "  SSR MEAL  - Meal requests (VGML, DBML, KSML, etc.)", options: { fontFace: "Consolas", fontSize: 14, breakLine: true, paraSpaceAfter: 4 } },
    { text: "  SSR SEAT  - Seat requests", options: { fontFace: "Consolas", fontSize: 14, breakLine: true, paraSpaceAfter: 4 } },
    { text: "  SSR WCHR/WCHS/WCHC  - Wheelchair assistance", options: { fontFace: "Consolas", fontSize: 14, breakLine: true, paraSpaceAfter: 4 } },
    { text: "  SSR PETC  - Pet in cabin", options: { fontFace: "Consolas", fontSize: 14, breakLine: true, paraSpaceAfter: 4 } },
    { text: "  SSR MAAS  - Meet and assist", options: { fontFace: "Consolas", fontSize: 14, breakLine: true, paraSpaceAfter: 4 } },
    { text: "  SSR FQTV  - Frequent flyer number", options: { fontFace: "Consolas", fontSize: 14, breakLine: true, paraSpaceAfter: 4 } },
    { text: "  SSR DOCS  - Passport/APIS data", options: { fontFace: "Consolas", fontSize: 14, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SR/MEAL-VGML/P1  (Vegan meal for pax 1)", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SR/SEAT-12A/P2  (Seat 12A for pax 2)", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SR/FQTV-BA-123456789/P1  (FF number)", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "DELETE SSR: XE/LINE  (SSR line number from *R)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "REMARKS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "RM/TEXT  (General remark)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "RC/TEXT  (Confidential remark - agent only)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: RM/CORPORATE FARE - NON REFUNDABLE", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "PNR Management" });
slide.addText("Frequent Flyer, APIS & Seat Maps", { placeholder: "title" });
slide.addText([
    { text: "FREQUENT FLYER:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SR/FQTV-AIRLINE-NUMBER/PAX", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SR/FQTV-BA-123456789/P1", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SR/FQTV-VS-VIRGIN123/P2", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "APIS / SECURE FLIGHT DATA:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SR/DOCS-PASSPORT-DOCTYPE-NUM-NATIONALITY-DOB-GENDER-EXP/PAX", options: { fontFace: "Consolas", fontSize: 13, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SR/DOCS-P-P-123456789-GBR-15JAN80-M-15JAN30/P1", options: { fontFace: "Consolas", fontSize: 12, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "SEAT MAPS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SM/SEG  (Seat map for segment)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SM/1  (Seat map for segment 1)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "SM/1/P1  (Seat map for pax 1, segment 1)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "SEAT SELECTION:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SS/SEAT/SEG/PAX  (Select seat)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SS/12A/1/P1  (Seat 12A, seg 1, pax 1)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: TICKETING
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Ticketing" });
slide.addText("Ticketing & Issuance", { placeholder: "title" });
slide.addText("Converting PNRs to Revenue Documents", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Ticketing" });
slide.addText("Ticketing Workflow", { placeholder: "title" });
slide.addText([
    { text: "STEP 1: PRICE THE PNR", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FP  (Price PNR - auto price all passengers)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP/P1  (Price specific passenger)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP/P1/INF  / FP/P1/CHD", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP/R,U  (Reprice with new fare)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "STEP 2: CHECK FARE RULES", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FR/LINE  (Fare rules for priced fare)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "STEP 3: TICKETING TIME LIMIT", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TK/TL-DATE/TIME  (Set ticketing deadline)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TK/OK  (OK to ticket)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "STEP 4: ISSUE TICKET", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TTP  (Ticket time limit print)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TTM  (Ticket time limit machine)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TKT/ET  (Electronic ticket)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TKT  (Paper ticket - legacy)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Ticketing" });
slide.addText("Ticket Issuance Commands", { placeholder: "title" });
slide.addText([
    { text: "ELECTRONIC TICKET:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TKT/ET  (Issue e-ticket for all)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TKT/ET/P1  (Issue e-ticket for passenger 1)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TKT/ET/P1,P2  (Multiple passengers)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "TICKET OPTIONS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TKT/ET/F-FARE  (Override fare)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TKT/ET/C-CURRENCY  (Override currency)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TKT/ET/T-TOURCODE  (Tour code)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TKT/ET/FOP-CASH  / FOP-CC  / FOP-CHK", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: TKT/ET/FOP-CC/CA-1234567890123456", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "TICKET DISPLAY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "*T  (Display tickets in PNR)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "*T/TKTNUM  (Display specific ticket)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TWD/TKTNUM  (Ticket display with details)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Ticketing" });
slide.addText("Void, Refund, Exchange & Reissue", { placeholder: "title" });
slide.addText([
    { text: "VOID TICKET (Same day):", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TVT/TKTNUM  (Void ticket)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TVT/TKTNUM/P1  (Void specific passenger)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "REFUND:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TRF/TKTNUM  (Refund ticket)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TRF/TKTNUM/FULL  (Full refund)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TRF/TKTNUM/PART  (Partial refund)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TRD/TKTNUM  (Display refund details)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "EXCHANGE / REISSUE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TXE/TKTNUM  (Exchange ticket)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TXE/TKTNUM/NEWITIN  (Exchange with new itinerary)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TKT/ET/EXCH  (Reissue with exchange)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "ENDORSEMENTS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TKT/ET/E-ENDORSEMENT  (Add endorsement)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: TKT/ET/E-NONREF/NOCHG", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: QUEUES
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Queue Management" });
slide.addText("Queue Management", { placeholder: "title" });
slide.addText("Organizing Workflow & Team Collaboration", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Queue Management" });
slide.addText("Queue Commands", { placeholder: "title" });
slide.addText([
    { text: "QUEUE DISPLAY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "QT  (Queue count - all queues)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "QT/Q  (Queue count for specific queue)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: QT/0  (General queue count)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: QT/1  (Queue 1 count)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "ACCESS QUEUE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "QN/Q  (Next PNR in queue)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: QN/0  (Next in queue 0)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "QN/Q/C  (Next in queue, category)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: QN/1/C1  (Queue 1, category 1)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "PLACE PNR ON QUEUE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "QE/Q  (Queue current PNR)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: QE/1  (Place on queue 1)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "QE/Q/C  (Queue with category)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: QE/1/C2  (Queue 1, category 2)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "REMOVE FROM QUEUE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "QR  (Remove current PNR from queue)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "QR/Q  (Remove from specific queue)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "QL  (List PNRs on queue)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Queue Management" });
slide.addText("Common Queue Categories & Best Practices", { placeholder: "title" });
slide.addText([
    { text: "STANDARD QUEUE STRUCTURE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "Queue 0: General / Default queue", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Queue 1: Ticketing / Time limit", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Queue 2: Schedule changes", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Queue 3: Waitlist / Confirmations", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Queue 4: Groups / Meetings", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Queue 5: Hotel / Car / Other", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Queue 6: Accounting / Billing", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Queue 7: Management / Supervisor", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Queue 8: Messages / Communication", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Queue 9: System / Admin", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "CATEGORIES (within each queue):", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "Cat 0: General", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Cat 1: Urgent / Today", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Cat 2: This Week", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Cat 3: Future / Follow-up", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Cat 4-9: Custom per agency", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "BEST PRACTICE: Check queues first thing daily!", options: { bold: true, color: "DC3545", breakLine: true, paraSpaceAfter: 6 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: HOTEL & CAR
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Hotel & Car" });
slide.addText("Hotel & Car Rental Commands", { placeholder: "title" });
slide.addText("Non-Air Reservations in Galileo", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Hotel & Car" });
slide.addText("Hotel Commands", { placeholder: "title" });
slide.addText([
    { text: "HOTEL AVAILABILITY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "HA/CITY/DATE/NIGHTS  (Hotel availability)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: HA/LON/15DEC/3  (London, Dec 15, 3 nights)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "HA/CITY/DATE/NIGHTS/HOTELCODE  (Specific hotel)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: HA/LON/15DEC/3/HILTON", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "HOTEL DETAILS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "HD/LINE  (Hotel details from availability)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "HP/LINE  (Hotel property details)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "HOTEL SELL:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "HS/LINE/ROOMTYPE/RATE  (Hotel sell)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: HS/1/SGL/STD  (Single, standard rate)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: HS/2/DBL/CORP  (Double, corporate rate)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "HOTEL CANCEL:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "XH/LINE  (Cancel hotel segment)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Hotel & Car" });
slide.addText("Car Rental Commands", { placeholder: "title" });
slide.addText([
    { text: "CAR AVAILABILITY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "CA/LOCATION/DATE-TIME/DATE-TIME  (Car availability)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: CA/LON/15DEC-1000/18DEC-1000", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "CA/LOCATION/DATE-TIME/DATE-TIME/VENDOR  (Specific vendor)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: CA/LHR/15DEC-1000/18DEC-1000/HERTZ", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "CAR DETAILS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "CD/LINE  (Car details from availability)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "CP/LINE  (Car property details)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "CAR SELL:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "CS/LINE/CARTYPE/RATE  (Car sell)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: CS/1/ECAR/STD  (Economy, standard rate)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: CS/2/FCAR/CORP  (Full-size, corporate rate)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "CAR CANCEL:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "XC/LINE  (Cancel car segment)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: ADVANCED
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Advanced Features" });
slide.addText("Advanced Features & Shortcuts", { placeholder: "title" });
slide.addText("Power User Commands for Efficiency", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Advanced Features" });
slide.addText("Keyboard Shortcuts & Function Keys", { placeholder: "title" });
slide.addText([
    { text: "FUNCTION KEYS (Classic Terminal):", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "F1  = Help", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F2  = Availability (AV)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F3  = Schedule (TI)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F4  = Fare Quote (FQ)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F5  = Fare Display (FD)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F6  = PNR Retrieve (RT)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F7  = Sell (SS)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F8  = Price (FP)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F9  = Ticket (TKT)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F10 = Queue (QN)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F11 = End Transaction (ET)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "F12 = Ignore / Clear", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 10 } },
    { text: "CONTROL KEYS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "Ctrl+R  = Redisplay PNR (*R)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Ctrl+P  = Print screen", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Advanced Features" });
slide.addText("Advanced PNR Features", { placeholder: "title" });
slide.addText([
    { text: "SPLIT PNR:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SP/PAX  (Split passenger to new PNR)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SP/P2  (Split passenger 2)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "SP/SEG  (Split segment to new PNR)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: SP/2  (Split segment 2)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "GROUP PNR:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "NG/GROUPNAME/NUMBER  (New group PNR)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: NG/ABC CORP/10  (10 passengers)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "NAME LIST:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "NL/NAME1,NAME2,NAME3...", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: NL/SMITH/JOHN,JONES/MARY,BROWN/TOM", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "ITINERARY REMARKS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "RI/SEG/TEXT  (Remark on itinerary segment)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: RI/1/CONFIRMED WITH CLIENT", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "CONFIRMATION:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "SK/SEG  (Sell confirmed - waitlist to confirm)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "SC/SEG  (Sell confirmed from waitlist)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Advanced Features" });
slide.addText("Miscellaneous Useful Commands", { placeholder: "title" });
slide.addText([
    { text: "TIME ZONES:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "TZ/CITY  (Time zone for city)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: TZ/LON  → GMT+0", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "TZ/NYC  → GMT-5", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "MINIMUM CONNECT TIME:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "MC/ARR-DEP/AIRPORT", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: MC/LHR/JFK/LHR", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "BAGGAGE ALLOWANCE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "BA/FLIGHT/DATE  (Baggage allowance)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: BA/BA178/15DEC", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "VISA / ENTRY REQUIREMENTS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "VI/NATIONALITY/DESTINATION", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: VI/IND/USA  (Indian citizen to USA)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "HEALTH REQUIREMENTS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "HE/DESTINATION", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "WEATHER:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "WE/CITY  (Weather forecast)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "CALCULATOR:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "CA/EXPRESSION  (Calculate)", options: { fontFace: "Consolas", fontSize: 16, breakLine: true, paraSpaceAfter: 4 } },
    { text: "Example: CA/100*1.2  → 120", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: PRACTICE DEMOS
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Practice Demos" });
slide.addText("Practice Exercises & Demo Scenarios", { placeholder: "title" });
slide.addText("Hands-On Learning Scenarios", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "TWO_COLUMN", sectionTitle: "Practice Demos" });
slide.addText("Demo 1: Complete Round-Trip Booking", { placeholder: "title" });
slide.addText([
    { text: "SCENARIO:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "Book LHR → JFK round trip for John Smith", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "Depart: Dec 15 | Return: Dec 22", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "Cabin: Business Class | Airline: British Airways", options: { breakLine: true, paraSpaceAfter: 10 } },
    { text: "STEP-BY-STEP:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "1. AV/LHR-JFK/15DEC/A-BA/C-C", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "2. SS/1/C  (Select business class)", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "3. AV/JFK-LHR/22DEC/A-BA/C-C", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "4. SS/1/C  (Select return)", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "5. NM/SMITH/JOHN MR", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "6. AP/LON1234567", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "7. TK/TL-10DEC/1700", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "8. RF/JOHN SMITH", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "9. ET  (End transaction)", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "10. FP  (Price PNR)", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "11. TKT/ET  (Issue e-ticket)", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "left" });
slide.addText([
    { text: "Demo 2: Multi-City Itinerary", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "LHR → DXB → SIN → LHR", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "STEPS:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "1. AV/LHR-DXB/10JAN/A-EK/C-C", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "2. SS/1/C", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "3. AV/DXB-SIN/15JAN/A-EK/C-C", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "4. SS/1/C", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "5. AV/SIN-LHR/20JAN/A-EK/C-C", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "6. SS/1/C", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "7. Add name, phone, TK, RF, ET", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "Demo 3: Family Booking (2 Adults + 1 Child + 1 Infant)", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "NM/1SMITH/JOHN MR", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "2SMITH/JANE MRS", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "3SMITH/TOM MST/CHD", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "4SMITH/EMMA MISS/INF/15JAN20", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP/P1/ADT", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP/P2/ADT", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP/P3/CHD", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP/P4/INF", options: { fontFace: "Consolas", fontSize: 13, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "right" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Practice Demos" });
slide.addText("Demo 4: Hotel + Car + Flight Package", { placeholder: "title" });
slide.addText([
    { text: "COMPLETE PACKAGE BOOKING:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "FLIGHT:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "AV/LON-NYC/15DEC/A-BA/C-Y", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "SS/1/Y", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "HOTEL:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "HA/NYC/15DEC/5", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "HD/1  (Check details)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "HS/1/DBL/STD  (Double room)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "CAR:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "CA/JFK/15DEC-1000/20DEC-1000", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "CS/1/FCAR/STD  (Full-size car)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 10 } },
    { text: "PNR COMPLETION:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "NM/PASSENGER NAMES", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "AP/PHONE", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "TK/TL-DATE/TIME", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "RF/CONTACT", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "ET  (Save all)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP  (Price all)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "TKT/ET  (Ticket flight only)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CODE_DEMO", sectionTitle: "Practice Demos" });
slide.addText("Demo 5: Schedule Change & Rebooking", { placeholder: "title" });
slide.addText([
    { text: "HANDLING SCHEDULE CHANGES:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "1. Check queue 2 for schedule changes:", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   QN/2", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "2. Review changed segment:", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   *R  (Display PNR)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "3. Check new schedule:", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   TI/DEP-ARR/DATE", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "4. If acceptable - confirm:", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   SK/SEG  (Confirm schedule change)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "5. If NOT acceptable - rebook:", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   XE/SEG  (Cancel changed segment)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "   AV/DEP-ARR/DATE  (New availability)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "   SS/LINE/CLASS  (Sell new)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "6. Reprice & reissue:", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   FP  (Reprice)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "   TKT/ET/EXCH  (Reissue ticket)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "7. Notify client & queue for follow-up:", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text:   "   QE/1/C1", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: QUICK REFERENCE
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Quick Reference" });
slide.addText("Quick Reference Card", { placeholder: "title" });
slide.addText("Essential Commands at a Glance", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "TWO_COLUMN", sectionTitle: "Quick Reference" });
slide.addText("Most Used Commands", { placeholder: "title" });
slide.addText([
    { text: "SIGN IN/OUT:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "SI/ID/PASS  |  SO", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "AVAILABILITY:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "AV/DEP-ARR/DATE", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "AV/DEP-ARR/DATE/A-AL/C-C", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "SELL:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "SS/LINE/CLASS", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "PNR CREATE:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "NM/NAME | AP/PHONE | TK/TL", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "RF/NAME | ET", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "PNR RETRIEVE:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "RT/RECLOC | RT/NAME | *R", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "PRICING:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "FP | FP/P1 | FQ/DEP-ARR", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "TICKETING:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TKT/ET | TKT/ET/P1", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "QUEUE:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "QT | QN/Q | QE/Q | QR", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "CODES:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "DN/CODE | EN/NAME", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "left" });
slide.addText([
    { text: "MODIFY PNR:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "XE/LINE (Cancel) | SS/... (Add)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "NM/1NEW/OLD | AP/NEW | RF/NEW", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "TK/TL-NEWDATE/TIME", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "SSR:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "SR/CODE-TEXT/PAX", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 4 } },
    { text: "XE/LINE (Delete SSR)", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "SEAT MAP:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "SM/SEG | SS/SEAT/SEG/PAX", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "HOTEL:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "HA/CITY/DATE/NTS | HS/LINE/TYP/RAT", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "CAR:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "CA/LOC/DT-TM/DT-TM | CS/LINE/TYP/RAT", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "VOID/REFUND:", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } },
    { text: "TVT/TKT | TRF/TKT", options: { fontFace: "Consolas", fontSize: 14, color: "007BFF", breakLine: true, paraSpaceAfter: 6 } },
    { text: "HELP: HELP TOPIC | *V | *T | *C", options: { bold: true, breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "right" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// SECTION: CLOSING
// ==========================================
slide = pres.addSlide({ masterName: "SECTION_DIVIDER", sectionTitle: "Closing" });
slide.addText("Next Steps & Resources", { placeholder: "title" });
slide.addText("Continuing Your Galileo Journey", { placeholder: "subtitle" });

slide = pres.addSlide({ masterName: "CONTENT_SLIDE", sectionTitle: "Closing" });
slide.addText("Practice Recommendations", { placeholder: "title" });
slide.addText([
    { text: "1. DAILY PRACTICE (30 mins):", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "   • Sign in/out routine", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   • 5 availability searches", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   • 3 PNR creates with different scenarios", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   • Practice queue management", options: { breakLine: true, paraSpaceAfter: 10 } },
    { text: "2. WEEKLY CHALLENGES:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "   • Multi-city itinerary (3+ segments)", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   • Family booking with infant/child", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   • Hotel + Car + Flight package", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   • Schedule change handling", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   • Exchange/Reissue practice", options: { breakLine: true, paraSpaceAfter: 10 } },
    { text: "3. MASTERY GOALS:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "   • Week 1-2: Basic PNR creation fluently", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   • Week 3-4: Fare pricing & ticketing", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   • Week 5-6: Complex itineraries & changes", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "   • Week 7-8: Hotel/Car + advanced features", options: { breakLine: true, paraSpaceAfter: 4 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

slide = pres.addSlide({ masterName: "CONTENT_SLIDE", sectionTitle: "Closing" });
slide.addText("Resources & Support", { placeholder: "title" });
slide.addText([
    { text: "OFFICIAL RESOURCES:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "• Travelport Galileo Help System (HELP command)", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "• Travelport Academy (online training)", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "• Galileo Reference Guides (PDF)", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "• Smartpoint User Guides", options: { breakLine: true, paraSpaceAfter: 10 } },
    { text: "QUICK REFERENCE:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "• This presentation (save as PDF)", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "• Print Quick Reference slide (slide 28)", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "• Create personal cheat sheet", options: { breakLine: true, paraSpaceAfter: 10 } },
    { text: "COMMUNITY:", options: { bold: true, breakLine: true, paraSpaceAfter: 6 } },
    { text: "• Agency trainer / supervisor", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "• Colleagues & mentors", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "• Travelport community forums", options: { breakLine: true, paraSpaceAfter: 4 } },
    { text: "• LinkedIn Galileo user groups", options: { breakLine: true, paraSpaceAfter: 10 } }
], { placeholder: "body" });
slide.addText("Galileo GDS Training | Complete Reference Guide", { placeholder: "footer" });

// ==========================================
// FINAL SLIDE
// ==========================================
slide = pres.addSlide({ masterName: "TITLE_SLIDE", sectionTitle: "Closing" });
slide.addText("Thank You!", { placeholder: "title" });
slide.addText("Happy Learning & Successful Bookings!", { placeholder: "subtitle" });
slide.addText("Galileo GDS Complete Reference Guide | Travel Agency Training Program", { placeholder: "footer" });

// Write file
pres.writeFile({ fileName: 'Galileo_GDS_Complete_Reference.pptx' })
    .then(() => {
        console.log('Presentation created successfully!');
    })
    .catch(err => {
        console.error('Error creating presentation:', err);
    });