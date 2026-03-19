import {
  Project, BudgetItem, ChangeOrder, Milestone, Contractor,
  Communication, Material, DailyLog, Permit, ComplianceItem,
  Inspection, NonConformance, LaborEntry, Equipment
} from "@/types";

export const project: Project = {
  id: "proj_001",
  name: "Summer 2026 Retail Complex",
  location: "Downtown Commercial District",
  startDate: "2026-04-15",
  endDate: "2026-07-30",
  totalBudget: 2500000,
  status: "In Progress",
  owner: "Alexandra Chen",
  progress: 42,
  alerts: 2,
};

export const budgetItems: BudgetItem[] = [
  { id: "b1", category: "Structural", description: "Concrete, steel framework", budgeted: 650000, spent: 425000, variance: -34.6 },
  { id: "b2", category: "Mechanical", description: "HVAC systems, plumbing", budgeted: 380000, spent: 210000, variance: -44.7 },
  { id: "b3", category: "Electrical", description: "Wiring, panels, lighting", budgeted: 290000, spent: 180000, variance: -37.9 },
  { id: "b4", category: "Finishes", description: "Flooring, paint, fixtures", budgeted: 220000, spent: 85000, variance: -61.4 },
  { id: "b5", category: "Labor", description: "General contractor workforce", budgeted: 480000, spent: 345000, variance: -28.1 },
  { id: "b6", category: "Site Work", description: "Excavation, grading, utilities", budgeted: 175000, spent: 168000, variance: -4.0 },
  { id: "b7", category: "Permits & Fees", description: "City permits, inspections", budgeted: 45000, spent: 42000, variance: -6.7 },
  { id: "b8", category: "Equipment", description: "Crane, scaffolding, tools", budgeted: 120000, spent: 98000, variance: -18.3 },
  { id: "b9", category: "Contingency", description: "Unforeseen costs reserve", budgeted: 90000, spent: 55000, variance: -38.9 },
  { id: "b10", category: "Design & Engineering", description: "Architect, structural engineer", budgeted: 50000, spent: 17000, variance: -66.0 },
];

export const changeOrders: ChangeOrder[] = [
  { id: "co1", title: "Additional HVAC Units - East Wing", requestedBy: "HVAC Solutions LLC", amount: 28500, status: "Pending", date: "2026-05-12", description: "Client requested additional cooling capacity for server room." },
  { id: "co2", title: "Upgraded Electrical Panel", requestedBy: "PowerTech Electric", amount: 15200, status: "Approved", date: "2026-05-05", description: "Code compliance upgrade to 400A service panel." },
  { id: "co3", title: "Retaining Wall Extension", requestedBy: "BuildRight Construction", amount: 42000, status: "Pending", date: "2026-05-14", description: "Soil conditions required extended retaining wall on north side." },
  { id: "co4", title: "Lobby Flooring Upgrade", requestedBy: "Interior Plus", amount: 8900, status: "Rejected", date: "2026-04-28", description: "Client declined premium marble upgrade in favor of standard tile." },
];

export const milestones: Milestone[] = [
  { id: "m1", phase: "Foundation", startDate: "2026-04-15", endDate: "2026-05-10", complete: 100, status: "Completed", tasks: ["Excavation", "Footings pour", "Foundation walls", "Waterproofing", "Backfill"] },
  { id: "m2", phase: "Structure", startDate: "2026-05-11", endDate: "2026-06-05", complete: 55, status: "In Progress", tasks: ["Steel erection", "Floor decking", "Roof structure", "Exterior sheathing"] },
  { id: "m3", phase: "MEP Rough-In", startDate: "2026-06-06", endDate: "2026-06-25", complete: 5, status: "At Risk", tasks: ["Plumbing rough-in", "Electrical rough-in", "HVAC ductwork", "Inspections"] },
  { id: "m4", phase: "Finishes", startDate: "2026-06-26", endDate: "2026-07-18", complete: 0, status: "Not Started", tasks: ["Drywall", "Paint", "Flooring", "Millwork", "Fixtures"] },
  { id: "m5", phase: "Final & Closeout", startDate: "2026-07-19", endDate: "2026-07-30", complete: 0, status: "Not Started", tasks: ["Final inspections", "Punch list", "Commissioning", "Certificate of Occupancy"] },
];

