export interface Project {
  id: string;
  name: string;
  location: string;
  startDate: string;
  endDate: string;
  totalBudget: number;
  status: string;
  owner: string;
  progress: number;
  alerts: number;
}

export interface BudgetItem {
  id: string;
  category: string;
  description: string;
  budgeted: number;
  spent: number;
  variance: number;
}

export interface ChangeOrder {
  id: string;
  title: string;
  requestedBy: string;
  amount: number;
  status: "Pending" | "Approved" | "Rejected";
  date: string;
  description: string;
}

export interface Milestone {
  id: string;
  phase: string;
  startDate: string;
  endDate: string;
  complete: number;
  status: "Completed" | "In Progress" | "At Risk" | "Not Started";
  tasks: string[];
}

export interface Contractor {
  id: string;
  company: string;
  contact: string;
  phone: string;
  email: string;
  trade: string;
  performance: number;
  paymentStatus: "Current" | "Overdue" | "Pending";
  insurance: "Active" | "Expired";
  contract: string;
  invoiceTotal: number;
  paid: number;
}

export interface Communication {
  id: string;
  date: string;
  from: string;
  to: string;
  type: "Email" | "RFI" | "Change Order" | "Meeting" | "Notice";
  subject: string;
  status: "Open" | "Closed" | "Pending";
}

export interface Material {
  id: string;
  item: string;
  category: string;
  quantity: number;
  unit: string;
  supplier: string;
  status: "In Stock" | "In Transit" | "Delayed" | "Ordered" | "Delivered";
  expectedDelivery: string;
  unitCost: number;
}

export interface DailyLog {
  id: string;
  date: string;
  contractor: string;
  crewSize: number;
  tasksCompleted: string;
  weather: string;
  photos: number;
  safetyNotes: string;
  progress: number;
}

export interface Permit {
  id: string;
  type: string;
  issuer: string;
  status: "Approved" | "Pending" | "Expired" | "Under Review";
  applicationDate: string;
  issuedDate: string;
  expirationDate: string;
  documentUrl: string;
}

export interface ComplianceItem {
  id: string;
  category: string;
  item: string;
  status: "Complete" | "In Progress" | "Not Started" | "Failed";
  dueDate: string;
  notes: string;
}

export interface Inspection {
  id: string;
  type: string;
  inspector: string;
  date: string;
  status: "Passed" | "Failed" | "Pending" | "Scheduled";
  nonConformances: number;
  notes: string;
  phase: string;
}

export interface NonConformance {
  id: string;
  date: string;
  phase: string;
  description: string;
  severity: "Minor" | "Major" | "Critical";
  status: "Open" | "Resolved" | "In Progress";
  assignedTo: string;
  correctiveAction: string;
}

export interface LaborEntry {
  id: string;
  trade: string;
  contractor: string;
  allocated: number;
  onSite: number;
  phase: string;
  utilization: number;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  status: "Active" | "Idle" | "Maintenance";
  assignedTo: string;
  utilization: number;
  dailyRate: number;
}