export const contractors: Contractor[] = [
  { id: "c1", company: "BuildRight Construction", contact: "John Smith", phone: "+1-555-123-4567", email: "john@buildright.com", trade: "General Contractor", performance: 4.5, paymentStatus: "Current", insurance: "Active", contract: "$1,250,000", invoiceTotal: 685000, paid: 620000 },
  { id: "c2", company: "PowerTech Electric", contact: "Maria Rodriguez", phone: "+1-555-234-5678", email: "maria@powertech.com", trade: "Electrical", performance: 4.3, paymentStatus: "Current", insurance: "Active", contract: "$290,000", invoiceTotal: 180000, paid: 165000 },
  { id: "c3", company: "HVAC Solutions LLC", contact: "David Kim", phone: "+1-555-345-6789", email: "david@hvacsolutions.com", trade: "HVAC/Mechanical", performance: 3.8, paymentStatus: "Pending", insurance: "Active", contract: "$380,000", invoiceTotal: 210000, paid: 175000 },
  { id: "c4", company: "GroundWork Excavating", contact: "Tom Baker", phone: "+1-555-456-7890", email: "tom@groundwork.com", trade: "Excavation", performance: 4.7, paymentStatus: "Current", insurance: "Active", contract: "$175,000", invoiceTotal: 168000, paid: 168000 },
  { id: "c5", company: "SteelFrame Erectors", contact: "Lisa Chen", phone: "+1-555-567-8901", email: "lisa@steelframe.com", trade: "Structural Steel", performance: 4.2, paymentStatus: "Current", insurance: "Active", contract: "$320,000", invoiceTotal: 195000, paid: 180000 },
  { id: "c6", company: "Interior Plus", contact: "Carlos Mendez", phone: "+1-555-678-9012", email: "carlos@interiorplus.com", trade: "Finishes & Interior", performance: 4.0, paymentStatus: "Current", insurance: "Active", contract: "$220,000", invoiceTotal: 85000, paid: 70000 },
];

export const communications: Communication[] = [
  { id: "com1", date: "2026-05-15", from: "John Smith (BuildRight)", to: "Alexandra Chen (Owner)", type: "Email", subject: "Weekly Progress Report - Week 5", status: "Closed" },
  { id: "com2", date: "2026-05-14", from: "Alexandra Chen (Owner)", to: "David Kim (HVAC Solutions)", type: "Notice", subject: "Schedule Delay Concern - MEP Phase", status: "Open" },
  { id: "com3", date: "2026-05-13", from: "David Kim (HVAC Solutions)", to: "PM Team", type: "RFI", subject: "RFI #024 - Duct routing conflict with structural beam", status: "Pending" },
  { id: "com4", date: "2026-05-12", from: "HVAC Solutions LLC", to: "Alexandra Chen (Owner)", type: "Change Order", subject: "CO #001 - Additional HVAC Units East Wing", status: "Pending" },
  { id: "com5", date: "2026-05-10", from: "City Planning Dept", to: "Alexandra Chen (Owner)", type: "Notice", subject: "Inspection Scheduled - Structural Phase 2", status: "Closed" },
  { id: "com6", date: "2026-05-08", from: "PowerTech Electric", to: "PM Team", type: "RFI", subject: "RFI #023 - Panel location change request", status: "Closed" },
  { id: "com7", date: "2026-05-07", from: "BuildRight Construction", to: "PM Team", type: "Change Order", subject: "CO #003 - Retaining Wall Extension", status: "Pending" },
  { id: "com8", date: "2026-05-05", from: "PM Team", to: "All Contractors", type: "Meeting", subject: "Site Safety Meeting Minutes - May 5", status: "Closed" },
  { id: "com9", date: "2026-05-04", from: "Steel Corp Inc", to: "PM Team", type: "Email", subject: "Delivery Delay - Steel Beams Order #4521", status: "Open" },
  { id: "com10", date: "2026-05-03", from: "City Inspector", to: "Alexandra Chen (Owner)", type: "Email", subject: "Foundation Inspection PASSED", status: "Closed" },
];

export const materials: Material[] = [
  { id: "mat1", item: "Structural Steel Beams", category: "Structural", quantity: 45, unit: "tons", supplier: "Steel Corp Inc", status: "In Transit", expectedDelivery: "2026-05-20", unitCost: 2800 },
  { id: "mat2", item: "Ready-Mix Concrete", category: "Structural", quantity: 850, unit: "cubic yards", supplier: "City Concrete Co", status: "In Stock", expectedDelivery: "2026-05-01", unitCost: 145 },
  { id: "mat3", item: "Rebar #5", category: "Structural", quantity: 12, unit: "tons", supplier: "Metro Steel Supply", status: "Delivered", expectedDelivery: "2026-04-25", unitCost: 1200 },
  { id: "mat4", item: "Electrical Wire (12 AWG)", category: "Electrical", quantity: 15000, unit: "ft", supplier: "Wesco Electric", status: "Delayed", expectedDelivery: "2026-05-22", unitCost: 0.45 },
  { id: "mat5", item: "HVAC Ductwork", category: "Mechanical", quantity: 2400, unit: "linear ft", supplier: "Air Systems Inc", status: "Ordered", expectedDelivery: "2026-06-01", unitCost: 22 },
  { id: "mat6", item: "Roofing Membrane", category: "Roofing", quantity: 8500, unit: "sq ft", supplier: "Garland Roofing", status: "In Transit", expectedDelivery: "2026-05-25", unitCost: 3.20 },
  { id: "mat7", item: "Exterior Glazing Units", category: "Exterior", quantity: 48, unit: "panels", supplier: "Clear View Glass", status: "Ordered", expectedDelivery: "2026-06-10", unitCost: 850 },
  { id: "mat8", item: "Spray Foam Insulation", category: "Insulation", quantity: 12000, unit: "sq ft", supplier: "GreenBuild Supply", status: "In Stock", expectedDelivery: "2026-05-15", unitCost: 1.80 },
  { id: "mat9", item: "Ceramic Floor Tile", category: "Finishes", quantity: 6200, unit: "sq ft", supplier: "Tile Masters", status: "Ordered", expectedDelivery: "2026-06-20", unitCost: 4.50 },
  { id: "mat10", item: "LED Lighting Fixtures", category: "Electrical", quantity: 124, unit: "units", supplier: "LightTech Co", status: "Ordered", expectedDelivery: "2026-06-15", unitCost: 185 },
  { id: "mat11", item: "Drywall Sheets 5/8\"", category: "Finishes", quantity: 3200, unit: "sheets", supplier: "BuildPro Supply", status: "Ordered", expectedDelivery: "2026-06-22", unitCost: 18 },
  { id: "mat12", item: "Plumbing PVC Pipe", category: "Mechanical", quantity: 4500, unit: "linear ft", supplier: "Ferguson Plumbing", status: "Delivered", expectedDelivery: "2026-05-05", unitCost: 3.50 },
];

export const dailyLogs: DailyLog[] = [
  { id: "dl1", date: "2026-05-15", contractor: "BuildRight Construction", crewSize: 22, tasksCompleted: "Steel erection - columns grid B2-D4, 3rd floor decking east section", weather: "Sunny, 24°C", photos: 8, safetyNotes: "None", progress: 55 },
  { id: "dl2", date: "2026-05-14", contractor: "SteelFrame Erectors", crewSize: 18, tasksCompleted: "Beam installation grid A-C, roof purlins north half", weather: "Partly Cloudy, 21°C", photos: 5, safetyNotes: "Hard hat reminder issued to 2 workers", progress: 52 },
  { id: "dl3", date: "2026-05-13", contractor: "BuildRight Construction", crewSize: 20, tasksCompleted: "2nd floor decking completed, steel connections inspected", weather: "Clear, 22°C", photos: 6, safetyNotes: "None", progress: 50 },
  { id: "dl4", date: "2026-05-12", contractor: "PowerTech Electric", crewSize: 8, tasksCompleted: "Main panel rough-in, conduit runs floors 1-2", weather: "Sunny, 26°C", photos: 3, safetyNotes: "None", progress: 49 },
  { id: "dl5", date: "2026-05-10", contractor: "BuildRight Construction", crewSize: 25, tasksCompleted: "Steel erection columns grid A1-B4, floor decking level 2", weather: "Cloudy, 18°C", photos: 7, safetyNotes: "None", progress: 47 },
  { id: "dl6", date: "2026-05-09", contractor: "SteelFrame Erectors", crewSize: 16, tasksCompleted: "Column plumb and align grid A-B, bolted connections", weather: "Rainy, 15°C", photos: 2, safetyNotes: "Work halted 2hrs due to rain - resumed at 11am", progress: 45 },
  { id: "dl7", date: "2026-05-08", contractor: "BuildRight Construction", crewSize: 28, tasksCompleted: "Foundation waterproofing complete, backfill north side", weather: "Sunny, 23°C", photos: 9, safetyNotes: "None", progress: 44 },
  { id: "dl8", date: "2026-05-07", contractor: "GroundWork Excavating", crewSize: 10, tasksCompleted: "Final backfill and compaction, site grading", weather: "Clear, 21°C", photos: 4, safetyNotes: "None", progress: 42 },
  { id: "dl9", date: "2026-05-06", contractor: "BuildRight Construction", crewSize: 24, tasksCompleted: "Foundation wall forms stripped, inspection prep", weather: "Sunny, 24°C", photos: 6, safetyNotes: "None", progress: 40 },
  { id: "dl10", date: "2026-05-05", contractor: "BuildRight Construction", crewSize: 30, tasksCompleted: "Foundation concrete pour complete - south section", weather: "Clear, 22°C", photos: 12, safetyNotes: "All PPE compliance checked before pour", progress: 38 },
  { id: "dl11", date: "2026-05-04", contractor: "BuildRight Construction", crewSize: 26, tasksCompleted: "Rebar placement complete, forms set for south section", weather: "Partly Cloudy, 20°C", photos: 5, safetyNotes: "None", progress: 36 },
  { id: "dl12", date: "2026-05-03", contractor: "GroundWork Excavating", crewSize: 12, tasksCompleted: "Footing excavation complete, drainage installed", weather: "Sunny, 25°C", photos: 4, safetyNotes: "None", progress: 33 },
];

export const permits: Permit[] = [
  { id: "p1", type: "Building Permit", issuer: "City Planning Department", status: "Approved", applicationDate: "2026-03-01", issuedDate: "2026-03-20", expirationDate: "2027-03-20", documentUrl: "#" },
  { id: "p2", type: "Electrical Permit", issuer: "City Building Dept", status: "Approved", applicationDate: "2026-03-15", issuedDate: "2026-04-02", expirationDate: "2026-12-02", documentUrl: "#" },
  { id: "p3", type: "Plumbing Permit", issuer: "City Building Dept", status: "Approved", applicationDate: "2026-03-15", issuedDate: "2026-04-05", expirationDate: "2026-12-05", documentUrl: "#" },
  { id: "p4", type: "Mechanical/HVAC Permit", issuer: "City Building Dept", status: "Approved", applicationDate: "2026-04-01", issuedDate: "2026-04-18", expirationDate: "2026-12-18", documentUrl: "#" },
  { id: "p5", type: "Sign Permit", issuer: "City Planning Department", status: "Pending", applicationDate: "2026-05-10", issuedDate: "-", expirationDate: "-", documentUrl: "#" },
];

export const complianceItems: ComplianceItem[] = [
  { id: "ci1", category: "Structural", item: "Structural engineer sign-off on foundation", status: "Complete", dueDate: "2026-05-10", notes: "Signed off May 3, 2026" },
  { id: "ci2", category: "Safety", item: "OSHA safety plan submitted and approved", status: "Complete", dueDate: "2026-04-14", notes: "Approved April 10, 2026" },
  { id: "ci3", category: "Environmental", item: "Stormwater pollution prevention plan (SWPPP)", status: "Complete", dueDate: "2026-04-14", notes: "Filed with city April 12" },
  { id: "ci4", category: "Fire Safety", item: "Fire suppression system design approved", status: "Complete", dueDate: "2026-05-01", notes: "Approved by fire marshal" },
  { id: "ci5", category: "Accessibility", item: "ADA compliance review - site plan", status: "Complete", dueDate: "2026-04-20", notes: "Reviewed by accessibility consultant" },
  { id: "ci6", category: "Structural", item: "Steel erection inspection by engineer", status: "In Progress", dueDate: "2026-05-25", notes: "Scheduled for May 20-22" },
  { id: "ci7", category: "Environmental", item: "Noise ordinance compliance monitoring", status: "Complete", dueDate: "2026-04-15", notes: "Ongoing - within limits" },
  { id: "ci8", category: "Safety", item: "Monthly safety audit and report", status: "Complete", dueDate: "2026-05-15", notes: "May audit completed May 14" },
];

export const inspections: Inspection[] = [
  { id: "i1", type: "Foundation Inspection", inspector: "City Inspector - Mark Davis", date: "2026-05-03", status: "Passed", nonConformances: 0, notes: "All footings and foundation walls meet specifications.", phase: "Foundation" },
  { id: "i2", type: "Rebar Inspection", inspector: "Structural Engineer - Dr. Wei", date: "2026-05-01", status: "Passed", nonConformances: 0, notes: "Rebar placement and spacing correct per drawings.", phase: "Foundation" },
  { id: "i3", type: "Underground Plumbing", inspector: "City Inspector - Sarah Lee", date: "2026-04-28", status: "Passed", nonConformances: 1, notes: "Minor slope correction required on one drain line - corrected.", phase: "Foundation" },
  { id: "i4", type: "Structural Steel - Phase 1", inspector: "Structural Engineer - Dr. Wei", date: "2026-05-12", status: "Passed", nonConformances: 0, notes: "Connections and bolting per specification.", phase: "Structure" },
  { id: "i5", type: "Structural Steel - Phase 2", inspector: "City Inspector - Mark Davis", date: "2026-05-18", status: "Passed", nonConformances: 1, notes: "One weld deficiency found and corrected on site.", phase: "Structure" },
  { id: "i6", type: "Electrical Rough-In", inspector: "City Electrical Inspector", date: "2026-06-10", status: "Scheduled", nonConformances: 0, notes: "Scheduled upon completion of rough-in work.", phase: "MEP Rough-In" },
];

export const nonConformances: NonConformance[] = [
  { id: "nc1", date: "2026-04-28", phase: "Foundation", description: "Drain line slope insufficient - minimum 1/4\" per foot not met on south section", severity: "Minor", status: "Resolved", assignedTo: "BuildRight Construction", correctiveAction: "Re-graded pipe and verified slope with laser level. Re-inspected and passed." },
  { id: "nc2", date: "2026-05-18", phase: "Structure", description: "Weld deficiency identified at column base plate connection - grid C3", severity: "Minor", status: "Resolved", assignedTo: "SteelFrame Erectors", correctiveAction: "Weld ground out and re-welded by certified welder. Verified by structural engineer." },
];

export const laborEntries: LaborEntry[] = [
  { id: "l1", trade: "General Labor", contractor: "BuildRight Construction", allocated: 15, onSite: 14, phase: "Structure", utilization: 93 },
  { id: "l2", trade: "Iron Workers", contractor: "SteelFrame Erectors", allocated: 10, onSite: 9, phase: "Structure", utilization: 90 },
  { id: "l3", trade: "Electricians", contractor: "PowerTech Electric", allocated: 6, onSite: 5, phase: "MEP Prep", utilization: 83 },
  { id: "l4", trade: "Plumbers", contractor: "BuildRight Construction", allocated: 4, onSite: 4, phase: "MEP Prep", utilization: 100 },
  { id: "l5", trade: "HVAC Technicians", contractor: "HVAC Solutions LLC", allocated: 5, onSite: 3, phase: "Planning", utilization: 60 },
  { id: "l6", trade: "Operators", contractor: "GroundWork Excavating", allocated: 3, onSite: 2, phase: "Site Work", utilization: 67 },
  { id: "l7", trade: "Supervisors", contractor: "BuildRight Construction", allocated: 2, onSite: 2, phase: "All Phases", utilization: 100 },
];

export const equipment: Equipment[] = [
  { id: "eq1", name: "Tower Crane TC-450", type: "Crane", status: "Active", assignedTo: "SteelFrame Erectors", utilization: 95, dailyRate: 2800 },
  { id: "eq2", name: "Concrete Pump P-240", type: "Concrete Equipment", status: "Idle", assignedTo: "BuildRight Construction", utilization: 20, dailyRate: 1200 },
  { id: "eq3", name: "Excavator CAT 320", type: "Excavator", status: "Active", assignedTo: "GroundWork Excavating", utilization: 75, dailyRate: 950 },
  { id: "eq4", name: "Scaffold System (6 bays)", type: "Scaffolding", status: "Active", assignedTo: "BuildRight Construction", utilization: 88, dailyRate: 450 },
  { id: "eq5", name: "Forklift JD-5000", type: "Material Handling", status: "Active", assignedTo: "BuildRight Construction", utilization: 70, dailyRate: 380 },
  { id: "eq6", name: "Welding Station x3", type: "Welding", status: "Active", assignedTo: "SteelFrame Erectors", utilization: 85, dailyRate: 150 },
  { id: "eq7", name: "Generator 100kW", type: "Power", status: "Active", assignedTo: "BuildRight Construction", utilization: 60, dailyRate: 280 },
  { id: "eq8", name: "Boom Lift 60ft", type: "Aerial Work Platform", status: "Maintenance", assignedTo: "BuildRight Construction", utilization: 0, dailyRate: 620 },
];

export const budgetChartData = [
  { category: "Structural", budgeted: 650000, spent: 425000 },
  { category: "Mechanical", budgeted: 380000, spent: 210000 },
  { category: "Electrical", budgeted: 290000, spent: 180000 },
  { category: "Finishes", budgeted: 220000, spent: 85000 },
  { category: "Labor", budgeted: 480000, spent: 345000 },
  { category: "Site Work", budgeted: 175000, spent: 168000 },
  { category: "Equipment", budgeted: 120000, spent: 98000 },
];

export const spendingTrendData = [
  { week: "Wk 1", spent: 85000, projected: 90000 },
  { week: "Wk 2", spent: 180000, projected: 195000 },
  { week: "Wk 3", spent: 295000, projected: 310000 },
  { week: "Wk 4", spent: 420000, projected: 440000 },
  { week: "Wk 5", spent: 580000, projected: 610000 },
  { week: "Wk 6", spent: 745000, projected: 780000 },
  { week: "Wk 7", spent: 950000, projected: 980000 },
  { week: "Wk 8", spent: 1625000, projected: 1650000 },
];
