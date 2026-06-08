// Mock data cho prototype Greenmark ERP — Module Kinh doanh

export type LeadStatus = "new" | "contacted" | "qualified" | "proposal" | "won" | "lost";
export type DocStatus = "draft" | "pending" | "approved" | "rejected" | "canceled" | "done";

export interface Customer {
  id: string;
  code: string;
  name: string;
  taxCode: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  type: "corporate" | "individual" | "investor";
  totalRevenue: number;
  openOrders: number;
  status: "active" | "inactive";
  createdAt: string;
  assignee: string;
  notes?: string;
}

export interface Lead {
  id: string;
  code: string;
  customerName: string;
  source: string;
  estimatedValue: number;
  status: LeadStatus;
  assignee: string;
  createdAt: string;
  expectedCloseDate: string;
  priority: "high" | "medium" | "low";
  description?: string;
}

export interface Quotation {
  id: string;
  code: string;
  customerName: string;
  totalAmount: number;
  status: DocStatus;
  validUntil: string;
  createdAt: string;
  createdBy: string;
}

export interface Activity {
  id: string;
  type: "approval" | "warning" | "create" | "update" | "info";
  message: string;
  actor: string;
  timestamp: string;
}

// ======== CUSTOMERS ========
export const CUSTOMERS: Customer[] = [
  {
    id: "c1",
    code: "KH-26-04-0042",
    name: "Vietcombank Bonday",
    taxCode: "0301234567",
    contactPerson: "Nguyễn Thanh Tùng",
    phone: "0901 234 567",
    email: "tung.nguyen@vcb-bonday.vn",
    address: "Tầng 12, Tòa nhà Vietcombank, Q.1, TP.HCM",
    type: "corporate",
    totalRevenue: 8_500_000_000,
    openOrders: 2,
    status: "active",
    createdAt: "2025-08-15",
    assignee: "Vũ Thu Hà",
    notes: "KH chiến lược, ưu tiên cao. Hợp đồng bảo trì hệ thống lạnh trung tâm.",
  },
  {
    id: "c2",
    code: "KH-26-04-0041",
    name: "Eximrs Tower",
    taxCode: "0309876543",
    contactPerson: "Trần Quốc Bảo",
    phone: "0908 765 432",
    email: "bao.tran@eximrs.com.vn",
    address: "Số 7 Lê Thánh Tôn, Q.1, TP.HCM",
    type: "corporate",
    totalRevenue: 4_200_000_000,
    openOrders: 1,
    status: "active",
    createdAt: "2025-11-02",
    assignee: "Đặng Quốc Hùng",
  },
  {
    id: "c3",
    code: "KH-26-04-0040",
    name: "An Phú Gia Holdings",
    taxCode: "0312345678",
    contactPerson: "Lê Hoàng Minh",
    phone: "0912 345 678",
    email: "minh.le@anphugia.vn",
    address: "92 Cách Mạng Tháng 8, Q.3, TP.HCM",
    type: "investor",
    totalRevenue: 12_300_000_000,
    openOrders: 3,
    status: "active",
    createdAt: "2024-03-10",
    assignee: "Vũ Thu Hà",
    notes: "Đối tác lâu năm, đã ký 5 dự án. Hỗ trợ ưu tiên 24/7.",
  },
  {
    id: "c4",
    code: "KH-26-04-0039",
    name: "ILD Coffee Việt Nam",
    taxCode: "0314567890",
    contactPerson: "Phạm Thị Hương",
    phone: "0938 567 890",
    email: "huong.pham@ildcoffee.vn",
    address: "Số 28 Trần Hưng Đạo, Q.1, TP.HCM",
    type: "corporate",
    totalRevenue: 1_100_000_000,
    openOrders: 1,
    status: "active",
    createdAt: "2026-01-20",
    assignee: "Đặng Quốc Hùng",
  },
  {
    id: "c5",
    code: "KH-26-04-0038",
    name: "MIA Construction",
    taxCode: "0316789012",
    contactPerson: "Hoàng Văn Tài",
    phone: "0945 678 901",
    email: "tai.hoang@miaconst.vn",
    address: "Số 15 Nguyễn Văn Cừ, Q.5, TP.HCM",
    type: "corporate",
    totalRevenue: 2_800_000_000,
    openOrders: 0,
    status: "inactive",
    createdAt: "2024-09-05",
    assignee: "Vũ Thu Hà",
  },
  {
    id: "c6",
    code: "KH-26-04-0037",
    name: "FPT Software",
    taxCode: "0301555888",
    contactPerson: "Bùi Quang Khánh",
    phone: "0987 111 222",
    email: "khanh.bq@fpt.com.vn",
    address: "Tòa nhà FPT, Q.7, TP.HCM",
    type: "corporate",
    totalRevenue: 6_400_000_000,
    openOrders: 2,
    status: "active",
    createdAt: "2025-05-18",
    assignee: "Trương Văn Long",
  },
  {
    id: "c7",
    code: "KH-26-04-0036",
    name: "ILV Coffee Việt Nam",
    taxCode: "0314567891",
    contactPerson: "Phan Thị Mai",
    phone: "0938 222 333",
    email: "mai.phan@ilvcoffee.vn",
    address: "Q.7, TP.HCM",
    type: "corporate",
    totalRevenue: 850_000_000,
    openOrders: 1,
    status: "active",
    createdAt: "2026-02-14",
    assignee: "Đặng Quốc Hùng",
  },
];

// ======== LEADS ========
export const LEADS: Lead[] = [
  {
    id: "l1",
    code: "LD-26-04-001",
    customerName: "Tòa nhà Marina Plaza",
    source: "Giới thiệu từ khách cũ",
    estimatedValue: 3_500_000_000,
    status: "new",
    assignee: "Vũ Thu Hà",
    createdAt: "2026-04-26",
    expectedCloseDate: "2026-06-30",
    priority: "high",
  },
  {
    id: "l2",
    code: "LD-26-04-002",
    customerName: "Trường ĐH Tôn Đức Thắng",
    source: "Đấu thầu công",
    estimatedValue: 2_100_000_000,
    status: "contacted",
    assignee: "Đặng Quốc Hùng",
    createdAt: "2026-04-22",
    expectedCloseDate: "2026-07-15",
    priority: "medium",
  },
  {
    id: "l3",
    code: "LD-26-04-003",
    customerName: "Khách sạn Saigon Pearl",
    source: "Hội thảo ngành",
    estimatedValue: 5_800_000_000,
    status: "qualified",
    assignee: "Vũ Thu Hà",
    createdAt: "2026-04-15",
    expectedCloseDate: "2026-05-30",
    priority: "high",
  },
  {
    id: "l4",
    code: "LD-26-04-004",
    customerName: "Xưởng SX Long An — Pepsico",
    source: "Website",
    estimatedValue: 1_200_000_000,
    status: "qualified",
    assignee: "Trương Văn Long",
    createdAt: "2026-04-12",
    expectedCloseDate: "2026-06-15",
    priority: "medium",
  },
  {
    id: "l5",
    code: "LD-26-04-005",
    customerName: "TTTM Vincom Bà Rịa",
    source: "Giới thiệu",
    estimatedValue: 4_300_000_000,
    status: "proposal",
    assignee: "Vũ Thu Hà",
    createdAt: "2026-03-28",
    expectedCloseDate: "2026-05-20",
    priority: "high",
  },
  {
    id: "l6",
    code: "LD-26-04-006",
    customerName: "Resort Côn Đảo",
    source: "Email lạnh",
    estimatedValue: 7_200_000_000,
    status: "proposal",
    assignee: "Đặng Quốc Hùng",
    createdAt: "2026-03-15",
    expectedCloseDate: "2026-05-10",
    priority: "high",
  },
  {
    id: "l7",
    code: "LD-26-04-007",
    customerName: "Văn phòng Nestle Q.7",
    source: "Khách cũ giới thiệu",
    estimatedValue: 980_000_000,
    status: "won",
    assignee: "Vũ Thu Hà",
    createdAt: "2026-02-20",
    expectedCloseDate: "2026-04-15",
    priority: "medium",
  },
  {
    id: "l8",
    code: "LD-26-04-008",
    customerName: "Showroom BMW Phú Mỹ Hưng",
    source: "Đại lý",
    estimatedValue: 1_500_000_000,
    status: "lost",
    assignee: "Trương Văn Long",
    createdAt: "2026-02-08",
    expectedCloseDate: "2026-04-01",
    priority: "low",
  },
];

// ======== QUOTATIONS ========
export const QUOTATIONS: Quotation[] = [
  {
    id: "q1",
    code: "BG/26/04/0042",
    customerName: "Vietcombank Bonday",
    totalAmount: 1_250_000_000,
    status: "approved",
    validUntil: "2026-05-30",
    createdAt: "2026-04-26",
    createdBy: "Vũ Thu Hà",
  },
  {
    id: "q2",
    code: "BG/26/04/0041",
    customerName: "Eximrs Tower",
    totalAmount: 850_000_000,
    status: "pending",
    validUntil: "2026-05-25",
    createdAt: "2026-04-22",
    createdBy: "Đặng Quốc Hùng",
  },
  {
    id: "q3",
    code: "BG/26/04/0040",
    customerName: "An Phú Gia Holdings",
    totalAmount: 2_100_000_000,
    status: "approved",
    validUntil: "2026-05-15",
    createdAt: "2026-04-18",
    createdBy: "Vũ Thu Hà",
  },
  {
    id: "q4",
    code: "BG/26/04/0039",
    customerName: "ILD Coffee VN",
    totalAmount: 320_000_000,
    status: "draft",
    validUntil: "2026-05-25",
    createdAt: "2026-04-25",
    createdBy: "Đặng Quốc Hùng",
  },
  {
    id: "q5",
    code: "BG/26/04/0038",
    customerName: "MIA Construction",
    totalAmount: 670_000_000,
    status: "rejected",
    validUntil: "2026-05-10",
    createdAt: "2026-04-12",
    createdBy: "Vũ Thu Hà",
  },
];

// ======== ACTIVITIES (for dashboard feed) ========
export const ACTIVITIES: Activity[] = [
  {
    id: "a1",
    type: "approval",
    message: "Đã duyệt đơn hàng SO/26/04/0042",
    actor: "BOD",
    timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
  {
    id: "a2",
    type: "warning",
    message: "Báo sự cố an toàn tại Macky Hotel",
    actor: "Trần Thị Bình",
    timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
  },
  {
    id: "a3",
    type: "create",
    message: "Tạo cơ hội mới với FPT Software",
    actor: "BDS Vũ Thu Hà",
    timestamp: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
  },
  {
    id: "a4",
    type: "update",
    message: "Cập nhật tiến độ dự án 92 CMT8 lên 65%",
    actor: "CCM",
    timestamp: new Date(Date.now() - 26 * 3600 * 1000).toISOString(),
  },
  {
    id: "a5",
    type: "info",
    message: "Báo giá BG/26/04/0041 chờ duyệt",
    actor: "Đặng Quốc Hùng",
    timestamp: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
  },
];

// ======== TASKS / TODO / CALENDAR ========
export type TaskPriority = "high" | "medium" | "low";
export type TaskStatus = "todo" | "doing" | "review" | "done" | "blocked";
export type TaskType =
  // Generic
  | "task"
  | "meeting"
  | "call"
  | "site-visit"
  | "deadline"
  // Construction-specific
  | "installation"   // thi công lắp đặt
  | "tc"             // T&C / chạy thử
  | "handover"       // nghiệm thu / bàn giao
  | "report"         // báo cáo tiến độ
  | "incident"       // sự cố / khắc phục
  | "material"       // vật tư / nhập kho
  // HR-specific
  | "interview"      // phỏng vấn ứng viên
  | "onboarding"     // đón nhân viên mới
  | "training"       // đào tạo
  | "contract"       // hợp đồng / ký HĐ
  | "review"         // (đã có) — dùng cho đánh giá NS
  | "payroll-task"   // tính lương
  | "leave-approval" // duyệt đơn từ
  | "anniversary";   // sinh nhật / kỉ niệm

export interface Task {
  id: string;
  title: string;
  description?: string;
  type?: TaskType;
  dueDate: string;        // YYYY-MM-DD
  dueTime?: string;       // HH:mm — không có = cả ngày
  endTime?: string;       // HH:mm — kết thúc (cuộc họp/khảo sát)
  location?: string;
  priority: TaskPriority;
  status: TaskStatus;
  progress?: number;      // 0–100
  assignee: string;
  linkedTo?: { type: "customer" | "lead" | "quotation"; code: string; label: string };
  tags?: string[];
  createdAt: string;
  completedAt?: string;
}

const today = new Date();
const todayStr = today.toISOString().split("T")[0];
const tomorrow = new Date(today.getTime() + 86400000).toISOString().split("T")[0];
const yesterday = new Date(today.getTime() - 86400000).toISOString().split("T")[0];
const dayBefore = new Date(today.getTime() - 2 * 86400000).toISOString().split("T")[0];
const nextWeek = new Date(today.getTime() + 5 * 86400000).toISOString().split("T")[0];

export const TASKS: Task[] = [
  // ======== HÔM NAY 29/04 (T4) ========
  {
    id: "t1",
    title: "Gọi điện chốt báo giá Vietcombank Bonday",
    type: "call",
    dueDate: todayStr,
    dueTime: "10:30",
    priority: "high",
    status: "doing",
    progress: 60,
    assignee: "Vũ Thu Hà",
    linkedTo: { type: "quotation", code: "BG/26/04/0042", label: "Báo giá Vietcombank" },
    tags: ["call", "deal"],
    createdAt: yesterday,
  },
  {
    id: "t2",
    title: "Gửi hồ sơ năng lực cho Saigon Pearl",
    type: "task",
    dueDate: todayStr,
    dueTime: "14:00",
    priority: "high",
    status: "doing",
    progress: 80,
    assignee: "Vũ Thu Hà",
    linkedTo: { type: "lead", code: "LD-26-04-003", label: "Saigon Pearl" },
    tags: ["email", "documents"],
    createdAt: yesterday,
  },
  {
    id: "t3",
    title: "Follow-up email An Phú Gia về phụ lục HĐ",
    type: "task",
    dueDate: todayStr,
    dueTime: "16:30",
    priority: "medium",
    status: "todo",
    progress: 0,
    assignee: "Vũ Thu Hà",
    linkedTo: { type: "customer", code: "KH-26-04-0040", label: "An Phú Gia Holdings" },
    tags: ["email"],
    createdAt: dayBefore,
  },

  // ======== T5 (30/04) ========
  {
    id: "t4",
    title: "Khảo sát công trình Marina Plaza",
    description: "Mang theo bản vẽ sơ đồ điều hòa trung tâm + camera đo nhiệt độ",
    type: "site-visit",
    dueDate: tomorrow,
    dueTime: "09:00",
    endTime: "11:30",
    location: "Tầng 12, Marina Plaza, Q.4, TP.HCM",
    priority: "high",
    status: "todo",
    progress: 20,
    assignee: "Đặng Quốc Hùng",
    linkedTo: { type: "lead", code: "LD-26-04-001", label: "Marina Plaza" },
    tags: ["meeting", "site-visit"],
    createdAt: yesterday,
  },
  {
    id: "t5",
    title: "Cập nhật pipeline tuần — báo cáo cho BDD",
    type: "deadline",
    dueDate: tomorrow,
    dueTime: "17:00",
    priority: "medium",
    status: "todo",
    progress: 30,
    assignee: "Đặng Quốc Hùng",
    tags: ["report"],
    createdAt: yesterday,
  },

  // ======== T6 (01/05) — Lễ Quốc tế lao động ========
  {
    id: "t6",
    title: "Nghỉ Lễ Quốc tế Lao động",
    type: "deadline",
    dueDate: "2026-05-01",
    priority: "low",
    status: "todo",
    progress: 0,
    assignee: "Toàn công ty",
    tags: ["holiday"],
    createdAt: yesterday,
  },

  // ======== T7 (02/05) — sự kiện user yêu cầu ========
  {
    id: "t7",
    title: "Gặp khách hàng Eximrs Tower — đàm phán giá hợp đồng",
    description:
      "Cuộc họp đàm phán cuối với CTĐ. Mục tiêu: chốt giá net + điều khoản thanh toán. Mang theo hợp đồng nháp + biểu giá chi tiết.",
    type: "meeting",
    dueDate: "2026-05-02",
    dueTime: "14:50",
    endTime: "16:30",
    location: "Eximrs Tower, Số 7 Lê Thánh Tôn, Q.1",
    priority: "high",
    status: "todo",
    progress: 40,
    assignee: "Vũ Thu Hà",
    linkedTo: { type: "lead", code: "LD-26-04-005", label: "TTTM Vincom" },
    tags: ["meeting", "negotiation"],
    createdAt: yesterday,
  },

  // ======== CN (03/05) ========
  {
    id: "t8",
    title: "Soạn proposal Resort Côn Đảo",
    type: "task",
    dueDate: "2026-05-03",
    priority: "medium",
    status: "todo",
    progress: 10,
    assignee: "Đặng Quốc Hùng",
    linkedTo: { type: "lead", code: "LD-26-04-006", label: "Resort Côn Đảo" },
    tags: ["proposal"],
    createdAt: todayStr,
  },

  // ======== TUẦN SAU (04-08/05) ========
  {
    id: "t9",
    title: "Họp BGĐ tổng kết KPI T4/2026",
    type: "meeting",
    dueDate: "2026-05-05",
    dueTime: "08:30",
    endTime: "10:00",
    location: "Phòng họp BGĐ, Trụ sở Greenmark",
    priority: "high",
    status: "todo",
    progress: 50,
    assignee: "Vũ Thu Hà",
    tags: ["meeting", "kpi", "review"],
    createdAt: todayStr,
  },
  {
    id: "t10",
    title: "Gọi xác nhận lịch hẹn FPT Software",
    type: "call",
    dueDate: "2026-05-05",
    dueTime: "11:00",
    priority: "medium",
    status: "todo",
    progress: 0,
    assignee: "Trương Văn Long",
    linkedTo: { type: "customer", code: "KH-26-04-0037", label: "FPT Software" },
    tags: ["call"],
    createdAt: todayStr,
  },
  {
    id: "t11",
    title: "Khảo sát site Pepsico — Long An",
    description: "Khảo sát thực địa nhà máy SX, đo dải lạnh kho hàng",
    type: "site-visit",
    dueDate: "2026-05-06",
    dueTime: "08:00",
    endTime: "13:00",
    location: "KCN Long An, Bến Lức",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Trương Văn Long",
    linkedTo: { type: "lead", code: "LD-26-04-004", label: "Xưởng SX Pepsico" },
    tags: ["site-visit", "industrial"],
    createdAt: todayStr,
  },
  {
    id: "t12",
    title: "Deadline nộp HSDT Resort Côn Đảo",
    type: "deadline",
    dueDate: "2026-05-08",
    dueTime: "17:00",
    priority: "high",
    status: "todo",
    progress: 25,
    assignee: "Đặng Quốc Hùng",
    linkedTo: { type: "lead", code: "LD-26-04-006", label: "Resort Côn Đảo" },
    tags: ["deadline", "tender"],
    createdAt: yesterday,
  },

  // ======== TUẦN SAU NỮA (11-15/05) ========
  {
    id: "t13",
    title: "Trình bày phương án Kỹ thuật cho Marina Plaza",
    type: "meeting",
    dueDate: "2026-05-12",
    dueTime: "14:00",
    endTime: "16:00",
    location: "Văn phòng Greenmark",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Đặng Quốc Hùng",
    linkedTo: { type: "lead", code: "LD-26-04-001", label: "Marina Plaza" },
    tags: ["presentation"],
    createdAt: todayStr,
  },
  {
    id: "t14",
    title: "Gặp đối tác NCC máy lạnh Daikin",
    type: "meeting",
    dueDate: "2026-05-14",
    dueTime: "10:00",
    endTime: "11:30",
    location: "Showroom Daikin, Q.7",
    priority: "medium",
    status: "todo",
    progress: 0,
    assignee: "Trương Văn Long",
    tags: ["supplier"],
    createdAt: todayStr,
  },

  // ======== CUỐI THÁNG 5 (sự kiện lớn) ========
  {
    id: "t15",
    title: "Hội thảo MEP Vietnam 2026",
    description: "Sự kiện lớn ngành cơ điện lạnh — cơ hội networking",
    type: "meeting",
    dueDate: "2026-05-20",
    dueTime: "08:00",
    endTime: "17:00",
    location: "SECC, Q.7, TP.HCM",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Vũ Thu Hà",
    tags: ["event", "networking"],
    createdAt: todayStr,
  },
  {
    id: "t16",
    title: "Deadline báo giá tổng hợp T5",
    type: "deadline",
    dueDate: "2026-05-31",
    dueTime: "17:00",
    priority: "medium",
    status: "todo",
    progress: 0,
    assignee: "Đặng Quốc Hùng",
    tags: ["deadline", "report"],
    createdAt: todayStr,
  },

  // ======== QUÁ HẠN ========
  {
    id: "t17",
    title: "Soạn báo giá ILD Coffee — chi nhánh mới Q.7",
    type: "task",
    dueDate: dayBefore,
    dueTime: "17:00",
    priority: "high",
    status: "doing",
    progress: 70,
    assignee: "Đặng Quốc Hùng",
    linkedTo: { type: "customer", code: "KH-26-04-0039", label: "ILD Coffee VN" },
    tags: ["overdue", "quotation"],
    createdAt: dayBefore,
  },

  // ======== ĐÃ XONG ========
  {
    id: "t18",
    title: "Đã ký HĐ Nestle Q.7 — chuyển sang phòng dự án",
    type: "task",
    dueDate: yesterday,
    priority: "medium",
    status: "done",
    progress: 100,
    assignee: "Vũ Thu Hà",
    linkedTo: { type: "lead", code: "LD-26-04-007", label: "Nestle Q.7" },
    tags: ["contract", "won"],
    createdAt: dayBefore,
    completedAt: yesterday,
  },

  // ======== THÁNG 6 — preview cho Year View ========
  {
    id: "t19",
    title: "Bàn giao công trình Vietcombank Bonday giai đoạn 1",
    type: "deadline",
    dueDate: "2026-06-15",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "PM",
    tags: ["milestone"],
    createdAt: todayStr,
  },
  {
    id: "t20",
    title: "Hội nghị khách hàng Greenmark 2026",
    type: "meeting",
    dueDate: "2026-07-10",
    dueTime: "09:00",
    endTime: "17:00",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "BDD",
    tags: ["event", "annual"],
    createdAt: todayStr,
  },
];

// ======== SPARKLINE DATA — 7 ngày gần nhất cho mỗi KPI ========
export const SPARKLINE_DATA = {
  customers: [4, 5, 4, 6, 5, 7, 6],          // số KH active mỗi ngày
  pipeline: [18, 19, 20, 21, 22, 22, 23],    // pipeline count
  won: [3, 3, 4, 4, 5, 5, 6],                // số deal trúng
  quotations: [2, 3, 3, 2, 4, 5, 5],         // báo giá tạo mới
};

// ======== DASHBOARD — Department performance ========
export const DEPARTMENT_PERFORMANCE = [
  {
    name: "Kinh doanh",
    revenue: 12_450_000_000,
    target: 12_000_000_000,
    color: "#16A34A",
  },
  {
    name: "Construction",
    revenue: 8_200_000_000,
    target: 9_000_000_000,
    color: "#F97316",
  },
  {
    name: "T&C",
    revenue: 3_500_000_000,
    target: 3_000_000_000,
    color: "#22C55E",
  },
  {
    name: "Bảo trì",
    revenue: 2_100_000_000,
    target: 2_000_000_000,
    color: "#0EA5E9",
  },
  {
    name: "Mua hàng",
    revenue: 800_000_000,
    target: 1_000_000_000,
    color: "#A855F7",
  },
];

// ======== Revenue vs Cost vs Profit (đơn vị: tỷ VND) ========
export const REVENUE_COST_TIMELINE = [
  { month: "T11/25", revenue: 8.2, cost: 6.5, profit: 1.7, margin: 20.7 },
  { month: "T12/25", revenue: 9.5, cost: 7.2, profit: 2.3, margin: 24.2 },
  { month: "T1/26", revenue: 7.8, cost: 6.1, profit: 1.7, margin: 21.8 },
  { month: "T2/26", revenue: 11.1, cost: 8.5, profit: 2.6, margin: 23.4 },
  { month: "T3/26", revenue: 11.08, cost: 8.3, profit: 2.78, margin: 25.1 },
  { month: "T4/26", revenue: 12.45, cost: 9.1, profit: 3.35, margin: 26.9 },
];

// ======== Project status (toàn bộ dự án) ========
export const PROJECT_STATUS_DIST = [
  { status: "Đang thi công", count: 7, color: "#F97316" },
  { status: "Đang T&C", count: 3, color: "#22C55E" },
  { status: "Đang bảo trì", count: 5, color: "#0EA5E9" },
  { status: "Đấu thầu", count: 4, color: "#A855F7" },
  { status: "Đã bàn giao", count: 12, color: "#16A34A" },
];

// ======== Headcount trend ========
export const HEADCOUNT_TREND = [
  { month: "T11/25", office: 35, site: 80 },
  { month: "T12/25", office: 36, site: 85 },
  { month: "T1/26", office: 38, site: 92 },
  { month: "T2/26", office: 40, site: 98 },
  { month: "T3/26", office: 42, site: 102 },
  { month: "T4/26", office: 44, site: 108 },
];

// ======== Top performers ========
export interface Performer {
  name: string;
  role: string;
  department: string;
  metric: string;
  metricValue: string;
  score: number;
  delta: string;
  positive: boolean;
}

export const TOP_PERFORMERS: Performer[] = [
  {
    name: "Vũ Thu Hà",
    role: "BDS",
    department: "Kinh doanh",
    metric: "Doanh số T4",
    metricValue: "4,2 tỷ ₫",
    score: 98,
    delta: "+24%",
    positive: true,
  },
  {
    name: "Đặng Quốc Hùng",
    role: "PM",
    department: "Dự án",
    metric: "Tiến độ TB",
    metricValue: "92%",
    score: 92,
    delta: "+8%",
    positive: true,
  },
  {
    name: "Trần Thị Bình",
    role: "Kế toán trưởng",
    department: "Kế toán",
    metric: "Đối chiếu",
    metricValue: "100%",
    score: 88,
    delta: "đúng hạn",
    positive: true,
  },
  {
    name: "Nguyễn Văn An",
    role: "Kỹ sư XD",
    department: "Kỹ thuật",
    metric: "Hoàn thành",
    metricValue: "5 hạng mục",
    score: 85,
    delta: "+2",
    positive: true,
  },
  {
    name: "Lê Hoàng Cường",
    role: "Trưởng phòng",
    department: "Mua hàng",
    metric: "Tiết kiệm",
    metricValue: "8,5%",
    score: 82,
    delta: "+3,2%",
    positive: true,
  },
];

// ======== Module health (cho dashboard CEO) ========
export const MODULE_HEALTH = [
  {
    id: "kinh-doanh",
    primary: { label: "Cơ hội mở", value: 23 },
    secondary: { label: "Pipeline", value: "31,8 tỷ ₫" },
    score: 92,
    trend: "+12%",
    status: "excellent" as const,
  },
  {
    id: "construction",
    primary: { label: "Dự án chạy", value: 7 },
    secondary: { label: "Tiến độ TB", value: "65%" },
    score: 78,
    trend: "+5%",
    status: "good" as const,
  },
  {
    id: "hr",
    primary: { label: "Nhân sự", value: 152 },
    secondary: { label: "Tăng tháng", value: "+8" },
    score: 88,
    trend: "+5%",
    status: "good" as const,
  },
  {
    id: "hse",
    primary: { label: "Sự cố T4", value: 2 },
    secondary: { label: "Cải thiện", value: "-71%" },
    score: 95,
    trend: "+15%",
    status: "excellent" as const,
  },
  {
    id: "social",
    primary: { label: "Bài đăng", value: 47 },
    secondary: { label: "Tương tác", value: "1,2k" },
    score: 72,
    trend: "+18%",
    status: "good" as const,
  },
];

// ======== HOME FEED — Facebook-style posts ========
export interface FeedPost {
  id: string;
  authorOrg: string;
  authorOrgInitials: string;
  authorOrgColor: string;
  audience: string;
  time: string;
  title: string;
  content: string;
  images?: number;
  reactions: { likes: number; comments: number; views: number };
  bookmarked?: boolean;
}

export const FEED_POSTS: FeedPost[] = [
  {
    id: "fp1",
    authorOrg: "APG - HR",
    authorOrgInitials: "AH",
    authorOrgColor: "#DC2626",
    audience: "Tất cả nhân viên",
    time: "Hôm nay, 08:30",
    title: 'Talk show "Đội ngũ có động lực mạnh mẽ"',
    content:
      'Vừa qua, buổi Talk show "Đội ngũ có động lực mạnh mẽ" do anh Phan Thế Hoàng - Chủ tịch HĐQT chia sẻ đã được diễn ra tại Văn phòng Công ty An Phú Gia. "Đội ngũ có động lực mạnh mẽ" là bài giảng xoay quanh cấu tạo của một đội ngũ có động lực mạnh mẽ và làm sao để duy trì được tinh thần làm việc của các thành viên trong đội.',
    images: 8,
    reactions: { likes: 100, comments: 2, views: 20 },
    bookmarked: true,
  },
  {
    id: "fp2",
    authorOrg: "GME - Engineering",
    authorOrgInitials: "GM",
    authorOrgColor: "#16A34A",
    audience: "Phòng Kỹ thuật",
    time: "Hôm qua, 16:45",
    title: "Chia sẻ kinh nghiệm thi công VRV cho khách sạn 5 sao",
    content:
      "Đợt thi công hệ thống VRV cho dự án Saigon Pearl đã thành công tốt đẹp. Đội kỹ thuật đã có buổi tổng kết các kinh nghiệm: tối ưu vị trí dàn nóng, đường ống đồng, balancing test & commissioning. Tài liệu đã được lưu trên hệ thống Quản lý Tài liệu — phòng kỹ thuật vui lòng tham khảo.",
    images: 4,
    reactions: { likes: 87, comments: 14, views: 156 },
  },
  {
    id: "fp3",
    authorOrg: "BOD",
    authorOrgInitials: "BD",
    authorOrgColor: "#0EA5E9",
    audience: "Tất cả nhân viên",
    time: "2 ngày trước",
    title: "🎉 Thông báo doanh thu T4/2026 vượt target",
    content:
      "Đội Kinh doanh đã chốt 7 deal trị giá 12,45 tỷ ₫ — vượt target tháng 4 thêm 3,8%. Cảm ơn toàn thể đội ngũ đã nỗ lực. BGĐ sẽ có quà tri ân vào buổi tổng kết Q2 sắp tới.",
    images: 0,
    reactions: { likes: 234, comments: 45, views: 890 },
  },
];

// ======== HOME — Notifications panel ========
export interface HomeNotification {
  id: string;
  authorName: string;
  authorRole: string;
  title: string;
  reactions: { likes: number; comments: number; views: number };
}

export const HOME_NOTIFICATIONS: HomeNotification[] = [
  {
    id: "hn1",
    authorName: "Nguyễn Hoàng Trinh",
    authorRole: "Marketing Executive",
    title:
      "ISO - Thông báo ban hành - THAY ĐỔI NỘI DUNG CỦA TRỆNH Trên thực tế, việc chèn bất kỳ...",
    reactions: { likes: 100, comments: 2, views: 20 },
  },
  {
    id: "hn2",
    authorName: "Trần Thị Bình",
    authorRole: "Kế toán trưởng",
    title:
      "Báo cáo dòng tiền tháng 4 đã sẵn sàng — vui lòng xem qua trước cuộc họp BGĐ thứ 6.",
    reactions: { likes: 23, comments: 4, views: 67 },
  },
];

// ======== HOME — Popular posts ========
export interface PopularPost {
  id: string;
  preview: string;
  title: string;
  description: string;
  reactions: { likes: number; comments: number; views: number };
}

export const POPULAR_POSTS: PopularPost[] = [
  {
    id: "pp1",
    preview: "meeting",
    title: "Chia sẻ động lực cho nhân viên thế hệ mới",
    description:
      'Vừa qua, buổi Talk show "Đội ngũ có động lực mạnh mẽ" do anh Phan Thế Hoàng - Xem t...',
    reactions: { likes: 128, comments: 7, views: 0 },
  },
  {
    id: "pp2",
    preview: "celebration",
    title: "Chia sẻ động lực cho nhân viên thế hệ...",
    description:
      'Vừa qua, buổi Talk show "Đội ngũ có động lực mạnh mẽ" do anh Phan Thế Hoàng - Xem t...',
    reactions: { likes: 128, comments: 2, views: 0 },
  },
];

// ======== SOCIAL — Groups / Cộng đồng ========
export interface SocialGroup {
  id: string;
  name: string;
  description: string;
  members: number;
  posts: number;
  category: string;
  privacy: "public" | "private";
  cover: string; // gradient name
  joined: boolean;
  newPosts?: number;
}

export const SOCIAL_GROUPS: SocialGroup[] = [
  {
    id: "g1",
    name: "Đội Kinh doanh Greenmark",
    description:
      "Cộng đồng nội bộ phòng Kinh doanh — chia sẻ deal, kinh nghiệm bán hàng, cập nhật pipeline tuần.",
    members: 12,
    posts: 287,
    category: "Phòng ban",
    privacy: "private",
    cover: "green",
    joined: true,
    newPosts: 3,
  },
  {
    id: "g2",
    name: "Kỹ thuật Cơ điện lạnh",
    description:
      "Diễn đàn kỹ thuật MEP — VRV, chiller, BMS. Trao đổi đề bài thi công, hỏi đáp tài liệu kỹ thuật.",
    members: 28,
    posts: 412,
    category: "Chuyên môn",
    privacy: "public",
    cover: "orange",
    joined: true,
    newPosts: 7,
  },
  {
    id: "g3",
    name: "An toàn lao động & HSE",
    description:
      "Cập nhật tiêu chuẩn HSE, sự cố ghi nhận, tài liệu đào tạo PPE và quy định an toàn công trường.",
    members: 45,
    posts: 156,
    category: "An toàn",
    privacy: "public",
    cover: "red",
    joined: true,
  },
  {
    id: "g4",
    name: "Lifelong learning Greenmark",
    description:
      "Chia sẻ khóa học, sách, podcast hay. Đầu tư bản thân — cùng nhau tiến bộ.",
    members: 87,
    posts: 234,
    category: "Phát triển",
    privacy: "public",
    cover: "purple",
    joined: false,
  },
  {
    id: "g5",
    name: "Chạy bộ & Thể thao",
    description:
      "Group chạy bộ buổi sáng, bóng đá thứ 7, gym. Sống khỏe — làm việc tốt.",
    members: 56,
    posts: 178,
    category: "Sở thích",
    privacy: "public",
    cover: "blue",
    joined: false,
  },
  {
    id: "g6",
    name: "Foodie Saigon",
    description:
      "Review quán ăn ngon Q.1, Q.3, Q.7. Lunch buddies, group ăn trưa cùng phòng.",
    members: 102,
    posts: 567,
    category: "Sở thích",
    privacy: "public",
    cover: "amber",
    joined: true,
    newPosts: 12,
  },
  {
    id: "g7",
    name: "BGĐ Townhall",
    description:
      "Kênh thông báo chính thức từ Ban Giám đốc — chỉ admin được đăng, mọi người xem & like.",
    members: 152,
    posts: 67,
    category: "Chính thức",
    privacy: "public",
    cover: "gold",
    joined: true,
  },
  {
    id: "g8",
    name: "Marketing & Branding",
    description:
      "Phòng Marketing — campaign, content lịch, brand guidelines, tài liệu thiết kế.",
    members: 8,
    posts: 89,
    category: "Phòng ban",
    privacy: "private",
    cover: "pink",
    joined: false,
  },
];

// ======== SOCIAL — Friends / Colleagues ========
export interface SocialFriend {
  id: string;
  name: string;
  role: string;
  department: string;
  status: "online" | "busy" | "away" | "offline";
  mutualGroups?: number;
}

export const SOCIAL_FRIENDS: SocialFriend[] = [
  { id: "f1", name: "Nguyễn Văn An", role: "Kỹ sư XD", department: "Kỹ thuật", status: "online", mutualGroups: 4 },
  { id: "f2", name: "Trần Thị Bình", role: "Kế toán trưởng", department: "Kế toán", status: "online", mutualGroups: 2 },
  { id: "f3", name: "Lê Hoàng Cường", role: "Trưởng phòng Mua hàng", department: "Mua hàng", status: "busy", mutualGroups: 3 },
  { id: "f4", name: "Phạm Thị Dung", role: "Chuyên viên HR", department: "Nhân sự", status: "online", mutualGroups: 5 },
  { id: "f5", name: "Hoàng Minh Đức", role: "Kỹ sư giám sát", department: "Kỹ thuật", status: "away", mutualGroups: 4 },
  { id: "f6", name: "Vũ Thu Hà", role: "BDS · Kinh doanh", department: "Kinh doanh", status: "online", mutualGroups: 3 },
  { id: "f7", name: "Đặng Quốc Hùng", role: "PM", department: "Dự án", status: "online", mutualGroups: 6 },
  { id: "f8", name: "Trương Văn Long", role: "Nhân viên KD", department: "Kinh doanh", status: "offline", mutualGroups: 2 },
];

// ======== SOCIAL — Personal profile data ========
export const PROFILE_INFO = {
  intro: "Marketing Executive tại Greenmark Engineering. Đam mê content, branding và growth. ☕ + 📚 + 💪",
  joinedDate: "Tham gia từ Tháng 8/2024",
  birthday: "Sinh nhật 15/03",
  city: "TP. Hồ Chí Minh",
  email: "phu.vt@greenmark.vn",
  phone: "0901 234 567",
  skills: ["Marketing", "Content", "Branding", "Excel", "Google Analytics", "Photoshop"],
  achievements: [
    { icon: "🏆", title: "Top performer Q2/2026", description: "Đội Kinh doanh xuất sắc" },
    { icon: "⭐", title: "Đạt KPI 12 tháng liên tục", description: "Từ T5/2025 đến nay" },
    { icon: "🎯", title: "Chốt thành công deal 5 tỷ ₫", description: "Vietcombank Bonday" },
  ],
};

export const PROFILE_POSTS = [
  {
    id: "pp1",
    time: "Hôm nay, 09:30",
    content:
      "Vừa hoàn thành buổi training nội bộ về 'Customer-centric selling'. Cảm ơn anh chị đã tham gia! Tài liệu mình đã upload lên group Kinh doanh.",
    likes: 47,
    comments: 8,
  },
  {
    id: "pp2",
    time: "3 ngày trước",
    content:
      "Cuối tuần đi chạy 10km cùng nhóm Greenmark Runners 🏃‍♂️ Cảm giác nhẹ nhàng cả người. Ai muốn join thứ 7 này không?",
    likes: 89,
    comments: 23,
  },
  {
    id: "pp3",
    time: "1 tuần trước",
    content:
      "📚 Vừa đọc xong 'Atomic Habits' — recommend cho ai muốn xây thói quen làm việc hiệu quả. Có ai đọc rồi không, mình muốn discuss.",
    likes: 56,
    comments: 14,
  },
];

export const SOCIAL_MESSAGES = [
  {
    id: "m1",
    name: "Vũ Thu Hà",
    last: "Anh ơi, tài liệu báo giá Vietcombank em gửi rồi ạ 😊",
    time: "2 phút",
    unread: 2,
    online: true,
  },
  {
    id: "m2",
    name: "Đội Kinh doanh Greenmark",
    last: "Đặng Quốc Hùng: Tuần sau họp pipeline lúc nào?",
    time: "30 phút",
    unread: 5,
    online: false,
    isGroup: true,
  },
  {
    id: "m3",
    name: "Trần Thị Bình",
    last: "Em đã chuyển khoản nha anh, check hộ em",
    time: "1 giờ",
    unread: 0,
    online: true,
  },
  {
    id: "m4",
    name: "BGĐ Townhall",
    last: "Phan Thế Hoàng: Cảm ơn cả team",
    time: "Hôm qua",
    unread: 0,
    online: false,
    isGroup: true,
  },
  {
    id: "m5",
    name: "Hoàng Minh Đức",
    last: "Bạn: Ok bro, gặp ngày mai nhé 👍",
    time: "2 ngày",
    unread: 0,
    online: false,
  },
];

// ======== ADMIN — Users / Roles / Audit ========

export type AdminUserStatus = "active" | "inactive" | "pending" | "blocked";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: AdminUserStatus;
  lastLogin: string;
  createdAt: string;
  twoFA: boolean;
}

export const ADMIN_USERS: AdminUser[] = [
  {
    id: "u-001",
    name: "Phan Thế Hoàng",
    email: "hoang.pt@greenmark.vn",
    phone: "0901 111 001",
    role: "BOD",
    department: "Ban Giám đốc",
    status: "active",
    lastLogin: "Vừa xong",
    createdAt: "2020-01-15",
    twoFA: true,
  },
  {
    id: "u-002",
    name: "Võ Tấn Phú",
    email: "phu.vt@greenmark.vn",
    phone: "0901 234 567",
    role: "BDD",
    department: "Kinh doanh",
    status: "active",
    lastLogin: "2 phút trước",
    createdAt: "2024-08-15",
    twoFA: true,
  },
  {
    id: "u-003",
    name: "Đặng Quốc Hùng",
    email: "hung.dq@greenmark.vn",
    phone: "0901 234 568",
    role: "PM",
    department: "Dự án",
    status: "active",
    lastLogin: "30 phút trước",
    createdAt: "2022-03-20",
    twoFA: true,
  },
  {
    id: "u-004",
    name: "Nguyễn Văn An",
    email: "an.nv@greenmark.vn",
    phone: "0901 234 569",
    role: "PM",
    department: "Dự án",
    status: "active",
    lastLogin: "1 giờ trước",
    createdAt: "2021-06-10",
    twoFA: false,
  },
  {
    id: "u-005",
    name: "Trần Thị Bình",
    email: "binh.tt@greenmark.vn",
    phone: "0901 234 570",
    role: "ACC",
    department: "Kế toán",
    status: "active",
    lastLogin: "2 giờ trước",
    createdAt: "2020-09-01",
    twoFA: true,
  },
  {
    id: "u-006",
    name: "Vũ Thu Hà",
    email: "ha.vt@greenmark.vn",
    phone: "0901 234 571",
    role: "BDS",
    department: "Kinh doanh",
    status: "active",
    lastLogin: "15 phút trước",
    createdAt: "2023-04-12",
    twoFA: true,
  },
  {
    id: "u-007",
    name: "Lê Hoàng Cường",
    email: "cuong.lh@greenmark.vn",
    phone: "0901 234 572",
    role: "PUM",
    department: "Mua hàng",
    status: "active",
    lastLogin: "Hôm qua",
    createdAt: "2022-11-08",
    twoFA: false,
  },
  {
    id: "u-008",
    name: "Phạm Thị Dung",
    email: "dung.pt@greenmark.vn",
    phone: "0901 234 573",
    role: "HRS",
    department: "Nhân sự",
    status: "active",
    lastLogin: "3 giờ trước",
    createdAt: "2023-08-15",
    twoFA: true,
  },
  {
    id: "u-009",
    name: "Hoàng Minh Đức",
    email: "duc.hm@greenmark.vn",
    phone: "0901 234 574",
    role: "PM",
    department: "Dự án",
    status: "active",
    lastLogin: "5 phút trước",
    createdAt: "2021-12-01",
    twoFA: true,
  },
  {
    id: "u-010",
    name: "Trương Văn Long",
    email: "long.tv@greenmark.vn",
    phone: "0901 234 575",
    role: "BDS",
    department: "Kinh doanh",
    status: "active",
    lastLogin: "Hôm qua",
    createdAt: "2024-02-20",
    twoFA: false,
  },
  {
    id: "u-011",
    name: "Nguyễn Thị Lan",
    email: "lan.nt@greenmark.vn",
    phone: "0901 234 576",
    role: "HRS",
    department: "Nhân sự",
    status: "pending",
    lastLogin: "Chưa đăng nhập",
    createdAt: "2026-05-08",
    twoFA: false,
  },
  {
    id: "u-012",
    name: "Bùi Quốc Tuấn",
    email: "tuan.bq@greenmark.vn",
    phone: "0901 234 577",
    role: "SUPVR",
    department: "Dự án",
    status: "inactive",
    lastLogin: "2 tuần trước",
    createdAt: "2022-07-15",
    twoFA: false,
  },
  {
    id: "u-013",
    name: "Đỗ Văn Hùng",
    email: "hung.dv@greenmark.vn",
    phone: "0901 234 578",
    role: "BDS",
    department: "Kinh doanh",
    status: "blocked",
    lastLogin: "1 tháng trước",
    createdAt: "2023-09-01",
    twoFA: false,
  },
];

export interface AdminRole {
  id: string;
  code: string;
  name: string;
  description: string;
  members: number;
  permissions: number;
  color: string;
  level: number;
}

export const ADMIN_ROLES: AdminRole[] = [
  {
    id: "r-bod",
    code: "BOD",
    name: "Ban Giám đốc",
    description: "Quyền cao nhất — quyết định chiến lược, phê duyệt mọi hồ sơ",
    members: 3,
    permissions: 87,
    color: "#DC2626",
    level: 1,
  },
  {
    id: "r-gdd",
    code: "GDD",
    name: "Giám đốc",
    description: "Quản lý điều hành hằng ngày, phê duyệt cấp 2",
    members: 5,
    permissions: 72,
    color: "#F97316",
    level: 2,
  },
  {
    id: "r-bdd",
    code: "BDD",
    name: "Giám đốc Kinh doanh",
    description: "Quản lý đội Kinh doanh, KPI, pipeline",
    members: 1,
    permissions: 45,
    color: "#16A34A",
    level: 3,
  },
  {
    id: "r-acc",
    code: "ACC",
    name: "Kế toán trưởng",
    description: "Phê duyệt chứng từ kế toán, báo cáo tài chính",
    members: 1,
    permissions: 38,
    color: "#0EA5E9",
    level: 3,
  },
  {
    id: "r-pm",
    code: "PM",
    name: "Project Manager",
    description: "Quản lý dự án thi công, tiến độ, nhân lực site",
    members: 4,
    permissions: 35,
    color: "#A855F7",
    level: 4,
  },
  {
    id: "r-bds",
    code: "BDS",
    name: "Business Dev Staff",
    description: "Tiếp cận khách hàng, lập báo giá, follow-up",
    members: 8,
    permissions: 22,
    color: "#22C55E",
    level: 5,
  },
  {
    id: "r-hrs",
    code: "HRS",
    name: "HR Staff",
    description: "Quản lý hồ sơ nhân viên, chấm công, lương",
    members: 4,
    permissions: 28,
    color: "#EC4899",
    level: 5,
  },
  {
    id: "r-supvr",
    code: "SUPVR",
    name: "Site Supervisor",
    description: "Giám sát công trường, báo cáo tiến độ hằng ngày",
    members: 12,
    permissions: 18,
    color: "#FCD34D",
    level: 6,
  },
];

export interface AdminAuditEvent {
  id: string;
  actor: string;
  actorRole: string;
  action: string;
  target?: string;
  ip: string;
  timestamp: string;
  severity: "info" | "warning" | "critical";
  category: "auth" | "data" | "permission" | "system";
}

export const ADMIN_AUDIT: AdminAuditEvent[] = [
  {
    id: "ae-1",
    actor: "Phan Thế Hoàng",
    actorRole: "BOD",
    action: "Đăng nhập thành công",
    ip: "171.245.10.42",
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    severity: "info",
    category: "auth",
  },
  {
    id: "ae-2",
    actor: "Trần Thị Bình",
    actorRole: "ACC",
    action: "Xuất báo cáo tài chính T4/2026",
    target: "Báo cáo P&L · 2.4 MB",
    ip: "171.245.10.43",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    severity: "info",
    category: "data",
  },
  {
    id: "ae-3",
    actor: "Hệ thống",
    actorRole: "System",
    action: "Đăng nhập thất bại — sai mật khẩu 3 lần",
    target: "user: tuan.bq@greenmark.vn",
    ip: "113.161.5.78",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    severity: "critical",
    category: "auth",
  },
  {
    id: "ae-4",
    actor: "Phạm Thị Dung",
    actorRole: "HRS",
    action: "Thêm nhân viên mới",
    target: "Nguyễn Thị Lan (HRS)",
    ip: "171.245.10.55",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    severity: "info",
    category: "data",
  },
  {
    id: "ae-5",
    actor: "Phan Thế Hoàng",
    actorRole: "BOD",
    action: "Cấp quyền truy cập Báo cáo BOD",
    target: "Vai trò: GDD",
    ip: "171.245.10.42",
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    severity: "warning",
    category: "permission",
  },
  {
    id: "ae-6",
    actor: "Hệ thống",
    actorRole: "System",
    action: "Backup database hoàn tất",
    target: "backup_2026_05_11.dump · 1.2 GB",
    ip: "internal",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    severity: "info",
    category: "system",
  },
  {
    id: "ae-7",
    actor: "Đỗ Văn Hùng",
    actorRole: "BDS",
    action: "Tài khoản bị khóa do nhiều lần đăng nhập sai",
    ip: "113.161.5.78",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    severity: "critical",
    category: "auth",
  },
  {
    id: "ae-8",
    actor: "Vũ Thu Hà",
    actorRole: "BDS",
    action: "Tạo báo giá BG/26/04/0042",
    target: "Vietcombank Bonday · 1.25 tỷ ₫",
    ip: "171.245.10.61",
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    severity: "info",
    category: "data",
  },
  {
    id: "ae-9",
    actor: "Hệ thống",
    actorRole: "System",
    action: "Cập nhật version 1.0.5 thành công",
    target: "deploy build #2487",
    ip: "internal",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    severity: "info",
    category: "system",
  },
  {
    id: "ae-10",
    actor: "Đặng Quốc Hùng",
    actorRole: "PM",
    action: "Sửa quyền role PM (thêm: xem dashboard BOD)",
    target: "Role: PM",
    ip: "171.245.10.48",
    timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    severity: "warning",
    category: "permission",
  },
];

// Daily active users (14 ngày)
export const ADMIN_DAU = [
  { day: "T2 28/4", dau: 78 },
  { day: "T3 29/4", dau: 84 },
  { day: "T4 30/4", dau: 81 },
  { day: "T5 1/5", dau: 42 },  // nghỉ lễ
  { day: "T6 2/5", dau: 48 },
  { day: "T7 3/5", dau: 21 },
  { day: "CN 4/5", dau: 18 },
  { day: "T2 5/5", dau: 92 },
  { day: "T3 6/5", dau: 95 },
  { day: "T4 7/5", dau: 88 },
  { day: "T5 8/5", dau: 91 },
  { day: "T6 9/5", dau: 87 },
  { day: "T7 10/5", dau: 32 },
  { day: "CN 11/5", dau: 24 },
];

export const ADMIN_SYSTEM = {
  uptime: "99.97%",
  uptimeDays: 47,
  version: "1.0.5",
  buildId: "#2487",
  deployedAt: "10/05/2026 03:22",
  apiLatency: 142,
  dbConnections: 23,
  dbConnectionsMax: 100,
  storageUsed: 312,
  storageMax: 1024,
  emailsToday: 487,
  emailsQuota: 5000,
};

// ======== Cross-module activities cho dashboard ========
export const DASHBOARD_ACTIVITIES = [
  {
    id: "act-d1",
    type: "approval" as const,
    actor: "BOD",
    message: "đã duyệt đơn hàng SO/26/04/0042 trị giá 1,25 tỷ ₫",
    module: "Kinh doanh",
    moduleColor: "#16A34A",
    timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
  {
    id: "act-d2",
    type: "warning" as const,
    actor: "Trần Thị Bình",
    message: "báo sự cố an toàn nhỏ tại Macky Hotel — đã xử lý",
    module: "HSE",
    moduleColor: "#EF4444",
    timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
  },
  {
    id: "act-d3",
    type: "milestone" as const,
    actor: "Đặng Quốc Hùng",
    message: "hoàn thành giai đoạn 1 dự án 92 CMT8 (đạt 65% kế hoạch)",
    module: "Construction",
    moduleColor: "#F97316",
    timestamp: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
  },
  {
    id: "act-d4",
    type: "create" as const,
    actor: "BDS Vũ Thu Hà",
    message: "tạo cơ hội mới với FPT Software ước 2,8 tỷ ₫",
    module: "Kinh doanh",
    moduleColor: "#16A34A",
    timestamp: new Date(Date.now() - 16 * 3600 * 1000).toISOString(),
  },
  {
    id: "act-d5",
    type: "info" as const,
    actor: "HRM",
    message: "tuyển thành công 3 kỹ sư cơ điện cho dự án Saigon Pearl",
    module: "Nhân sự",
    moduleColor: "#3B82F6",
    timestamp: new Date(Date.now() - 26 * 3600 * 1000).toISOString(),
  },
  {
    id: "act-d6",
    type: "update" as const,
    actor: "PM",
    message: "cập nhật BOM dự án Eximrs Tower (8 vật tư mới)",
    module: "Construction",
    moduleColor: "#F97316",
    timestamp: new Date(Date.now() - 30 * 3600 * 1000).toISOString(),
  },
];

// ======== CONSTRUCTION — Projects ========
export interface ConstructionProject {
  id: string;
  code: string;
  name: string;
  customer: string;
  pm: string;
  status: "bidding" | "construction" | "tc" | "maintenance" | "done";
  value: number;
  cost: number;
  progress: number;
  startDate: string;
  endDate: string;
  location: string;
  type: "tower" | "office" | "factory" | "hotel" | "retail";
  riskLevel?: "low" | "medium" | "high";
}

export const CONSTRUCTION_PROJECTS: ConstructionProject[] = [
  {
    id: "p1",
    code: "PR/26/04/0042",
    name: "Vietcombank Bonday — VRV trung tâm",
    customer: "Vietcombank Bonday",
    pm: "Đặng Quốc Hùng",
    status: "construction",
    value: 12_500_000_000,
    cost: 9_100_000_000,
    progress: 65,
    startDate: "2026-01-15",
    endDate: "2026-09-30",
    location: "Q.1, TP.HCM",
    type: "tower",
    riskLevel: "low",
  },
  {
    id: "p2",
    code: "PR/26/03/0041",
    name: "Eximrs Tower — Hệ thống chiller",
    customer: "Eximrs Tower",
    pm: "Hoàng Minh Đức",
    status: "construction",
    value: 14_200_000_000,
    cost: 11_500_000_000,
    progress: 42,
    startDate: "2026-02-20",
    endDate: "2026-12-15",
    location: "Q.1, TP.HCM",
    type: "tower",
    riskLevel: "medium",
  },
  {
    id: "p3",
    code: "PR/26/03/0040",
    name: "92 CMT8 — On Plaza",
    customer: "An Phú Gia Holdings",
    pm: "Nguyễn Văn An",
    status: "tc",
    value: 18_000_000_000,
    cost: 13_200_000_000,
    progress: 88,
    startDate: "2025-09-01",
    endDate: "2026-06-30",
    location: "Q.3, TP.HCM",
    type: "office",
    riskLevel: "low",
  },
  {
    id: "p4",
    code: "PR/26/02/0039",
    name: "ILD Coffee — Chi nhánh Q.7",
    customer: "ILD Coffee Việt Nam",
    pm: "Trương Văn Long",
    status: "construction",
    value: 1_100_000_000,
    cost: 820_000_000,
    progress: 75,
    startDate: "2026-01-01",
    endDate: "2026-05-15",
    location: "Q.7, TP.HCM",
    type: "retail",
    riskLevel: "low",
  },
  {
    id: "p5",
    code: "PR/26/01/0038",
    name: "Macky Hotel — Hệ thống lạnh phòng",
    customer: "Macky Hospitality",
    pm: "Đặng Quốc Hùng",
    status: "maintenance",
    value: 8_500_000_000,
    cost: 6_700_000_000,
    progress: 100,
    startDate: "2025-06-01",
    endDate: "2026-02-28",
    location: "Bãi Trước, Vũng Tàu",
    type: "hotel",
    riskLevel: "low",
  },
  {
    id: "p6",
    code: "PR/26/04/0043",
    name: "Marina Plaza — Đề xuất kỹ thuật",
    customer: "Marina Plaza",
    pm: "—",
    status: "bidding",
    value: 3_500_000_000,
    cost: 0,
    progress: 0,
    startDate: "2026-06-01",
    endDate: "2026-12-30",
    location: "Q.4, TP.HCM",
    type: "tower",
    riskLevel: "medium",
  },
  {
    id: "p7",
    code: "PR/26/04/0044",
    name: "Saigon Pearl — Khách sạn 5*",
    customer: "Saigon Pearl",
    pm: "—",
    status: "bidding",
    value: 5_800_000_000,
    cost: 0,
    progress: 0,
    startDate: "2026-05-15",
    endDate: "2027-02-28",
    location: "Bình Thạnh, TP.HCM",
    type: "hotel",
    riskLevel: "high",
  },
  {
    id: "p8",
    code: "PR/26/04/0045",
    name: "Pepsico Long An — Kho lạnh CN",
    customer: "Pepsico VN",
    pm: "—",
    status: "bidding",
    value: 1_200_000_000,
    cost: 0,
    progress: 0,
    startDate: "2026-06-15",
    endDate: "2026-10-30",
    location: "Bến Lức, Long An",
    type: "factory",
    riskLevel: "medium",
  },
];

// ======== CONSTRUCTION — Tasks (việc cần làm công trường) ========
export const CONSTRUCTION_TASKS: Task[] = [
  // ===== HÔM NAY =====
  {
    id: "ct1",
    title: "Lắp dàn nóng VRV tầng 12 — Vietcombank Bonday",
    description:
      "8 dàn nóng Daikin VRV X8, công suất 50kW. Cần 6 công nhân + cẩu trục. Mang theo bản vẽ shop drawing tầng 12.",
    type: "installation",
    dueDate: todayStr,
    dueTime: "08:00",
    endTime: "17:00",
    location: "Vietcombank Bonday Tower, Q.1, TP.HCM",
    priority: "high",
    status: "doing",
    progress: 65,
    assignee: "Đặng Quốc Hùng",
    linkedTo: { type: "lead", code: "PR/26/04/0042", label: "Vietcombank Bonday" },
    tags: ["VRV", "tầng-12", "6-công-nhân"],
    createdAt: yesterday,
  },
  {
    id: "ct2",
    title: "Họp BCH dự án 92 CMT8 — review tiến độ Q2",
    type: "meeting",
    dueDate: todayStr,
    dueTime: "14:00",
    endTime: "15:30",
    location: "Phòng họp công trường 92 CMT8, Q.3",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Nguyễn Văn An",
    linkedTo: { type: "lead", code: "PR/26/03/0040", label: "92 CMT8" },
    tags: ["BCH", "tuần"],
    createdAt: yesterday,
  },
  {
    id: "ct3",
    title: "Khảo sát đường ống mới — Eximrs Tower",
    type: "site-visit",
    dueDate: todayStr,
    dueTime: "09:00",
    endTime: "11:30",
    location: "Eximrs Tower, Số 7 Lê Thánh Tôn, Q.1",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Hoàng Minh Đức",
    linkedTo: { type: "lead", code: "PR/26/03/0041", label: "Eximrs Tower" },
    tags: ["khảo-sát", "ống-đồng"],
    createdAt: yesterday,
  },
  {
    id: "ct4",
    title: "Test khởi động máy lạnh ILD Coffee Q.7",
    description:
      "Test full load 4h, đo lưu lượng gió, áp suất gas, nhiệt độ ra. Có CĐT chứng kiến.",
    type: "tc",
    dueDate: todayStr,
    dueTime: "14:00",
    endTime: "18:00",
    location: "ILD Coffee, Số 28 Nguyễn Đức Cảnh, Q.7",
    priority: "high",
    status: "todo",
    progress: 30,
    assignee: "Trương Văn Long",
    linkedTo: { type: "lead", code: "PR/26/02/0039", label: "ILD Coffee Q.7" },
    tags: ["T&C", "load-test"],
    createdAt: yesterday,
  },
  {
    id: "ct5",
    title: "Báo cáo tuần — Đệ trình BGĐ chiều thứ 6",
    type: "report",
    dueDate: todayStr,
    dueTime: "16:00",
    priority: "medium",
    status: "doing",
    progress: 40,
    assignee: "Đặng Quốc Hùng",
    tags: ["báo-cáo", "BGĐ", "tuần"],
    createdAt: yesterday,
  },

  // ===== T5 (T7/05) =====
  {
    id: "ct6",
    title: "Chạy ống đồng tầng 11 — Vietcombank Bonday",
    type: "installation",
    dueDate: tomorrow,
    dueTime: "07:30",
    endTime: "16:00",
    location: "Vietcombank Bonday Tower, Q.1",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Đặng Quốc Hùng",
    linkedTo: { type: "lead", code: "PR/26/04/0042", label: "Vietcombank Bonday" },
    tags: ["ống-đồng", "tầng-11"],
    createdAt: yesterday,
  },
  {
    id: "ct7",
    title: "Bàn giao thử nghiệm hệ thống ILD Coffee",
    type: "handover",
    dueDate: tomorrow,
    dueTime: "10:00",
    endTime: "12:00",
    location: "ILD Coffee, Q.7",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Trương Văn Long",
    linkedTo: { type: "lead", code: "PR/26/02/0039", label: "ILD Coffee" },
    tags: ["bàn-giao", "thử-nghiệm"],
    createdAt: yesterday,
  },
  {
    id: "ct8",
    title: "Nghiệm thu balancing chiller tầng 5 — 92 CMT8",
    type: "handover",
    dueDate: tomorrow,
    dueTime: "14:00",
    endTime: "17:00",
    location: "92 CMT8, Q.3",
    priority: "high",
    status: "todo",
    progress: 70,
    assignee: "Nguyễn Văn An",
    linkedTo: { type: "lead", code: "PR/26/03/0040", label: "92 CMT8" },
    tags: ["nghiệm-thu", "balancing"],
    createdAt: yesterday,
  },

  // ===== TUẦN SAU =====
  {
    id: "ct9",
    title: "Test pressure ống đồng tầng 10 — Vietcombank Bonday",
    type: "tc",
    dueDate: "2026-05-12",
    dueTime: "08:00",
    endTime: "12:00",
    location: "Vietcombank Bonday Tower, Q.1",
    priority: "medium",
    status: "todo",
    progress: 0,
    assignee: "Đặng Quốc Hùng",
    linkedTo: { type: "lead", code: "PR/26/04/0042", label: "Vietcombank Bonday" },
    tags: ["pressure-test", "tầng-10"],
    createdAt: todayStr,
  },
  {
    id: "ct10",
    title: "Bàn giao tầng 7 cho CĐT — 92 CMT8",
    description:
      "Toàn bộ hệ thống lạnh tầng 7 đã hoàn thành. Cần CĐT, tư vấn giám sát có mặt ký biên bản.",
    type: "handover",
    dueDate: "2026-05-15",
    dueTime: "09:00",
    endTime: "11:00",
    location: "92 CMT8, Q.3",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Nguyễn Văn An",
    linkedTo: { type: "lead", code: "PR/26/03/0040", label: "92 CMT8" },
    tags: ["bàn-giao", "milestone"],
    createdAt: todayStr,
  },
  {
    id: "ct11",
    title: "Đào tạo HSE cho 12 công nhân mới — Eximrs",
    type: "meeting",
    dueDate: "2026-05-13",
    dueTime: "08:00",
    endTime: "12:00",
    location: "Phòng đào tạo công trường Eximrs",
    priority: "medium",
    status: "todo",
    progress: 0,
    assignee: "Hoàng Minh Đức",
    linkedTo: { type: "lead", code: "PR/26/03/0041", label: "Eximrs Tower" },
    tags: ["HSE", "đào-tạo"],
    createdAt: todayStr,
  },
  {
    id: "ct12",
    title: "Họp BCH các dự án (định kỳ thứ 6)",
    type: "meeting",
    dueDate: "2026-05-15",
    dueTime: "14:00",
    endTime: "16:00",
    location: "Trụ sở Greenmark, P.301",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Đặng Quốc Hùng",
    tags: ["BCH", "tuần", "định-kỳ"],
    createdAt: todayStr,
  },

  // ===== SỰ CỐ — đang xử lý =====
  {
    id: "ct13",
    title: "Khắc phục rò rỉ gas chiller tầng 3 — Eximrs",
    description:
      "Phát hiện rò rỉ gas R410A ở dàn nóng tầng 3. Đã tắt hệ thống, cần xử lý trước khi cấp điện lại.",
    type: "incident",
    dueDate: todayStr,
    dueTime: "13:00",
    endTime: "17:00",
    location: "Eximrs Tower tầng 3",
    priority: "high",
    status: "doing",
    progress: 50,
    assignee: "Hoàng Minh Đức",
    linkedTo: { type: "lead", code: "PR/26/03/0041", label: "Eximrs Tower" },
    tags: ["sự-cố", "rò-gas", "khẩn-cấp"],
    createdAt: todayStr,
  },

  // ===== VẬT TƯ — quá hạn! =====
  {
    id: "ct14",
    title: "Nhập kho ống đồng phi 22 — NCC An Khang",
    description:
      "1500m ống đồng phi 22, cách nhiệt 9mm. Đã thanh toán đợt 1, NCC trễ 5 ngày.",
    type: "material",
    dueDate: dayBefore,
    dueTime: "09:00",
    priority: "high",
    status: "doing",
    progress: 80,
    assignee: "Trương Văn Long",
    linkedTo: { type: "lead", code: "PR/26/03/0041", label: "Eximrs Tower" },
    tags: ["vật-tư", "ống-đồng", "trễ-NCC"],
    createdAt: dayBefore,
  },
  {
    id: "ct15",
    title: "Đặt lô gas R410A bổ sung 200kg",
    type: "material",
    dueDate: tomorrow,
    priority: "medium",
    status: "todo",
    progress: 0,
    assignee: "Trương Văn Long",
    tags: ["vật-tư", "gas-lạnh"],
    createdAt: todayStr,
  },

  // ===== ĐÃ XONG =====
  {
    id: "ct16",
    title: "Hoàn thành lắp đặt dàn lạnh tầng 12 — VCB Bonday",
    type: "installation",
    dueDate: yesterday,
    priority: "high",
    status: "done",
    progress: 100,
    assignee: "Đặng Quốc Hùng",
    linkedTo: { type: "lead", code: "PR/26/04/0042", label: "Vietcombank Bonday" },
    tags: ["VRV", "đã-xong"],
    createdAt: dayBefore,
    completedAt: yesterday,
  },
  {
    id: "ct17",
    title: "Báo cáo HSE tuần — không có sự cố lớn",
    type: "report",
    dueDate: yesterday,
    priority: "medium",
    status: "done",
    progress: 100,
    assignee: "Hoàng Minh Đức",
    tags: ["HSE", "tuần"],
    createdAt: dayBefore,
    completedAt: yesterday,
  },

  // ===== THÁNG SAU (Year view) =====
  {
    id: "ct18",
    title: "Bàn giao toàn bộ Vietcombank Bonday giai đoạn 1",
    type: "handover",
    dueDate: "2026-06-15",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Đặng Quốc Hùng",
    linkedTo: { type: "lead", code: "PR/26/04/0042", label: "Vietcombank Bonday" },
    tags: ["milestone", "giai-đoạn-1"],
    createdAt: todayStr,
  },
  {
    id: "ct19",
    title: "T&C tổng — 92 CMT8 toàn dự án",
    type: "tc",
    dueDate: "2026-06-25",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Nguyễn Văn An",
    linkedTo: { type: "lead", code: "PR/26/03/0040", label: "92 CMT8" },
    tags: ["T&C", "milestone"],
    createdAt: todayStr,
  },
  {
    id: "ct20",
    title: "Bàn giao chính thức Eximrs Tower",
    type: "handover",
    dueDate: "2026-12-15",
    priority: "high",
    status: "todo",
    progress: 0,
    assignee: "Hoàng Minh Đức",
    linkedTo: { type: "lead", code: "PR/26/03/0041", label: "Eximrs Tower" },
    tags: ["milestone", "bàn-giao"],
    createdAt: todayStr,
  },
];

// ======== CONSTRUCTION — Bid comparison ========
export interface BidEntry {
  id: string;
  projectName: string;
  bidderName: string;
  bidderType: "internal" | "competitor";
  totalPrice: number;
  breakdown: {
    material: number;
    labor: number;
    equipment: number;
    management: number;
  };
  timeline: number;
  warranty: number;
  qualityScore: number;
  experienceProjects: number;
  techStack: "tier1" | "mixed" | "local";
  riskScore: number;
  references: string[];
  highlights: string[];
  weaknesses: string[];
  winProbability: number;
}

export const BID_COMPARISON: BidEntry[] = [
  {
    id: "bid1",
    projectName: "Saigon Pearl — Khách sạn 5*",
    bidderName: "Greenmark Engineering",
    bidderType: "internal",
    totalPrice: 5_800_000_000,
    breakdown: {
      material: 3_700_000_000,
      labor: 1_160_000_000,
      equipment: 696_000_000,
      management: 244_000_000,
    },
    timeline: 285,
    warranty: 24,
    qualityScore: 92,
    experienceProjects: 47,
    techStack: "tier1",
    riskScore: 18,
    references: ["Vietcombank Bonday", "92 CMT8", "Macky Hotel"],
    highlights: [
      "Đội PM giàu kinh nghiệm khách sạn 5* (3 dự án tương tự)",
      "Tier 1: Daikin VRV + Carrier chiller — chính hãng",
      "Bảo hành 24 tháng (dài nhất ngành)",
      "Đã làm việc với CĐT Saigon Pearl trước",
    ],
    weaknesses: [
      "Giá nhỉnh hơn đối thủ B 8%",
      "Timeline dài hơn đối thủ A 15 ngày",
    ],
    winProbability: 72,
  },
  {
    id: "bid2",
    projectName: "Saigon Pearl — Khách sạn 5*",
    bidderName: "MEP VietNam Co.",
    bidderType: "competitor",
    totalPrice: 5_350_000_000,
    breakdown: {
      material: 3_200_000_000,
      labor: 1_180_000_000,
      equipment: 802_500_000,
      management: 167_500_000,
    },
    timeline: 270,
    warranty: 18,
    qualityScore: 78,
    experienceProjects: 32,
    techStack: "mixed",
    riskScore: 35,
    references: ["Lotte Hotel", "Sheraton Phú Quốc"],
    highlights: ["Giá thấp hơn 8%", "Timeline ngắn hơn 15 ngày"],
    weaknesses: [
      "Mix Tier 1 + China brand cho dàn lạnh",
      "Bảo hành 18 tháng",
      "Ít references khách sạn 5*",
    ],
    winProbability: 58,
  },
  {
    id: "bid3",
    projectName: "Saigon Pearl — Khách sạn 5*",
    bidderName: "VRV Solutions JSC",
    bidderType: "competitor",
    totalPrice: 6_200_000_000,
    breakdown: {
      material: 4_100_000_000,
      labor: 1_240_000_000,
      equipment: 620_000_000,
      management: 240_000_000,
    },
    timeline: 300,
    warranty: 24,
    qualityScore: 88,
    experienceProjects: 28,
    techStack: "tier1",
    riskScore: 25,
    references: ["Park Hyatt", "InterContinental Hà Nội"],
    highlights: [
      "Tier 1 đầy đủ — Daikin + Trane",
      "References khách sạn 5* mạnh",
    ],
    weaknesses: [
      "Giá cao hơn ta 7%",
      "Timeline dài 300 ngày",
      "Đội PM chỉ 8 người (mỏng)",
    ],
    winProbability: 45,
  },
  {
    id: "bid4",
    projectName: "Saigon Pearl — Khách sạn 5*",
    bidderName: "AirTech Solutions",
    bidderType: "competitor",
    totalPrice: 4_900_000_000,
    breakdown: {
      material: 2_950_000_000,
      labor: 980_000_000,
      equipment: 735_000_000,
      management: 235_000_000,
    },
    timeline: 250,
    warranty: 12,
    qualityScore: 65,
    experienceProjects: 18,
    techStack: "local",
    riskScore: 55,
    references: ["Mường Thanh", "khách sạn 3* nhỏ"],
    highlights: ["Giá rẻ nhất — thấp hơn 16%", "Timeline nhanh nhất"],
    weaknesses: [
      "Toàn local brand — chất lượng thấp",
      "Bảo hành 12 tháng (không đạt yêu cầu CĐT 18 tháng)",
      "Ít references khách sạn cao cấp",
      "Risk score cao 55/100",
    ],
    winProbability: 22,
  },
];

export const BID_CRITERIA = {
  price: { weight: 25, label: "Giá" },
  quality: { weight: 25, label: "Chất lượng" },
  timeline: { weight: 15, label: "Tiến độ" },
  experience: { weight: 15, label: "Kinh nghiệm" },
  warranty: { weight: 10, label: "Bảo hành" },
  risk: { weight: 10, label: "Rủi ro" },
};

// ======== CONSTRUCTION — Material price trend (6 tháng) ========
export const MATERIAL_PRICE_TREND = [
  { month: "T11/25", thep: 18.5, ximang: 1.6, ongDong: 285, gasLanh: 850 },
  { month: "T12/25", thep: 19.2, ximang: 1.65, ongDong: 290, gasLanh: 860 },
  { month: "T1/26", thep: 18.8, ximang: 1.62, ongDong: 305, gasLanh: 875 },
  { month: "T2/26", thep: 19.5, ximang: 1.68, ongDong: 312, gasLanh: 890 },
  { month: "T3/26", thep: 20.1, ximang: 1.7, ongDong: 318, gasLanh: 920 },
  { month: "T4/26", thep: 20.8, ximang: 1.72, ongDong: 325, gasLanh: 940 },
];

// ======== CONSTRUCTION — Win rate trend ========
export const WIN_RATE_TREND = [
  { quarter: "Q1/25", bids: 12, wins: 5, rate: 41.7 },
  { quarter: "Q2/25", bids: 14, wins: 7, rate: 50.0 },
  { quarter: "Q3/25", bids: 18, wins: 9, rate: 50.0 },
  { quarter: "Q4/25", bids: 16, wins: 10, rate: 62.5 },
  { quarter: "Q1/26", bids: 20, wins: 13, rate: 65.0 },
  { quarter: "Q2/26", bids: 8, wins: 5, rate: 62.5 },
];

// ======== CONSTRUCTION — Subcontractors ========
export interface Subcontractor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  projects: number;
  status: "active" | "preferred" | "blacklisted";
  avgPrice: string;
  reliability: number;
}

export const SUBCONTRACTORS: Subcontractor[] = [
  {
    id: "sc1",
    name: "Cơ điện An Khang",
    specialty: "Lắp đặt VRV / Chiller",
    rating: 4.8,
    projects: 23,
    status: "preferred",
    avgPrice: "Trung bình thị trường",
    reliability: 95,
  },
  {
    id: "sc2",
    name: "M&E Phúc Thành",
    specialty: "Đường ống + Cách nhiệt",
    rating: 4.5,
    projects: 18,
    status: "active",
    avgPrice: "Cao hơn 5%",
    reliability: 88,
  },
  {
    id: "sc3",
    name: "Cơ khí Đông Nam",
    specialty: "Gia công ống đồng / inox",
    rating: 4.2,
    projects: 12,
    status: "active",
    avgPrice: "Thấp hơn 3%",
    reliability: 80,
  },
  {
    id: "sc4",
    name: "Điện công nghiệp Bình Minh",
    specialty: "Hệ thống điện + BMS",
    rating: 4.6,
    projects: 15,
    status: "preferred",
    avgPrice: "Trung bình",
    reliability: 92,
  },
  {
    id: "sc5",
    name: "Cơ điện Nam Việt",
    specialty: "Tổng thầu nhỏ",
    rating: 3.2,
    projects: 7,
    status: "blacklisted",
    avgPrice: "Thấp 8%",
    reliability: 55,
  },
];

// ======== TIME-SERIES — Doanh thu 6 tháng gần nhất ========
export const REVENUE_TIMELINE = [
  { month: "T11/25", revenue: 8_200_000_000, target: 10_000_000_000, deals: 4 },
  { month: "T12/25", revenue: 9_500_000_000, target: 10_000_000_000, deals: 5 },
  { month: "T1/26", revenue: 7_800_000_000, target: 10_000_000_000, deals: 3 },
  { month: "T2/26", revenue: 11_100_000_000, target: 11_000_000_000, deals: 6 },
  { month: "T3/26", revenue: 11_080_000_000, target: 11_000_000_000, deals: 5 },
  { month: "T4/26", revenue: 12_450_000_000, target: 12_000_000_000, deals: 7 },
];

// ======== TOP CUSTOMERS BY REVENUE ========
export const TOP_CUSTOMERS = [...CUSTOMERS]
  .sort((a, b) => b.totalRevenue - a.totalRevenue)
  .slice(0, 5)
  .map((c) => ({
    name: c.name,
    short: c.name.length > 22 ? c.name.slice(0, 20) + "…" : c.name,
    revenue: c.totalRevenue,
    orders: c.openOrders,
  }));

// ======== KPI ========
export const KPI = {
  revenueMonth: 12_450_000_000,
  revenueGrowth: 12.3,
  activeProjects: 7,
  newProjectsThisMonth: 2,
  pipelineCount: 23,
  pipelineDelta: -3,
  hseIncidents: 2,
  hseDelta: -5,
};

// ======== CURRENT USER MOCK ========
export const CURRENT_USER = {
  id: "u-vp",
  name: "Võ Tấn Phú",
  email: "phu.vt@greenmark.vn",
  role: "BDD",
  roleLabel: "Giám đốc Kinh doanh",
};

// ======== PIPELINE STAGE LABELS ========
export const LEAD_STAGES: { id: LeadStatus; label: string; color: string }[] = [
  { id: "new", label: "Mới", color: "bg-info-bg text-info" },
  { id: "contacted", label: "Đã liên hệ", color: "bg-surface-2 text-text-secondary" },
  { id: "qualified", label: "Đã đánh giá", color: "bg-warning-bg text-warning" },
  { id: "proposal", label: "Báo giá", color: "bg-primary-100 text-primary-700" },
  { id: "won", label: "Trúng thầu", color: "bg-success-bg text-success" },
  { id: "lost", label: "Thất bại", color: "bg-danger-bg text-danger" },
];

// ============================================================
// ============ ADMIN: DEPARTMENTS · MODULES · GRANTS · WORKFLOWS · DB
// ============================================================

// ============ DEPARTMENTS ============
export interface AdminDepartment {
  id: string;
  code: string;
  name: string;
  parentId: string | null;
  managerId: string | null;
  managerName: string;
  headcount: number;
  color: string;
  description: string;
  costCenter: string;
}

export const ADMIN_DEPARTMENTS: AdminDepartment[] = [
  {
    id: "d-bod",
    code: "BOD",
    name: "Ban Tổng Giám đốc",
    parentId: null,
    managerId: "u-001",
    managerName: "Phan Thế Hoàng",
    headcount: 3,
    color: "#DC2626",
    description: "Hội đồng lãnh đạo cao nhất",
    costCenter: "CC-001",
  },
  {
    id: "d-kd",
    code: "KD",
    name: "Phòng Kinh doanh",
    parentId: "d-bod",
    managerId: "u-002",
    managerName: "Võ Tấn Phú",
    headcount: 8,
    color: "#16A34A",
    description: "CRM, đấu thầu, báo giá, hợp đồng",
    costCenter: "CC-100",
  },
  {
    id: "d-kd-bg",
    code: "KD-BG",
    name: "Tổ Báo giá kỹ thuật",
    parentId: "d-kd",
    managerId: "u-006",
    managerName: "Vũ Thu Hà",
    headcount: 3,
    color: "#22C55E",
    description: "Lập báo giá M&E, bóc tách khối lượng",
    costCenter: "CC-110",
  },
  {
    id: "d-cn",
    code: "CN",
    name: "Phòng Công trình",
    parentId: "d-bod",
    managerId: "u-003",
    managerName: "Đặng Quốc Hùng",
    headcount: 18,
    color: "#F97316",
    description: "Thi công, BCH, giám sát hiện trường",
    costCenter: "CC-200",
  },
  {
    id: "d-cn-dn",
    code: "CN-DN",
    name: "BCH miền Đông Nam Bộ",
    parentId: "d-cn",
    managerId: "u-004",
    managerName: "Nguyễn Văn An",
    headcount: 8,
    color: "#FB923C",
    description: "Phụ trách HCM, Bình Dương, Đồng Nai",
    costCenter: "CC-210",
  },
  {
    id: "d-cn-hn",
    code: "CN-HN",
    name: "BCH miền Bắc",
    parentId: "d-cn",
    managerId: "u-009",
    managerName: "Hoàng Minh Đức",
    headcount: 6,
    color: "#FB923C",
    description: "Phụ trách Hà Nội + tỉnh phía Bắc",
    costCenter: "CC-220",
  },
  {
    id: "d-hcns",
    code: "HCNS",
    name: "Phòng Hành chính - Nhân sự",
    parentId: "d-bod",
    managerId: "u-008",
    managerName: "Phạm Thị Dung",
    headcount: 5,
    color: "#3B82F6",
    description: "Tuyển dụng, lương, đào tạo",
    costCenter: "CC-300",
  },
  {
    id: "d-kt",
    code: "KT",
    name: "Phòng Kế toán - Tài chính",
    parentId: "d-bod",
    managerId: "u-005",
    managerName: "Trần Thị Bình",
    headcount: 4,
    color: "#A855F7",
    description: "Kế toán, công nợ, thuế, báo cáo",
    costCenter: "CC-400",
  },
  {
    id: "d-mh",
    code: "MH",
    name: "Phòng Mua hàng - Vật tư",
    parentId: "d-bod",
    managerId: "u-007",
    managerName: "Lê Hoàng Cường",
    headcount: 3,
    color: "#0EA5E9",
    description: "Đặt hàng, đánh giá NCC, kho vật tư",
    costCenter: "CC-500",
  },
  {
    id: "d-hse",
    code: "HSE",
    name: "Phòng An toàn HSE",
    parentId: "d-bod",
    managerId: "u-001",
    managerName: "Phan Thế Hoàng",
    headcount: 3,
    color: "#EF4444",
    description: "An toàn - Sức khỏe - Môi trường",
    costCenter: "CC-600",
  },
];

// ============ MODULE CONFIGS ============
export interface AdminModuleConfig {
  moduleId: string;
  moduleName: string;
  enabled: boolean;
  icon: string; // tên Lucide icon
  color: string;
  primaryDeptId: string;
  primaryDeptName: string;
  managerIds: string[]; // user IDs - người phụ trách chính
  coManagerIds: string[]; // user IDs - phụ trách phụ
  activeUsers: number;
  totalRecords: number;
  storageGb: number;
  monthlyActions: number;
  health: "healthy" | "warning" | "issue";
  version: string;
  // Cấu hình runtime
  settings: {
    autoApproveLimit?: number;
    requireBODOver?: number;
    notifyEmail?: boolean;
    notifyZalo?: boolean;
    mobileApp?: boolean;
    aiAssist?: boolean;
    autoArchiveAfterDays?: number;
  };
  features: {
    code: string;
    label: string;
    enabled: boolean;
    description: string;
  }[];
}

export const ADMIN_MODULE_CONFIGS: AdminModuleConfig[] = [
  {
    moduleId: "kinh-doanh",
    moduleName: "Kinh doanh (CRM)",
    enabled: true,
    icon: "Briefcase",
    color: "#16A34A",
    primaryDeptId: "d-kd",
    primaryDeptName: "Phòng Kinh doanh",
    managerIds: ["u-002"], // Võ Tấn Phú - BDD
    coManagerIds: ["u-001"],
    activeUsers: 11,
    totalRecords: 1247,
    storageGb: 8.4,
    monthlyActions: 4582,
    health: "healthy",
    version: "1.0.5",
    settings: {
      autoApproveLimit: 500_000_000,
      requireBODOver: 1_000_000_000,
      notifyEmail: true,
      notifyZalo: true,
      aiAssist: true,
      autoArchiveAfterDays: 180,
    },
    features: [
      { code: "lead-score", label: "AI chấm điểm Lead", enabled: true, description: "Tự động đánh giá tiềm năng KH dựa trên hành vi" },
      { code: "auto-quote", label: "Đề xuất báo giá tự động", enabled: true, description: "Gợi ý giá vật tư + nhân công dựa lịch sử" },
      { code: "bid-compare", label: "So sánh nhà thầu phụ", enabled: true, description: "Bảng so sánh điểm các nhà thầu" },
      { code: "esign", label: "Ký số hợp đồng", enabled: false, description: "Tích hợp ViettelCA / Smart-CA (kế hoạch Q3)" },
    ],
  },
  {
    moduleId: "construction",
    moduleName: "Construction (Thi công)",
    enabled: true,
    icon: "HardHat",
    color: "#F97316",
    primaryDeptId: "d-cn",
    primaryDeptName: "Phòng Công trình",
    managerIds: ["u-003"],
    coManagerIds: ["u-001", "u-004"],
    activeUsers: 22,
    totalRecords: 2843,
    storageGb: 24.8,
    monthlyActions: 8721,
    health: "healthy",
    version: "1.0.5",
    settings: {
      autoApproveLimit: 100_000_000,
      requireBODOver: 500_000_000,
      notifyEmail: true,
      notifyZalo: true,
      mobileApp: true,
      autoArchiveAfterDays: 365,
    },
    features: [
      { code: "daily-report", label: "Báo cáo công trường hằng ngày", enabled: true, description: "BCH ghi nhật ký + ảnh hiện trường qua mobile" },
      { code: "gantt", label: "Tiến độ Gantt", enabled: true, description: "Biểu đồ tiến độ chi tiết theo hạng mục" },
      { code: "ai-progress", label: "AI phát hiện chậm tiến độ", enabled: true, description: "Cảnh báo sớm các hạng mục có nguy cơ trễ" },
      { code: "drone", label: "Drone scan progress", enabled: false, description: "Tích hợp drone quét tiến độ hằng tuần" },
    ],
  },
  {
    moduleId: "hr",
    moduleName: "Nhân sự (HR)",
    enabled: true,
    icon: "Users",
    color: "#3B82F6",
    primaryDeptId: "d-hcns",
    primaryDeptName: "Phòng HCNS",
    managerIds: ["u-008"],
    coManagerIds: ["u-001"],
    activeUsers: 7,
    totalRecords: 412,
    storageGb: 2.1,
    monthlyActions: 1432,
    health: "warning",
    version: "1.0.4",
    settings: {
      notifyEmail: true,
      mobileApp: true,
      autoArchiveAfterDays: 1825,
    },
    features: [
      { code: "attendance", label: "Chấm công vân tay / GPS", enabled: true, description: "Máy chấm công + xác minh vị trí GPS" },
      { code: "payroll", label: "Tính lương tự động", enabled: true, description: "Tính lương theo công + phụ cấp + thưởng" },
      { code: "leave", label: "Đơn từ online", enabled: true, description: "Đơn xin nghỉ, đề xuất, công tác" },
      { code: "recruit", label: "Module tuyển dụng", enabled: false, description: "Quản lý hồ sơ ứng viên (kế hoạch 2027)" },
    ],
  },
  {
    moduleId: "hse",
    moduleName: "An toàn HSE",
    enabled: true,
    icon: "ShieldCheck",
    color: "#EF4444",
    primaryDeptId: "d-hse",
    primaryDeptName: "Phòng HSE",
    managerIds: ["u-001"],
    coManagerIds: ["u-003"],
    activeUsers: 5,
    totalRecords: 187,
    storageGb: 1.4,
    monthlyActions: 624,
    health: "healthy",
    version: "1.0.5",
    settings: {
      notifyEmail: true,
      notifyZalo: true,
      mobileApp: true,
    },
    features: [
      { code: "incident", label: "Báo cáo sự cố tức thì", enabled: true, description: "Ghi nhận sự cố qua mobile + ảnh" },
      { code: "checklist", label: "Checklist hằng ngày", enabled: true, description: "Kiểm tra an toàn theo OHSAS 18001" },
      { code: "ppe", label: "Quản lý PPE", enabled: true, description: "Cấp phát, hết hạn PPE theo cá nhân" },
      { code: "training", label: "Đào tạo & chứng chỉ", enabled: true, description: "Theo dõi chứng chỉ ATLĐ, hết hạn" },
    ],
  },
  {
    moduleId: "social",
    moduleName: "Mạng nội bộ",
    enabled: true,
    icon: "MessageCircle",
    color: "#A855F7",
    primaryDeptId: "d-hcns",
    primaryDeptName: "Phòng HCNS",
    managerIds: ["u-008"],
    coManagerIds: [],
    activeUsers: 47,
    totalRecords: 1284,
    storageGb: 4.7,
    monthlyActions: 12480,
    health: "healthy",
    version: "1.0.5",
    settings: {
      notifyEmail: false,
      notifyZalo: true,
      mobileApp: true,
    },
    features: [
      { code: "feed", label: "News feed", enabled: true, description: "Đăng bài, like, comment nội bộ" },
      { code: "chat", label: "Chat 1-1 + nhóm", enabled: true, description: "Tin nhắn end-to-end mã hóa" },
      { code: "groups", label: "Nhóm phòng ban", enabled: true, description: "Cộng đồng theo phòng/dự án" },
      { code: "video-call", label: "Video call", enabled: false, description: "Họp video tích hợp (kế hoạch Q4)" },
    ],
  },
];

// ============ MODULE GRANTS — Cấp quyền cross-module ============
export type ModuleAccessLevel = "observer" | "participant" | "co-manager" | "manager";

export interface AdminModuleGrant {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  userDept: string;
  moduleId: string;
  moduleName: string;
  moduleColor: string;
  accessLevel: ModuleAccessLevel;
  grantedById: string;
  grantedByName: string;
  grantedAt: string;
  expiresAt: string | null;
  reason: string;
  status: "active" | "expired" | "revoked" | "pending";
}

export const ACCESS_LEVELS: {
  id: ModuleAccessLevel;
  label: string;
  description: string;
  color: string;
}[] = [
  {
    id: "observer",
    label: "Quan sát viên",
    description: "Chỉ xem dashboard + báo cáo, không sửa dữ liệu",
    color: "#94A3B8",
  },
  {
    id: "participant",
    label: "Tham gia",
    description: "Có thể tạo/sửa dữ liệu nhưng không duyệt",
    color: "#0EA5E9",
  },
  {
    id: "co-manager",
    label: "Đồng quản lý",
    description: "Quyền sửa + duyệt cấp 1, cùng cấp với manager chính",
    color: "#F59E0B",
  },
  {
    id: "manager",
    label: "Quản lý chính",
    description: "Toàn quyền module (sửa, duyệt, cấu hình, cấp quyền lại)",
    color: "#DC2626",
  },
];

export const ADMIN_MODULE_GRANTS: AdminModuleGrant[] = [
  {
    id: "g-001",
    userId: "u-002",
    userName: "Võ Tấn Phú",
    userRole: "BDD",
    userDept: "Phòng Kinh doanh",
    moduleId: "construction",
    moduleName: "Construction",
    moduleColor: "#F97316",
    accessLevel: "co-manager",
    grantedById: "u-001",
    grantedByName: "Phan Thế Hoàng",
    grantedAt: "2026-04-15T09:30:00",
    expiresAt: "2026-12-31T23:59:00",
    reason:
      "Phó GĐ Kinh doanh tham gia điều phối dự án Vietcombank Bonday (1.25 tỷ ₫) — cần xem tiến độ + duyệt thanh toán đợt 1.",
    status: "active",
  },
  {
    id: "g-002",
    userId: "u-005",
    userName: "Trần Thị Bình",
    userRole: "ACC",
    userDept: "Phòng Kế toán",
    moduleId: "kinh-doanh",
    moduleName: "Kinh doanh",
    moduleColor: "#16A34A",
    accessLevel: "participant",
    grantedById: "u-001",
    grantedByName: "Phan Thế Hoàng",
    grantedAt: "2026-02-10T14:00:00",
    expiresAt: null,
    reason: "Kế toán cần xem báo giá đã ký + cập nhật trạng thái thanh toán.",
    status: "active",
  },
  {
    id: "g-003",
    userId: "u-004",
    userName: "Nguyễn Văn An",
    userRole: "PM",
    userDept: "BCH miền Đông Nam Bộ",
    moduleId: "kinh-doanh",
    moduleName: "Kinh doanh",
    moduleColor: "#16A34A",
    accessLevel: "observer",
    grantedById: "u-002",
    grantedByName: "Võ Tấn Phú",
    grantedAt: "2026-03-05T10:15:00",
    expiresAt: null,
    reason:
      "PM xem cơ hội + khách hàng để chuẩn bị hồ sơ thi công sau khi trúng thầu.",
    status: "active",
  },
  {
    id: "g-004",
    userId: "u-007",
    userName: "Lê Hoàng Cường",
    userRole: "PUM",
    userDept: "Phòng Mua hàng",
    moduleId: "construction",
    moduleName: "Construction",
    moduleColor: "#F97316",
    accessLevel: "participant",
    grantedById: "u-003",
    grantedByName: "Đặng Quốc Hùng",
    grantedAt: "2026-01-20T08:45:00",
    expiresAt: null,
    reason: "Phòng Mua hàng tham gia điều phối vật tư cho công trường.",
    status: "active",
  },
  {
    id: "g-005",
    userId: "u-006",
    userName: "Vũ Thu Hà",
    userRole: "BDS",
    userDept: "Tổ Báo giá",
    moduleId: "hr",
    moduleName: "Nhân sự",
    moduleColor: "#3B82F6",
    accessLevel: "observer",
    grantedById: "u-008",
    grantedByName: "Phạm Thị Dung",
    grantedAt: "2026-04-25T16:20:00",
    expiresAt: "2026-05-31T23:59:00",
    reason: "Xem danh sách nhân sự dự án để estimate chi phí nhân công báo giá.",
    status: "active",
  },
  {
    id: "g-006",
    userId: "u-009",
    userName: "Hoàng Minh Đức",
    userRole: "PM",
    userDept: "BCH miền Bắc",
    moduleId: "hse",
    moduleName: "An toàn HSE",
    moduleColor: "#EF4444",
    accessLevel: "co-manager",
    grantedById: "u-001",
    grantedByName: "Phan Thế Hoàng",
    grantedAt: "2026-03-12T11:00:00",
    expiresAt: null,
    reason:
      "PM phụ trách công trường lớn (>50 người) — cấp đồng quản lý HSE để chủ động xử lý sự cố.",
    status: "active",
  },
  {
    id: "g-007",
    userId: "u-010",
    userName: "Trương Văn Long",
    userRole: "BDS",
    userDept: "Phòng Kinh doanh",
    moduleId: "construction",
    moduleName: "Construction",
    moduleColor: "#F97316",
    accessLevel: "observer",
    grantedById: "u-002",
    grantedByName: "Võ Tấn Phú",
    grantedAt: "2026-02-15T09:00:00",
    expiresAt: "2026-04-15T23:59:00",
    reason: "Theo dõi dự án Macky Hotel sau bán hàng.",
    status: "expired",
  },
  {
    id: "g-008",
    userId: "u-011",
    userName: "Nguyễn Thị Lan",
    userRole: "HRS",
    userDept: "Phòng HCNS",
    moduleId: "kinh-doanh",
    moduleName: "Kinh doanh",
    moduleColor: "#16A34A",
    accessLevel: "observer",
    grantedById: "u-008",
    grantedByName: "Phạm Thị Dung",
    grantedAt: "2026-05-10T14:30:00",
    expiresAt: null,
    reason: "HR mới — đang chờ BOD phê duyệt quyền xem KPI doanh thu.",
    status: "pending",
  },
];

// ============ WORKFLOWS / QUY TRÌNH ============
export interface AdminWorkflow {
  id: string;
  code: string;
  name: string;
  moduleId: string;
  moduleName: string;
  moduleColor: string;
  status: "active" | "draft" | "archived";
  steps: number;
  avgDurationDays: number;
  runs30d: number;
  successRate: number;
  owner: string;
  ownerRole: string;
  lastModified: string;
  description: string;
}

export const ADMIN_WORKFLOWS: AdminWorkflow[] = [
  {
    id: "wf-001",
    code: "QT-KD-01",
    name: "Tiếp nhận & phân loại Lead",
    moduleId: "kinh-doanh",
    moduleName: "Kinh doanh",
    moduleColor: "#16A34A",
    status: "active",
    steps: 4,
    avgDurationDays: 0.5,
    runs30d: 87,
    successRate: 96,
    owner: "Võ Tấn Phú",
    ownerRole: "BDD",
    lastModified: "2026-04-20",
    description: "Quy trình tiếp nhận yêu cầu KH từ website / FB / điện thoại",
  },
  {
    id: "wf-002",
    code: "QT-KD-02",
    name: "Khảo sát & lập báo giá",
    moduleId: "kinh-doanh",
    moduleName: "Kinh doanh",
    moduleColor: "#16A34A",
    status: "active",
    steps: 7,
    avgDurationDays: 5.2,
    runs30d: 42,
    successRate: 89,
    owner: "Vũ Thu Hà",
    ownerRole: "BDS",
    lastModified: "2026-05-02",
    description: "Khảo sát hiện trạng → bóc tách → lập BG → duyệt 2 cấp",
  },
  {
    id: "wf-003",
    code: "QT-KD-03",
    name: "Đàm phán & ký hợp đồng",
    moduleId: "kinh-doanh",
    moduleName: "Kinh doanh",
    moduleColor: "#16A34A",
    status: "active",
    steps: 6,
    avgDurationDays: 8.5,
    runs30d: 14,
    successRate: 78,
    owner: "Võ Tấn Phú",
    ownerRole: "BDD",
    lastModified: "2026-03-15",
    description: "Đàm phán điều khoản, ký HĐ, lưu trữ pháp lý",
  },
  {
    id: "wf-004",
    code: "QT-CN-01",
    name: "Khởi công & lập kế hoạch",
    moduleId: "construction",
    moduleName: "Construction",
    moduleColor: "#F97316",
    status: "active",
    steps: 8,
    avgDurationDays: 7.0,
    runs30d: 9,
    successRate: 100,
    owner: "Đặng Quốc Hùng",
    ownerRole: "PM",
    lastModified: "2026-04-10",
    description: "Bàn giao mặt bằng → lập kế hoạch tổng → khởi công",
  },
  {
    id: "wf-005",
    code: "QT-CN-02",
    name: "Giám sát thi công hằng ngày",
    moduleId: "construction",
    moduleName: "Construction",
    moduleColor: "#F97316",
    status: "active",
    steps: 5,
    avgDurationDays: 0.5,
    runs30d: 218,
    successRate: 94,
    owner: "Nguyễn Văn An",
    ownerRole: "PM",
    lastModified: "2026-05-08",
    description: "BCH ghi nhật ký + ảnh + báo cáo hằng ngày",
  },
  {
    id: "wf-006",
    code: "QT-CN-03",
    name: "Nghiệm thu & bàn giao",
    moduleId: "construction",
    moduleName: "Construction",
    moduleColor: "#F97316",
    status: "active",
    steps: 9,
    avgDurationDays: 12.0,
    runs30d: 3,
    successRate: 100,
    owner: "Đặng Quốc Hùng",
    ownerRole: "PM",
    lastModified: "2026-02-28",
    description: "Nghiệm thu kỹ thuật → bàn giao → bảo hành",
  },
  {
    id: "wf-007",
    code: "QT-CN-04",
    name: "Quản lý nhà thầu phụ",
    moduleId: "construction",
    moduleName: "Construction",
    moduleColor: "#F97316",
    status: "active",
    steps: 6,
    avgDurationDays: 3.5,
    runs30d: 18,
    successRate: 91,
    owner: "Đặng Quốc Hùng",
    ownerRole: "PM",
    lastModified: "2026-04-22",
    description: "Đánh giá NCC → ký phụ lục → thanh toán theo giai đoạn",
  },
  {
    id: "wf-008",
    code: "QT-HR-01",
    name: "Tuyển dụng nhân sự",
    moduleId: "hr",
    moduleName: "Nhân sự",
    moduleColor: "#3B82F6",
    status: "active",
    steps: 7,
    avgDurationDays: 18.0,
    runs30d: 5,
    successRate: 80,
    owner: "Phạm Thị Dung",
    ownerRole: "HRS",
    lastModified: "2026-03-30",
    description: "Đăng tin → phỏng vấn → onboarding",
  },
  {
    id: "wf-009",
    code: "QT-HR-02",
    name: "Chấm công & tính lương",
    moduleId: "hr",
    moduleName: "Nhân sự",
    moduleColor: "#3B82F6",
    status: "active",
    steps: 5,
    avgDurationDays: 3.0,
    runs30d: 1,
    successRate: 100,
    owner: "Phạm Thị Dung",
    ownerRole: "HRS",
    lastModified: "2026-05-05",
    description: "Khóa sổ chấm công → tính lương → chi trả",
  },
  {
    id: "wf-010",
    code: "QT-HR-03",
    name: "Đơn từ nhân viên",
    moduleId: "hr",
    moduleName: "Nhân sự",
    moduleColor: "#3B82F6",
    status: "active",
    steps: 4,
    avgDurationDays: 1.5,
    runs30d: 42,
    successRate: 95,
    owner: "Phạm Thị Dung",
    ownerRole: "HRS",
    lastModified: "2026-04-12",
    description: "Đơn nghỉ phép, công tác, đề xuất",
  },
  {
    id: "wf-011",
    code: "QT-HSE-01",
    name: "Xử lý sự cố HSE",
    moduleId: "hse",
    moduleName: "An toàn HSE",
    moduleColor: "#EF4444",
    status: "active",
    steps: 6,
    avgDurationDays: 2.0,
    runs30d: 7,
    successRate: 100,
    owner: "Phan Thế Hoàng",
    ownerRole: "BOD",
    lastModified: "2026-05-09",
    description: "Báo cáo → xác minh → khắc phục → đóng",
  },
  {
    id: "wf-012",
    code: "QT-HSE-02",
    name: "Kiểm tra ATLĐ hằng ngày",
    moduleId: "hse",
    moduleName: "An toàn HSE",
    moduleColor: "#EF4444",
    status: "active",
    steps: 3,
    avgDurationDays: 0.2,
    runs30d: 124,
    successRate: 98,
    owner: "Hoàng Minh Đức",
    ownerRole: "PM",
    lastModified: "2026-04-30",
    description: "Checklist 18 điểm trước khi vào ca",
  },
  {
    id: "wf-013",
    code: "QT-KT-01",
    name: "Duyệt thanh toán",
    moduleId: "kinh-doanh",
    moduleName: "Kinh doanh",
    moduleColor: "#16A34A",
    status: "active",
    steps: 5,
    avgDurationDays: 2.5,
    runs30d: 31,
    successRate: 90,
    owner: "Trần Thị Bình",
    ownerRole: "ACC",
    lastModified: "2026-04-18",
    description: "Đề nghị thanh toán → duyệt → chi → ghi sổ",
  },
  {
    id: "wf-014",
    code: "QT-KD-04",
    name: "Quản lý đấu thầu",
    moduleId: "kinh-doanh",
    moduleName: "Kinh doanh",
    moduleColor: "#16A34A",
    status: "active",
    steps: 8,
    avgDurationDays: 15.0,
    runs30d: 6,
    successRate: 67,
    owner: "Võ Tấn Phú",
    ownerRole: "BDD",
    lastModified: "2026-04-28",
    description: "Theo dõi gói thầu → lập HSDT → nộp → kết quả",
  },
  {
    id: "wf-015",
    code: "QT-CN-05",
    name: "Quản lý vật tư công trình",
    moduleId: "construction",
    moduleName: "Construction",
    moduleColor: "#F97316",
    status: "draft",
    steps: 6,
    avgDurationDays: 4.0,
    runs30d: 0,
    successRate: 0,
    owner: "Lê Hoàng Cường",
    ownerRole: "PUM",
    lastModified: "2026-05-08",
    description: "Đặt hàng → nhập kho → xuất kho → kiểm kê (đang soạn thảo)",
  },
];

// ============ DATABASE TABLES ============
export interface AdminDbTable {
  name: string;
  module: string;
  rows: number;
  sizeMb: number;
  indexes: number;
  lastModified: string;
  description: string;
  status: "healthy" | "warning";
}

export const ADMIN_DB_TABLES: AdminDbTable[] = [
  { name: "users", module: "core", rows: 13, sizeMb: 2.4, indexes: 5, lastModified: "10/05 22:45", description: "Tài khoản người dùng + 2FA", status: "healthy" },
  { name: "roles", module: "core", rows: 8, sizeMb: 0.1, indexes: 2, lastModified: "05/05 18:00", description: "8 vai trò hệ thống", status: "healthy" },
  { name: "permissions", module: "core", rows: 87, sizeMb: 0.3, indexes: 3, lastModified: "05/05 18:00", description: "Định nghĩa quyền hạn", status: "healthy" },
  { name: "role_permissions", module: "core", rows: 412, sizeMb: 0.2, indexes: 2, lastModified: "08/05 14:30", description: "Mapping vai trò ↔ quyền", status: "healthy" },
  { name: "departments", module: "core", rows: 10, sizeMb: 0.1, indexes: 3, lastModified: "02/05 10:00", description: "Phòng ban + tổ chức", status: "healthy" },
  { name: "audit_logs", module: "core", rows: 14_287, sizeMb: 142.5, indexes: 6, lastModified: "11/05 03:22", description: "Nhật ký mọi thao tác", status: "healthy" },
  { name: "customers", module: "kinh-doanh", rows: 247, sizeMb: 12.8, indexes: 8, lastModified: "11/05 16:45", description: "Khách hàng (B2B + B2C)", status: "healthy" },
  { name: "leads", module: "kinh-doanh", rows: 189, sizeMb: 6.4, indexes: 6, lastModified: "11/05 17:00", description: "Cơ hội kinh doanh", status: "healthy" },
  { name: "quotations", module: "kinh-doanh", rows: 89, sizeMb: 18.2, indexes: 7, lastModified: "11/05 11:30", description: "Báo giá + lịch sử phiên bản", status: "healthy" },
  { name: "contracts", module: "kinh-doanh", rows: 42, sizeMb: 24.6, indexes: 5, lastModified: "10/05 09:15", description: "Hợp đồng đã ký + scan PDF", status: "healthy" },
  { name: "projects", module: "construction", rows: 28, sizeMb: 8.4, indexes: 6, lastModified: "11/05 18:00", description: "Dự án thi công", status: "healthy" },
  { name: "project_tasks", module: "construction", rows: 1_842, sizeMb: 14.2, indexes: 7, lastModified: "11/05 18:30", description: "Công việc & tiến độ", status: "healthy" },
  { name: "daily_reports", module: "construction", rows: 4_287, sizeMb: 187.6, indexes: 4, lastModified: "11/05 17:45", description: "Nhật ký công trường + ảnh", status: "warning" },
  { name: "subcontractors", module: "construction", rows: 47, sizeMb: 2.8, indexes: 4, lastModified: "08/05 14:20", description: "Nhà thầu phụ + đánh giá", status: "healthy" },
  { name: "bids", module: "construction", rows: 18, sizeMb: 8.4, indexes: 3, lastModified: "10/05 10:00", description: "Gói thầu đang theo dõi", status: "healthy" },
  { name: "employees", module: "hr", rows: 87, sizeMb: 4.2, indexes: 6, lastModified: "10/05 09:00", description: "Hồ sơ nhân viên", status: "healthy" },
  { name: "attendance", module: "hr", rows: 28_481, sizeMb: 48.6, indexes: 5, lastModified: "11/05 18:00", description: "Chấm công vân tay + GPS", status: "warning" },
  { name: "payroll", module: "hr", rows: 1_044, sizeMb: 6.8, indexes: 4, lastModified: "30/04 23:00", description: "Bảng lương tháng", status: "healthy" },
  { name: "leave_requests", module: "hr", rows: 312, sizeMb: 1.4, indexes: 5, lastModified: "11/05 14:00", description: "Đơn nghỉ phép, công tác", status: "healthy" },
  { name: "incidents", module: "hse", rows: 47, sizeMb: 3.2, indexes: 4, lastModified: "09/05 11:30", description: "Sự cố HSE + ảnh", status: "healthy" },
  { name: "ppe_inventory", module: "hse", rows: 184, sizeMb: 0.6, indexes: 3, lastModified: "07/05 15:00", description: "PPE cấp phát + hạn dùng", status: "healthy" },
  { name: "social_posts", module: "social", rows: 1_284, sizeMb: 4.8, indexes: 4, lastModified: "11/05 18:42", description: "Bài đăng mạng nội bộ", status: "healthy" },
  { name: "social_messages", module: "social", rows: 18_472, sizeMb: 28.4, indexes: 5, lastModified: "11/05 18:45", description: "Tin nhắn chat (mã hóa)", status: "healthy" },
];

// ============ SAVED QUERIES ============
export interface AdminSavedQuery {
  id: string;
  name: string;
  description: string;
  sql: string;
  module: string;
  lastRun: string;
  runCount: number;
  avgMs: number;
}

export const ADMIN_SAVED_QUERIES: AdminSavedQuery[] = [
  {
    id: "q-001",
    name: "Top 10 khách hàng theo doanh thu 2026",
    description: "Tổng doanh thu hợp đồng đã ký trong năm",
    sql: "SELECT c.name, SUM(ct.value) AS revenue FROM customers c JOIN contracts ct ON ct.customer_id = c.id WHERE YEAR(ct.signed_at) = 2026 GROUP BY c.id ORDER BY revenue DESC LIMIT 10;",
    module: "kinh-doanh",
    lastRun: "Hôm nay 14:32",
    runCount: 47,
    avgMs: 142,
  },
  {
    id: "q-002",
    name: "Dự án trễ tiến độ > 7 ngày",
    description: "Phát hiện các dự án đang chậm so với plan",
    sql: "SELECT p.name, p.expected_end, p.actual_progress FROM projects p WHERE p.status='in-progress' AND DATEDIFF(NOW(), p.expected_progress_date) > 7;",
    module: "construction",
    lastRun: "Hôm qua 18:00",
    runCount: 124,
    avgMs: 89,
  },
  {
    id: "q-003",
    name: "Nhân viên thiếu chấm công tháng",
    description: "Liệt kê NV có <22 ngày công",
    sql: "SELECT e.name, COUNT(a.id) AS days FROM employees e LEFT JOIN attendance a ON a.employee_id = e.id WHERE MONTH(a.date) = MONTH(NOW()) GROUP BY e.id HAVING days < 22;",
    module: "hr",
    lastRun: "Hôm qua 09:15",
    runCount: 28,
    avgMs: 215,
  },
  {
    id: "q-004",
    name: "Sự cố HSE 30 ngày qua",
    description: "Sự cố nghiêm trọng + chưa đóng",
    sql: "SELECT i.code, i.severity, i.location, i.reported_at, i.status FROM incidents i WHERE i.reported_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) ORDER BY i.severity DESC;",
    module: "hse",
    lastRun: "Hôm nay 08:42",
    runCount: 62,
    avgMs: 47,
  },
  {
    id: "q-005",
    name: "Audit critical 7 ngày",
    description: "Sự kiện critical trong tuần",
    sql: "SELECT * FROM audit_logs WHERE severity='critical' AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY) ORDER BY created_at DESC;",
    module: "core",
    lastRun: "Vừa xong",
    runCount: 184,
    avgMs: 32,
  },
];

// ============================================================
// ============ HR MODULE — NHÂN VIÊN · CHẤM CÔNG · LƯƠNG · ĐƠN TỪ
// ============================================================

export type EmpStatus = "active" | "probation" | "leave" | "resigned";
export type EmpGender = "male" | "female";

export interface HrEmployee {
  id: string;
  code: string;            // GME-0001
  name: string;
  position: string;        // chức danh
  department: string;
  team?: string;
  level: string;           // bậc lương / cấp
  gender: EmpGender;
  birthYear: number;
  joinDate: string;        // YYYY-MM-DD
  status: EmpStatus;
  contractType: "official" | "probation" | "intern" | "contractor";
  contractEnd?: string;
  email: string;
  phone: string;
  location: "HCM" | "HN" | "Cong-truong";
  baseSalary: number;
  manager?: string;
  yearsOfService: number;
  avatarHue?: number;       // 0-360 deterministic color
}

const hue = (i: number) => (i * 47) % 360;

export const HR_EMPLOYEES: HrEmployee[] = [
  // BOD
  { id: "e-001", code: "GME-0001", name: "Phan Thế Hoàng", position: "Tổng Giám đốc", department: "Ban Giám đốc", level: "C-Level", gender: "male", birthYear: 1972, joinDate: "2020-01-15", status: "active", contractType: "official", email: "hoang.pt@greenmark.vn", phone: "0901 111 001", location: "HCM", baseSalary: 80_000_000, yearsOfService: 6.3, avatarHue: hue(0) },
  { id: "e-002", code: "GME-0002", name: "Lê Quốc Anh", position: "Phó Tổng Giám đốc Kỹ thuật", department: "Ban Giám đốc", level: "C-Level", gender: "male", birthYear: 1975, joinDate: "2020-03-01", status: "active", contractType: "official", email: "anh.lq@greenmark.vn", phone: "0901 111 002", location: "HCM", baseSalary: 65_000_000, manager: "Phan Thế Hoàng", yearsOfService: 6.2, avatarHue: hue(1) },
  // Kinh doanh
  { id: "e-003", code: "GME-0003", name: "Võ Tấn Phú", position: "Phó Giám đốc Kinh doanh", department: "Kinh doanh", team: "Lãnh đạo", level: "M2", gender: "male", birthYear: 1990, joinDate: "2024-08-15", status: "active", contractType: "official", email: "phu.vt@greenmark.vn", phone: "0901 234 567", location: "HCM", baseSalary: 35_000_000, manager: "Phan Thế Hoàng", yearsOfService: 1.7, avatarHue: hue(2) },
  { id: "e-004", code: "GME-0004", name: "Vũ Thu Hà", position: "Trưởng nhóm Báo giá", department: "Kinh doanh", team: "Báo giá", level: "M1", gender: "female", birthYear: 1992, joinDate: "2023-04-12", status: "active", contractType: "official", email: "ha.vt@greenmark.vn", phone: "0901 234 571", location: "HCM", baseSalary: 22_000_000, manager: "Võ Tấn Phú", yearsOfService: 3.1, avatarHue: hue(3) },
  { id: "e-005", code: "GME-0005", name: "Trương Văn Long", position: "Chuyên viên Kinh doanh", department: "Kinh doanh", team: "Sales", level: "S3", gender: "male", birthYear: 1995, joinDate: "2024-02-20", status: "active", contractType: "official", email: "long.tv@greenmark.vn", phone: "0901 234 575", location: "HCM", baseSalary: 16_000_000, manager: "Võ Tấn Phú", yearsOfService: 2.2, avatarHue: hue(4) },
  { id: "e-006", code: "GME-0006", name: "Đỗ Văn Hùng", position: "Chuyên viên Kinh doanh", department: "Kinh doanh", team: "Sales", level: "S2", gender: "male", birthYear: 1996, joinDate: "2023-09-01", status: "leave", contractType: "official", email: "hung.dv@greenmark.vn", phone: "0901 234 578", location: "HCM", baseSalary: 14_000_000, manager: "Võ Tấn Phú", yearsOfService: 2.6, avatarHue: hue(5) },
  // Construction
  { id: "e-007", code: "GME-0007", name: "Đặng Quốc Hùng", position: "Giám đốc Công trình", department: "Công trình", team: "Lãnh đạo", level: "M2", gender: "male", birthYear: 1985, joinDate: "2021-06-10", status: "active", contractType: "official", email: "hung.dq@greenmark.vn", phone: "0901 234 568", location: "HCM", baseSalary: 38_000_000, manager: "Phan Thế Hoàng", yearsOfService: 4.9, avatarHue: hue(6) },
  { id: "e-008", code: "GME-0008", name: "Nguyễn Văn An", position: "PM dự án", department: "Công trình", team: "BCH ĐNB", level: "M1", gender: "male", birthYear: 1988, joinDate: "2022-03-20", status: "active", contractType: "official", email: "an.nv@greenmark.vn", phone: "0901 234 569", location: "Cong-truong", baseSalary: 26_000_000, manager: "Đặng Quốc Hùng", yearsOfService: 4.1, avatarHue: hue(7) },
  { id: "e-009", code: "GME-0009", name: "Hoàng Minh Đức", position: "PM dự án", department: "Công trình", team: "BCH Bắc", level: "M1", gender: "male", birthYear: 1987, joinDate: "2021-12-01", status: "active", contractType: "official", email: "duc.hm@greenmark.vn", phone: "0901 234 574", location: "HN", baseSalary: 25_000_000, manager: "Đặng Quốc Hùng", yearsOfService: 4.4, avatarHue: hue(8) },
  { id: "e-010", code: "GME-0010", name: "Bùi Quốc Tuấn", position: "Giám sát công trường", department: "Công trình", team: "BCH ĐNB", level: "S3", gender: "male", birthYear: 1993, joinDate: "2022-07-15", status: "active", contractType: "official", email: "tuan.bq@greenmark.vn", phone: "0901 234 577", location: "Cong-truong", baseSalary: 18_000_000, manager: "Nguyễn Văn An", yearsOfService: 3.8, avatarHue: hue(9) },
  { id: "e-011", code: "GME-0011", name: "Nguyễn Tiến Sơn", position: "Kỹ sư điện lạnh", department: "Công trình", team: "BCH ĐNB", level: "S3", gender: "male", birthYear: 1994, joinDate: "2022-10-05", status: "active", contractType: "official", email: "son.nt@greenmark.vn", phone: "0901 234 590", location: "Cong-truong", baseSalary: 17_500_000, manager: "Nguyễn Văn An", yearsOfService: 3.6, avatarHue: hue(10) },
  { id: "e-012", code: "GME-0012", name: "Phan Văn Đông", position: "Kỹ sư M&E", department: "Công trình", team: "BCH ĐNB", level: "S2", gender: "male", birthYear: 1996, joinDate: "2023-05-15", status: "active", contractType: "official", email: "dong.pv@greenmark.vn", phone: "0901 234 591", location: "Cong-truong", baseSalary: 15_000_000, manager: "Nguyễn Văn An", yearsOfService: 3.0, avatarHue: hue(11) },
  { id: "e-013", code: "GME-0013", name: "Mai Thị Hồng", position: "Kỹ sư M&E", department: "Công trình", team: "BCH Bắc", level: "S2", gender: "female", birthYear: 1997, joinDate: "2024-01-08", status: "active", contractType: "official", email: "hong.mt@greenmark.vn", phone: "0901 234 592", location: "HN", baseSalary: 14_500_000, manager: "Hoàng Minh Đức", yearsOfService: 2.3, avatarHue: hue(12) },
  { id: "e-014", code: "GME-0014", name: "Lê Văn Khải", position: "Kỹ thuật viên", department: "Công trình", team: "BCH Bắc", level: "S1", gender: "male", birthYear: 1998, joinDate: "2024-06-20", status: "active", contractType: "official", email: "khai.lv@greenmark.vn", phone: "0901 234 593", location: "Cong-truong", baseSalary: 11_000_000, manager: "Hoàng Minh Đức", yearsOfService: 1.9, avatarHue: hue(13) },
  { id: "e-015", code: "GME-0015", name: "Trần Quang Huy", position: "Kỹ thuật viên", department: "Công trình", team: "BCH ĐNB", level: "S1", gender: "male", birthYear: 1999, joinDate: "2025-09-10", status: "probation", contractType: "probation", contractEnd: "2026-09-10", email: "huy.tq@greenmark.vn", phone: "0901 234 594", location: "Cong-truong", baseSalary: 9_500_000, manager: "Nguyễn Văn An", yearsOfService: 0.7, avatarHue: hue(14) },
  // Kế toán
  { id: "e-016", code: "GME-0016", name: "Trần Thị Bình", position: "Kế toán trưởng", department: "Kế toán", team: "Lãnh đạo", level: "M1", gender: "female", birthYear: 1983, joinDate: "2020-09-01", status: "active", contractType: "official", email: "binh.tt@greenmark.vn", phone: "0901 234 570", location: "HCM", baseSalary: 28_000_000, manager: "Phan Thế Hoàng", yearsOfService: 5.7, avatarHue: hue(15) },
  { id: "e-017", code: "GME-0017", name: "Nguyễn Thị Mai", position: "Kế toán tổng hợp", department: "Kế toán", level: "S3", gender: "female", birthYear: 1990, joinDate: "2022-04-01", status: "active", contractType: "official", email: "mai.nt@greenmark.vn", phone: "0901 234 595", location: "HCM", baseSalary: 17_000_000, manager: "Trần Thị Bình", yearsOfService: 4.1, avatarHue: hue(16) },
  { id: "e-018", code: "GME-0018", name: "Lê Thị Hương", position: "Kế toán công nợ", department: "Kế toán", level: "S2", gender: "female", birthYear: 1992, joinDate: "2023-07-15", status: "active", contractType: "official", email: "huong.lt@greenmark.vn", phone: "0901 234 596", location: "HCM", baseSalary: 14_000_000, manager: "Trần Thị Bình", yearsOfService: 2.8, avatarHue: hue(17) },
  // Mua hàng
  { id: "e-019", code: "GME-0019", name: "Lê Hoàng Cường", position: "Trưởng phòng Mua hàng", department: "Mua hàng", level: "M1", gender: "male", birthYear: 1986, joinDate: "2022-11-08", status: "active", contractType: "official", email: "cuong.lh@greenmark.vn", phone: "0901 234 572", location: "HCM", baseSalary: 24_000_000, manager: "Phan Thế Hoàng", yearsOfService: 3.5, avatarHue: hue(18) },
  { id: "e-020", code: "GME-0020", name: "Phạm Văn Tài", position: "Chuyên viên Mua hàng", department: "Mua hàng", level: "S2", gender: "male", birthYear: 1995, joinDate: "2023-11-20", status: "active", contractType: "official", email: "tai.pv@greenmark.vn", phone: "0901 234 597", location: "HCM", baseSalary: 13_500_000, manager: "Lê Hoàng Cường", yearsOfService: 2.5, avatarHue: hue(19) },
  // Nhân sự / HCNS
  { id: "e-021", code: "GME-0021", name: "Phạm Thị Dung", position: "Trưởng phòng HCNS", department: "Nhân sự", level: "M1", gender: "female", birthYear: 1987, joinDate: "2023-08-15", status: "active", contractType: "official", email: "dung.pt@greenmark.vn", phone: "0901 234 573", location: "HCM", baseSalary: 22_000_000, manager: "Phan Thế Hoàng", yearsOfService: 2.7, avatarHue: hue(20) },
  { id: "e-022", code: "GME-0022", name: "Nguyễn Thị Lan", position: "Chuyên viên Nhân sự", department: "Nhân sự", level: "S2", gender: "female", birthYear: 1996, joinDate: "2026-05-08", status: "probation", contractType: "probation", contractEnd: "2026-08-08", email: "lan.nt@greenmark.vn", phone: "0901 234 576", location: "HCM", baseSalary: 11_000_000, manager: "Phạm Thị Dung", yearsOfService: 0.0, avatarHue: hue(21) },
  { id: "e-023", code: "GME-0023", name: "Hoàng Mai Anh", position: "Chuyên viên C&B", department: "Nhân sự", level: "S2", gender: "female", birthYear: 1994, joinDate: "2024-03-01", status: "active", contractType: "official", email: "anh.hm@greenmark.vn", phone: "0901 234 598", location: "HCM", baseSalary: 13_000_000, manager: "Phạm Thị Dung", yearsOfService: 2.2, avatarHue: hue(22) },
  // HSE
  { id: "e-024", code: "GME-0024", name: "Vũ Đăng Khoa", position: "Trưởng nhóm HSE", department: "HSE", level: "M1", gender: "male", birthYear: 1986, joinDate: "2022-02-14", status: "active", contractType: "official", email: "khoa.vd@greenmark.vn", phone: "0901 234 599", location: "Cong-truong", baseSalary: 21_000_000, manager: "Phan Thế Hoàng", yearsOfService: 4.2, avatarHue: hue(23) },
  { id: "e-025", code: "GME-0025", name: "Đinh Văn Phước", position: "Chuyên viên HSE", department: "HSE", level: "S2", gender: "male", birthYear: 1993, joinDate: "2024-05-10", status: "active", contractType: "official", email: "phuoc.dv@greenmark.vn", phone: "0901 234 600", location: "Cong-truong", baseSalary: 14_500_000, manager: "Vũ Đăng Khoa", yearsOfService: 2.0, avatarHue: hue(24) },
];

// ============ ATTENDANCE ============
export type AttendanceStatus = "present" | "late" | "absent" | "leave" | "wfh" | "weekend";
export interface HrAttendanceCell {
  date: string;          // YYYY-MM-DD
  status: AttendanceStatus;
  checkIn?: string;      // HH:mm
  checkOut?: string;
  hours?: number;
  note?: string;
}
export interface HrAttendanceRow {
  employeeId: string;
  employeeName: string;
  department: string;
  cells: HrAttendanceCell[];   // 30 cells (last 30 days)
  totalPresent: number;
  totalLate: number;
  totalAbsent: number;
  totalLeave: number;
  totalHours: number;
}

// Generate deterministic attendance for last 30 days
function genAttendance(empIdx: number): HrAttendanceCell[] {
  const cells: HrAttendanceCell[] = [];
  const base = new Date(2026, 4, 11); // 11/05/2026
  for (let i = 29; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(d.getDate() - i);
    const day = d.getDay(); // 0=Sun, 6=Sat
    const dateStr = d.toISOString().split("T")[0];
    if (day === 0 || day === 6) {
      cells.push({ date: dateStr, status: "weekend" });
      continue;
    }
    // Deterministic pattern based on empIdx & date
    const seed = (empIdx * 7 + i) % 100;
    if (seed < 5) cells.push({ date: dateStr, status: "leave", note: "Nghỉ phép" });
    else if (seed < 10) cells.push({ date: dateStr, status: "absent", note: "Vắng không phép" });
    else if (seed < 25) cells.push({ date: dateStr, status: "wfh", checkIn: "08:30", checkOut: "17:30", hours: 8 });
    else if (seed < 35) cells.push({ date: dateStr, status: "late", checkIn: "08:" + String(15 + (seed % 30)).padStart(2, "0"), checkOut: "17:30", hours: 7.5 });
    else cells.push({ date: dateStr, status: "present", checkIn: "07:" + String(45 + (seed % 15)).padStart(2, "0"), checkOut: "17:" + String(30 + (seed % 30)).padStart(2, "0"), hours: 8 });
  }
  return cells;
}

export const HR_ATTENDANCE: HrAttendanceRow[] = HR_EMPLOYEES.slice(0, 12).map((e, i) => {
  const cells = genAttendance(i);
  return {
    employeeId: e.id,
    employeeName: e.name,
    department: e.department,
    cells,
    totalPresent: cells.filter((c) => c.status === "present").length,
    totalLate: cells.filter((c) => c.status === "late").length,
    totalAbsent: cells.filter((c) => c.status === "absent").length,
    totalLeave: cells.filter((c) => c.status === "leave").length,
    totalHours: cells.reduce((s, c) => s + (c.hours ?? 0), 0),
  };
});

// ============ PAYROLL ============
export interface HrPayrollRow {
  employeeId: string;
  employeeCode: string;
  employeeName: string;
  position: string;
  department: string;
  workDays: number;
  baseSalary: number;
  allowance: number;       // phụ cấp (ăn trưa, đi lại, công trường)
  overtime: number;        // tăng ca
  bonus: number;           // thưởng tháng
  deductions: number;      // BHXH+BHYT+TNCN
  netSalary: number;
  status: "draft" | "pending-bod" | "approved" | "paid";
}

export const HR_PAYROLL: HrPayrollRow[] = HR_EMPLOYEES.map((e, i) => {
  const workDays = 22 - (i % 5 === 0 ? 1 : 0);
  const allowance = e.location === "Cong-truong" ? 3_500_000 : 2_000_000;
  const overtime = i % 4 === 0 ? Math.round(e.baseSalary * 0.08) : 0;
  const bonus = i % 6 === 0 ? Math.round(e.baseSalary * 0.15) : 0;
  const gross = e.baseSalary + allowance + overtime + bonus;
  const deductions = Math.round(gross * 0.105 + Math.max(0, (gross - 11_000_000) * 0.05));
  return {
    employeeId: e.id,
    employeeCode: e.code,
    employeeName: e.name,
    position: e.position,
    department: e.department,
    workDays,
    baseSalary: e.baseSalary,
    allowance,
    overtime,
    bonus,
    deductions,
    netSalary: gross - deductions,
    status:
      i < 3 ? "pending-bod" : i < 8 ? "approved" : i < 18 ? "paid" : "draft",
  };
});

// ============ LEAVE REQUESTS ============
export type LeaveType = "annual" | "sick" | "personal" | "wedding" | "bereavement" | "maternity" | "wfh" | "business";
export interface HrLeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  type: LeaveType;
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
  approvedBy?: string;
}

export const HR_LEAVE_REQUESTS: HrLeaveRequest[] = [
  { id: "lv-001", employeeId: "e-006", employeeName: "Đỗ Văn Hùng", department: "Kinh doanh", type: "annual", fromDate: "2026-05-10", toDate: "2026-05-14", days: 5, reason: "Nghỉ phép năm — du lịch gia đình Đà Lạt", status: "approved", submittedAt: "2026-05-02", approvedBy: "Võ Tấn Phú" },
  { id: "lv-002", employeeId: "e-013", employeeName: "Mai Thị Hồng", department: "Công trình", type: "sick", fromDate: "2026-05-11", toDate: "2026-05-11", days: 1, reason: "Cảm cúm, có giấy khám của BV Bạch Mai", status: "pending", submittedAt: "2026-05-11" },
  { id: "lv-003", employeeId: "e-005", employeeName: "Trương Văn Long", department: "Kinh doanh", type: "personal", fromDate: "2026-05-13", toDate: "2026-05-13", days: 1, reason: "Việc gia đình", status: "pending", submittedAt: "2026-05-10" },
  { id: "lv-004", employeeId: "e-018", employeeName: "Lê Thị Hương", department: "Kế toán", type: "wedding", fromDate: "2026-05-20", toDate: "2026-05-22", days: 3, reason: "Cưới em gái — quê Nam Định", status: "approved", submittedAt: "2026-04-25", approvedBy: "Trần Thị Bình" },
  { id: "lv-005", employeeId: "e-012", employeeName: "Phan Văn Đông", department: "Công trình", type: "wfh", fromDate: "2026-05-12", toDate: "2026-05-12", days: 1, reason: "Họp Zoom với khách hàng buổi sáng — chiều ra hiện trường", status: "approved", submittedAt: "2026-05-11", approvedBy: "Nguyễn Văn An" },
  { id: "lv-006", employeeId: "e-022", employeeName: "Nguyễn Thị Lan", department: "Nhân sự", type: "annual", fromDate: "2026-05-25", toDate: "2026-05-26", days: 2, reason: "Test (mới thử việc xin nghỉ trong probation)", status: "rejected", submittedAt: "2026-05-09", approvedBy: "Phạm Thị Dung" },
  { id: "lv-007", employeeId: "e-014", employeeName: "Lê Văn Khải", department: "Công trình", type: "business", fromDate: "2026-05-15", toDate: "2026-05-17", days: 3, reason: "Công tác Hà Tĩnh khảo sát dự án mới", status: "approved", submittedAt: "2026-05-08", approvedBy: "Hoàng Minh Đức" },
  { id: "lv-008", employeeId: "e-008", employeeName: "Nguyễn Văn An", department: "Công trình", type: "annual", fromDate: "2026-06-02", toDate: "2026-06-06", days: 5, reason: "Nghỉ phép sau khi dự án Bonday bàn giao", status: "pending", submittedAt: "2026-05-09" },
];

// ============ HR TASKS — TODOLIST ============
export const HR_TASKS: Task[] = [
  // Hôm nay 11/05/2026
  { id: "ht-001", title: "Phỏng vấn ứng viên KTV M&E — vòng 2", type: "interview", dueDate: "2026-05-11", dueTime: "09:30", endTime: "10:30", location: "Phòng họp tầng 4 + Zoom", priority: "high", status: "doing", progress: 50, assignee: "Phạm Thị Dung", tags: ["tuyển dụng", "M&E"], createdAt: "2026-05-08" },
  { id: "ht-002", title: "Onboarding NV mới Nguyễn Thị Lan (HRS)", type: "onboarding", dueDate: "2026-05-11", dueTime: "14:00", endTime: "16:00", location: "Phòng đào tạo + tour văn phòng", priority: "high", status: "todo", assignee: "Hoàng Mai Anh", tags: ["onboarding"], createdAt: "2026-05-09" },
  { id: "ht-003", title: "Duyệt 4 đơn nghỉ phép đang pending", type: "leave-approval", dueDate: "2026-05-11", dueTime: "11:30", priority: "high", status: "todo", assignee: "Phạm Thị Dung", tags: ["đơn từ"], createdAt: "2026-05-11" },
  { id: "ht-004", title: "Sinh nhật Vũ Thu Hà — gửi quà + ecard", type: "anniversary", dueDate: "2026-05-11", priority: "medium", status: "done", progress: 100, assignee: "Hoàng Mai Anh", tags: ["văn hóa", "sinh nhật"], completedAt: "2026-05-11", createdAt: "2026-05-10" },
  // Ngày mai 12/05
  { id: "ht-005", title: "Đào tạo An toàn lao động Q2 cho BCH ĐNB", type: "training", dueDate: "2026-05-12", dueTime: "08:00", endTime: "12:00", location: "Công trường Bonday + online", priority: "high", status: "todo", assignee: "Vũ Đăng Khoa", tags: ["đào tạo", "ATLĐ"], createdAt: "2026-05-05" },
  { id: "ht-006", title: "Ký hợp đồng chính thức cho Lê Văn Khải", type: "contract", dueDate: "2026-05-12", dueTime: "10:00", priority: "medium", status: "review", progress: 70, assignee: "Hoàng Mai Anh", tags: ["hợp đồng"], createdAt: "2026-05-07" },
  { id: "ht-007", title: "Họp review KPI Q1 với BOD", type: "meeting", dueDate: "2026-05-12", dueTime: "14:00", endTime: "16:00", location: "Phòng họp lớn tầng 5", priority: "high", status: "todo", assignee: "Phạm Thị Dung", tags: ["KPI", "BOD"], createdAt: "2026-05-04" },
  // 13/05
  { id: "ht-008", title: "Phỏng vấn vòng 1 — 3 ứng viên Kỹ sư điện", type: "interview", dueDate: "2026-05-13", dueTime: "09:00", endTime: "12:00", location: "Phòng họp tầng 4", priority: "medium", status: "todo", assignee: "Phạm Thị Dung", tags: ["tuyển dụng"], createdAt: "2026-05-06" },
  { id: "ht-009", title: "Đào tạo kỹ năng mềm cho NV mới", type: "training", dueDate: "2026-05-13", dueTime: "13:30", endTime: "17:30", location: "Phòng đào tạo", priority: "low", status: "todo", assignee: "Hoàng Mai Anh", tags: ["đào tạo"], createdAt: "2026-05-08" },
  // 14/05
  { id: "ht-010", title: "Chốt số liệu chấm công tháng 5", type: "payroll-task", dueDate: "2026-05-14", priority: "high", status: "todo", assignee: "Hoàng Mai Anh", tags: ["chấm công", "lương"], createdAt: "2026-05-01" },
  { id: "ht-011", title: "Họp với Insider để đăng tin tuyển PM", type: "meeting", dueDate: "2026-05-14", dueTime: "10:00", endTime: "11:00", location: "Zoom", priority: "medium", status: "todo", assignee: "Phạm Thị Dung", tags: ["tuyển dụng"], createdAt: "2026-05-09" },
  // 15/05 — Deadline lương
  { id: "ht-012", title: "Tính lương tháng 5 — 25 NV", type: "payroll-task", dueDate: "2026-05-15", priority: "high", status: "todo", assignee: "Hoàng Mai Anh", tags: ["lương", "C&B"], createdAt: "2026-04-28" },
  { id: "ht-013", title: "Deadline nộp bảng lương lên BOD duyệt", type: "deadline", dueDate: "2026-05-15", dueTime: "17:00", priority: "high", status: "todo", assignee: "Phạm Thị Dung", tags: ["deadline", "lương"], createdAt: "2026-04-28" },
  // 16/05
  { id: "ht-014", title: "Đánh giá probation cho Trần Quang Huy", type: "review", dueDate: "2026-05-16", dueTime: "14:00", endTime: "15:00", location: "Phòng họp tầng 4", priority: "high", status: "todo", assignee: "Nguyễn Văn An", tags: ["đánh giá", "probation"], createdAt: "2026-05-02" },
  { id: "ht-015", title: "Sinh nhật Đặng Quốc Hùng (Giám đốc CT)", type: "anniversary", dueDate: "2026-05-16", priority: "medium", status: "todo", assignee: "Hoàng Mai Anh", tags: ["sinh nhật", "VIP"], createdAt: "2026-05-10" },
  // 17/05 - Cuối tuần
  { id: "ht-016", title: "Team building Q2 — Khu du lịch BNT", type: "task", dueDate: "2026-05-17", dueTime: "07:00", endTime: "20:00", location: "Khu du lịch BNT - Củ Chi", priority: "high", status: "review", progress: 80, assignee: "Hoàng Mai Anh", tags: ["team building", "văn hóa"], createdAt: "2026-04-15" },
  // Tuần sau
  { id: "ht-017", title: "Họp toàn công ty — tổng kết tháng", type: "meeting", dueDate: "2026-05-19", dueTime: "08:30", endTime: "10:00", location: "Hội trường tầng 5", priority: "high", status: "todo", assignee: "Phạm Thị Dung", tags: ["all-hands"], createdAt: "2026-05-01" },
  { id: "ht-018", title: "Cập nhật BHXH cho 2 NV mới", type: "task", dueDate: "2026-05-20", priority: "medium", status: "todo", assignee: "Hoàng Mai Anh", tags: ["BHXH", "thủ tục"], createdAt: "2026-05-09" },
  // Hôm qua đã xong
  { id: "ht-019", title: "Đăng tin tuyển 3 vị trí lên TopCV + Vietnamworks", type: "task", dueDate: "2026-05-10", priority: "medium", status: "done", progress: 100, assignee: "Phạm Thị Dung", tags: ["tuyển dụng"], completedAt: "2026-05-10", createdAt: "2026-05-09" },
  { id: "ht-020", title: "Phỏng vấn ứng viên Kỹ sư M&E — vòng 1", type: "interview", dueDate: "2026-05-09", priority: "medium", status: "done", progress: 100, assignee: "Phạm Thị Dung", tags: ["tuyển dụng"], completedAt: "2026-05-09", createdAt: "2026-05-05" },
];

// ============ HR ATTENDANCE TREND (14d for chart) ============
export const HR_ATTENDANCE_TREND = [
  { day: "T2 28/4", present: 23, late: 1, absent: 1, leave: 0 },
  { day: "T3 29/4", present: 22, late: 2, absent: 0, leave: 1 },
  { day: "T4 30/4", present: 24, late: 1, absent: 0, leave: 0 },
  { day: "T5 1/5",  present: 0,  late: 0, absent: 0, leave: 25 },  // nghỉ lễ
  { day: "T6 2/5",  present: 0,  late: 0, absent: 0, leave: 25 },
  { day: "T7 3/5",  present: 0,  late: 0, absent: 0, leave: 0 },   // weekend
  { day: "CN 4/5",  present: 0,  late: 0, absent: 0, leave: 0 },
  { day: "T2 5/5",  present: 23, late: 1, absent: 1, leave: 0 },
  { day: "T3 6/5",  present: 22, late: 2, absent: 1, leave: 0 },
  { day: "T4 7/5",  present: 24, late: 1, absent: 0, leave: 0 },
  { day: "T5 8/5",  present: 21, late: 2, absent: 0, leave: 2 },
  { day: "T6 9/5",  present: 22, late: 1, absent: 1, leave: 1 },
  { day: "T7 10/5", present: 0,  late: 0, absent: 0, leave: 0 },
  { day: "CN 11/5", present: 0,  late: 0, absent: 0, leave: 0 },
];

// ============ HR HEADCOUNT BY DEPT ============
export const HR_HEADCOUNT_BY_DEPT = [
  { dept: "Công trình", count: 9, color: "#F97316" },
  { dept: "Kinh doanh", count: 4, color: "#16A34A" },
  { dept: "Kế toán", count: 3, color: "#A855F7" },
  { dept: "Nhân sự", count: 3, color: "#3B82F6" },
  { dept: "HSE", count: 2, color: "#EF4444" },
  { dept: "Ban Giám đốc", count: 2, color: "#DC2626" },
  { dept: "Mua hàng", count: 2, color: "#0EA5E9" },
];

// ============ HR HEADCOUNT TREND (6 months) ============
export const HR_HEADCOUNT_TREND = [
  { month: "T12/25", total: 19, newHires: 1, leavers: 0 },
  { month: "T1/26", total: 20, newHires: 1, leavers: 0 },
  { month: "T2/26", total: 21, newHires: 1, leavers: 0 },
  { month: "T3/26", total: 22, newHires: 1, leavers: 0 },
  { month: "T4/26", total: 24, newHires: 2, leavers: 0 },
  { month: "T5/26", total: 25, newHires: 1, leavers: 0 },
];

// ============ HR KPIs ============
export const HR_KPIS = {
  totalEmployees: HR_EMPLOYEES.length,
  active: HR_EMPLOYEES.filter((e) => e.status === "active").length,
  probation: HR_EMPLOYEES.filter((e) => e.status === "probation").length,
  onLeave: HR_EMPLOYEES.filter((e) => e.status === "leave").length,
  avgYears: Math.round((HR_EMPLOYEES.reduce((s, e) => s + e.yearsOfService, 0) / HR_EMPLOYEES.length) * 10) / 10,
  newThisMonth: 2,
  birthdaysThisMonth: 4,
  pendingLeaves: HR_LEAVE_REQUESTS.filter((l) => l.status === "pending").length,
  totalPayroll: HR_PAYROLL.reduce((s, p) => s + p.netSalary, 0),
  payrollStatus: "pending-bod" as const,
};

// ============================================================
// ============ HSE MODULE — SỰ CỐ · CHECKLIST · ĐÀO TẠO · PPE
// ============================================================

export type IncidentSeverity = "near-miss" | "minor" | "major" | "critical";
export type IncidentStatus = "open" | "investigating" | "fixing" | "closed";
export type IncidentType =
  | "slip-fall"
  | "electric"
  | "machinery"
  | "fire"
  | "chemical"
  | "ppe-violation"
  | "environment"
  | "other";

export interface HseIncident {
  id: string;
  code: string;            // INC-26-05-0007
  title: string;
  type: IncidentType;
  severity: IncidentSeverity;
  status: IncidentStatus;
  reportedBy: string;
  reportedAt: string;      // ISO
  location: string;
  project?: string;
  affectedPerson?: string;
  injuryLevel?: "none" | "first-aid" | "medical" | "hospitalized";
  description: string;
  rootCause?: string;
  correctiveAction?: string;
  closedAt?: string;
  daysOpen: number;
  photosCount: number;
  witnessCount: number;
}

export const HSE_INCIDENTS: HseIncident[] = [
  {
    id: "inc-001",
    code: "INC-26-05-0007",
    title: "Trượt ngã do sàn ướt tại tầng 4",
    type: "slip-fall",
    severity: "minor",
    status: "fixing",
    reportedBy: "Nguyễn Văn An (PM)",
    reportedAt: "2026-05-11T08:30:00",
    location: "Vietcombank Bonday – Tầng 4 khu A",
    project: "Vietcombank Bonday",
    affectedPerson: "Lê Văn Khải",
    injuryLevel: "first-aid",
    description:
      "Công nhân trượt khi đi qua khu vực đang lau dọn — sàn còn ướt, thiếu biển cảnh báo. Đã sơ cứu tại chỗ, không cần đến BV.",
    rootCause:
      "Quy trình vệ sinh không tuân thủ — không đặt biển báo 'Sàn ướt' theo SOP",
    correctiveAction:
      "Đào tạo lại tổ vệ sinh + bổ sung 6 biển báo cho công trường",
    daysOpen: 0,
    photosCount: 4,
    witnessCount: 2,
  },
  {
    id: "inc-002",
    code: "INC-26-05-0006",
    title: "Suýt ngã từ giàn giáo — không có dây an toàn",
    type: "ppe-violation",
    severity: "near-miss",
    status: "closed",
    reportedBy: "Vũ Đăng Khoa (HSE)",
    reportedAt: "2026-05-09T14:15:00",
    location: "Macky Hotel – Tầng 12",
    project: "Macky Hotel",
    affectedPerson: "Trần Quang Huy",
    injuryLevel: "none",
    description:
      "Phát hiện kỹ thuật viên leo giàn giáo tầng 12 mà không đeo dây an toàn. May mắn không xảy ra tai nạn.",
    rootCause: "Thiếu giám sát + ý thức ATLĐ của cá nhân kém",
    correctiveAction:
      "Cảnh cáo bằng văn bản + bắt buộc tham gia đào tạo ATLĐ làm việc trên cao 4h",
    closedAt: "2026-05-10T10:00:00",
    daysOpen: 1,
    photosCount: 3,
    witnessCount: 1,
  },
  {
    id: "inc-003",
    code: "INC-26-05-0005",
    title: "Cháy nhỏ tại tủ điện tạm — chập mạch",
    type: "fire",
    severity: "major",
    status: "investigating",
    reportedBy: "Hoàng Minh Đức (PM)",
    reportedAt: "2026-05-08T10:45:00",
    location: "Saigon Pearl – Tầng 3 khu B",
    project: "Saigon Pearl",
    injuryLevel: "none",
    description:
      "Tủ điện tạm bốc khói + cháy nhỏ do dây tải quá tải. Đã dập kịp thời bằng bình bột.",
    rootCause: "Đường dây quá tải — kết nối nhiều máy hàn cùng lúc",
    daysOpen: 3,
    photosCount: 8,
    witnessCount: 4,
  },
  {
    id: "inc-004",
    code: "INC-26-05-0004",
    title: "Rò rỉ gas R32 khi lắp dàn lạnh",
    type: "chemical",
    severity: "minor",
    status: "closed",
    reportedBy: "Nguyễn Tiến Sơn (KS)",
    reportedAt: "2026-05-06T15:20:00",
    location: "Vietcombank Bonday – Phòng kỹ thuật tầng hầm",
    project: "Vietcombank Bonday",
    injuryLevel: "none",
    description:
      "Phát hiện mùi gas khi lắp dàn lạnh outdoor. Đã dừng thi công, xả gas an toàn, thay van.",
    rootCause: "Van chia thiếu siết — lỗi từ nhà cung cấp",
    correctiveAction:
      "Đổi van, kiểm tra toàn bộ lô van còn lại + báo NCC",
    closedAt: "2026-05-07T09:00:00",
    daysOpen: 1,
    photosCount: 6,
    witnessCount: 2,
  },
  {
    id: "inc-005",
    code: "INC-26-05-0003",
    title: "Bụi xi măng phát tán ra khu dân cư",
    type: "environment",
    severity: "minor",
    status: "closed",
    reportedBy: "Cư dân khu vực",
    reportedAt: "2026-05-04T07:30:00",
    location: "92 CMT8 – Khu hậu công trường",
    project: "92 CMT8",
    injuryLevel: "none",
    description:
      "Cư dân khiếu nại bụi xi măng phát tán khi đổ bê tông tầng 5 do thiếu lưới che chắn.",
    rootCause: "Lưới che bị rách do mưa to ngày 3/5 chưa thay",
    correctiveAction:
      "Thay lưới mới + xin lỗi cư dân + cam kết tăng lưới phụ",
    closedAt: "2026-05-05T16:00:00",
    daysOpen: 1,
    photosCount: 5,
    witnessCount: 0,
  },
  {
    id: "inc-006",
    code: "INC-26-04-0012",
    title: "Cắt tay khi sử dụng máy cắt sắt — không có găng",
    type: "machinery",
    severity: "minor",
    status: "closed",
    reportedBy: "Đặng Quốc Hùng (Giám đốc CT)",
    reportedAt: "2026-04-28T11:00:00",
    location: "Macky Hotel – Khu vực cắt sắt",
    project: "Macky Hotel",
    affectedPerson: "Phan Văn Đông",
    injuryLevel: "medical",
    description:
      "Kỹ sư bị cắt vào tay khi đẩy thanh sắt vào máy cắt — không đeo găng tay bảo hộ. Đã đến BV may 3 mũi.",
    rootCause: "Vi phạm SOP PPE + máy thiếu nắp che lưỡi",
    correctiveAction:
      "Bổ sung 20 đôi găng + lắp nắp che cho 3 máy cắt + đào tạo lại tổ",
    closedAt: "2026-05-02T17:00:00",
    daysOpen: 4,
    photosCount: 7,
    witnessCount: 3,
  },
  {
    id: "inc-007",
    code: "INC-26-04-0011",
    title: "Vật rơi từ tầng 8 xuống tầng 5",
    type: "other",
    severity: "near-miss",
    status: "closed",
    reportedBy: "Bùi Quốc Tuấn (Giám sát)",
    reportedAt: "2026-04-22T13:45:00",
    location: "Vietcombank Bonday – Tầng 5-8",
    project: "Vietcombank Bonday",
    injuryLevel: "none",
    description:
      "Bu lông M16 rơi từ tầng 8 xuống tầng 5 — may không có ai. Tổ thi công đặt bu lông ở mép sàn không có vách ngăn.",
    rootCause: "Thiếu vách ngăn mép sàn + ý thức kém",
    correctiveAction:
      "Lắp lưới + vách ngăn mép sàn tất cả tầng đang thi công",
    closedAt: "2026-04-25T10:30:00",
    daysOpen: 3,
    photosCount: 4,
    witnessCount: 2,
  },
];

// ============ DAILY CHECKLIST ============
export interface HseChecklistItem {
  id: string;
  category: string;
  question: string;
  status: "ok" | "fail" | "na";
  note?: string;
  photoUrl?: string;
}
export interface HseChecklist {
  id: string;
  date: string;            // YYYY-MM-DD
  project: string;
  performedBy: string;
  performedByRole: string;
  startTime: string;       // HH:mm
  endTime: string;
  itemsTotal: number;
  itemsOk: number;
  itemsFail: number;
  itemsNa: number;
  score: number;           // 0-100
  status: "draft" | "submitted" | "approved";
  weather: "sunny" | "rainy" | "cloudy";
  workersCount: number;
  items?: HseChecklistItem[];
}

export const HSE_CHECKLISTS: HseChecklist[] = [
  {
    id: "chk-001",
    date: "2026-05-11",
    project: "Vietcombank Bonday",
    performedBy: "Vũ Đăng Khoa",
    performedByRole: "Trưởng nhóm HSE",
    startTime: "07:00",
    endTime: "07:45",
    itemsTotal: 18,
    itemsOk: 16,
    itemsFail: 1,
    itemsNa: 1,
    score: 94,
    status: "submitted",
    weather: "cloudy",
    workersCount: 42,
  },
  {
    id: "chk-002",
    date: "2026-05-11",
    project: "Macky Hotel",
    performedBy: "Đinh Văn Phước",
    performedByRole: "Chuyên viên HSE",
    startTime: "07:15",
    endTime: "08:00",
    itemsTotal: 18,
    itemsOk: 17,
    itemsFail: 0,
    itemsNa: 1,
    score: 100,
    status: "approved",
    weather: "sunny",
    workersCount: 28,
  },
  {
    id: "chk-003",
    date: "2026-05-11",
    project: "Saigon Pearl",
    performedBy: "Bùi Quốc Tuấn",
    performedByRole: "Giám sát",
    startTime: "07:30",
    endTime: "08:15",
    itemsTotal: 18,
    itemsOk: 14,
    itemsFail: 3,
    itemsNa: 1,
    score: 82,
    status: "submitted",
    weather: "rainy",
    workersCount: 36,
  },
  {
    id: "chk-004",
    date: "2026-05-11",
    project: "92 CMT8",
    performedBy: "Vũ Đăng Khoa",
    performedByRole: "Trưởng nhóm HSE",
    startTime: "10:00",
    endTime: "10:30",
    itemsTotal: 18,
    itemsOk: 15,
    itemsFail: 2,
    itemsNa: 1,
    score: 88,
    status: "draft",
    weather: "cloudy",
    workersCount: 22,
  },
  {
    id: "chk-005",
    date: "2026-05-10",
    project: "Vietcombank Bonday",
    performedBy: "Vũ Đăng Khoa",
    performedByRole: "Trưởng nhóm HSE",
    startTime: "07:00",
    endTime: "07:50",
    itemsTotal: 18,
    itemsOk: 17,
    itemsFail: 1,
    itemsNa: 0,
    score: 97,
    status: "approved",
    weather: "sunny",
    workersCount: 40,
  },
  {
    id: "chk-006",
    date: "2026-05-10",
    project: "Macky Hotel",
    performedBy: "Đinh Văn Phước",
    performedByRole: "Chuyên viên HSE",
    startTime: "07:30",
    endTime: "08:00",
    itemsTotal: 18,
    itemsOk: 18,
    itemsFail: 0,
    itemsNa: 0,
    score: 100,
    status: "approved",
    weather: "sunny",
    workersCount: 30,
  },
];

// 18 mục checklist mẫu (cho chi tiết view)
export const HSE_CHECKLIST_TEMPLATE: { category: string; question: string }[] = [
  { category: "An toàn cá nhân", question: "Toàn bộ công nhân đeo PPE đầy đủ (mũ, giày, găng, kính)?" },
  { category: "An toàn cá nhân", question: "Người làm việc trên cao có dây an toàn + đeo đúng cách?" },
  { category: "An toàn cá nhân", question: "Có biển báo công trường + rào chắn khu vực thi công?" },
  { category: "Điện - cơ", question: "Tủ điện tạm có nối đất + cầu dao rò?" },
  { category: "Điện - cơ", question: "Dây điện đi gọn gàng, không bị căng/đè?" },
  { category: "Điện - cơ", question: "Máy hàn / cắt có nắp che + bình chữa cháy gần?" },
  { category: "PCCC", question: "Bình chữa cháy đủ số lượng, còn hạn?" },
  { category: "PCCC", question: "Lối thoát hiểm thông thoáng, không bị che chắn?" },
  { category: "PCCC", question: "Khu vực kho vật liệu dễ cháy được cách ly?" },
  { category: "Vệ sinh môi trường", question: "Khu vực thi công sạch sẽ, không có rác bừa bãi?" },
  { category: "Vệ sinh môi trường", question: "Có lưới che chắn bụi cho khu vực ngoài?" },
  { category: "Vệ sinh môi trường", question: "Nước thải xây dựng được xử lý đúng cách?" },
  { category: "Làm việc trên cao", question: "Giàn giáo có kiểm định + tem hợp lệ?" },
  { category: "Làm việc trên cao", question: "Sàn thao tác đầy đủ, lan can ≥ 1m?" },
  { category: "Làm việc trên cao", question: "Mép sàn có vách ngăn chống vật rơi?" },
  { category: "Quy trình", question: "Có biên bản họp ATLĐ đầu ca?" },
  { category: "Quy trình", question: "Sổ giao việc + nhật ký HSE đầy đủ chữ ký?" },
  { category: "Quy trình", question: "PTI (giấy phép thi công) đầy đủ cho các công việc đặc biệt?" },
];

// ============ TRAINING & CERTIFICATIONS ============
export type CertStatus = "valid" | "expiring-soon" | "expired";
export interface HseCertification {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  certName: string;
  issuer: string;
  issuedDate: string;
  expiryDate: string;
  status: CertStatus;
  daysToExpiry: number;
  certCode: string;
}

export const HSE_CERTIFICATIONS: HseCertification[] = [
  { id: "cert-001", employeeId: "e-007", employeeName: "Đặng Quốc Hùng", department: "Công trình", certName: "An toàn lao động Nhóm 1", issuer: "Cục ATLĐ - Bộ LĐTBXH", issuedDate: "2024-03-15", expiryDate: "2027-03-15", status: "valid", daysToExpiry: 308, certCode: "ATLĐ-N1/24/01872" },
  { id: "cert-002", employeeId: "e-008", employeeName: "Nguyễn Văn An", department: "Công trình", certName: "An toàn lao động Nhóm 1", issuer: "Cục ATLĐ", issuedDate: "2024-05-10", expiryDate: "2027-05-10", status: "valid", daysToExpiry: 364, certCode: "ATLĐ-N1/24/02451" },
  { id: "cert-003", employeeId: "e-009", employeeName: "Hoàng Minh Đức", department: "Công trình", certName: "An toàn lao động Nhóm 1", issuer: "Cục ATLĐ", issuedDate: "2024-04-20", expiryDate: "2026-06-15", status: "expiring-soon", daysToExpiry: 35, certCode: "ATLĐ-N1/24/02180" },
  { id: "cert-004", employeeId: "e-010", employeeName: "Bùi Quốc Tuấn", department: "Công trình", certName: "An toàn làm việc trên cao", issuer: "Trung tâm Huấn luyện ATLĐ HCM", issuedDate: "2023-08-12", expiryDate: "2026-05-20", status: "expiring-soon", daysToExpiry: 9, certCode: "ATCAO/23/00987" },
  { id: "cert-005", employeeId: "e-011", employeeName: "Nguyễn Tiến Sơn", department: "Công trình", certName: "Vận hành thiết bị điện lạnh", issuer: "Trường CĐ KTCN-HCM", issuedDate: "2022-11-05", expiryDate: "2026-05-08", status: "expired", daysToExpiry: -3, certCode: "VHĐL/22/00451" },
  { id: "cert-006", employeeId: "e-012", employeeName: "Phan Văn Đông", department: "Công trình", certName: "An toàn lao động Nhóm 3", issuer: "Cục ATLĐ", issuedDate: "2024-06-15", expiryDate: "2027-06-15", status: "valid", daysToExpiry: 400, certCode: "ATLĐ-N3/24/03821" },
  { id: "cert-007", employeeId: "e-013", employeeName: "Mai Thị Hồng", department: "Công trình", certName: "An toàn lao động Nhóm 3", issuer: "Cục ATLĐ", issuedDate: "2024-08-22", expiryDate: "2027-08-22", status: "valid", daysToExpiry: 468, certCode: "ATLĐ-N3/24/04122" },
  { id: "cert-008", employeeId: "e-014", employeeName: "Lê Văn Khải", department: "Công trình", certName: "An toàn lao động Nhóm 3", issuer: "Cục ATLĐ", issuedDate: "2024-09-08", expiryDate: "2027-09-08", status: "valid", daysToExpiry: 485, certCode: "ATLĐ-N3/24/04582" },
  { id: "cert-009", employeeId: "e-015", employeeName: "Trần Quang Huy", department: "Công trình", certName: "An toàn lao động Nhóm 3", issuer: "Cục ATLĐ", issuedDate: "2025-09-15", expiryDate: "2026-09-15", status: "valid", daysToExpiry: 127, certCode: "ATLĐ-N3/25/06782" },
  { id: "cert-010", employeeId: "e-024", employeeName: "Vũ Đăng Khoa", department: "HSE", certName: "Giảng viên ATLĐ + Sơ cấp cứu", issuer: "Hội ATLĐ Việt Nam", issuedDate: "2023-02-20", expiryDate: "2028-02-20", status: "valid", daysToExpiry: 1015, certCode: "GVATLĐ/23/00128" },
  { id: "cert-011", employeeId: "e-025", employeeName: "Đinh Văn Phước", department: "HSE", certName: "An toàn lao động Nhóm 2", issuer: "Cục ATLĐ", issuedDate: "2024-11-10", expiryDate: "2026-05-25", status: "expiring-soon", daysToExpiry: 14, certCode: "ATLĐ-N2/24/05182" },
];

export const HSE_TRAINING_COURSES = [
  { id: "tc-001", name: "ATLĐ làm việc trên cao Q2", trainer: "Vũ Đăng Khoa", date: "2026-05-12", duration: "4h", capacity: 25, registered: 18, status: "upcoming", required: true },
  { id: "tc-002", name: "Sơ cấp cứu cơ bản", trainer: "Trung tâm 115", date: "2026-05-18", duration: "1 ngày", capacity: 20, registered: 12, status: "upcoming", required: true },
  { id: "tc-003", name: "PCCC – Sử dụng bình chữa cháy", trainer: "Cảnh sát PCCC Q1", date: "2026-05-25", duration: "3h", capacity: 30, registered: 30, status: "full", required: true },
  { id: "tc-004", name: "An toàn điện công trường", trainer: "Vũ Đăng Khoa", date: "2026-04-28", duration: "4h", capacity: 25, registered: 22, status: "completed", required: false },
  { id: "tc-005", name: "Quản lý hóa chất - dung môi", trainer: "Đinh Văn Phước", date: "2026-04-15", duration: "2h", capacity: 15, registered: 12, status: "completed", required: false },
];

// ============ PPE INVENTORY ============
export interface HsePpeItem {
  id: string;
  name: string;
  category: "head" | "eye" | "hand" | "foot" | "body" | "respiratory" | "fall";
  inStock: number;
  issuedThisMonth: number;
  minStock: number;
  unitPrice: number;
  lastRestocked: string;
  status: "ok" | "low" | "out";
}

export const HSE_PPE_INVENTORY: HsePpeItem[] = [
  { id: "ppe-001", name: "Mũ bảo hộ (vàng - QL)", category: "head", inStock: 18, issuedThisMonth: 5, minStock: 10, unitPrice: 85000, lastRestocked: "2026-04-22", status: "ok" },
  { id: "ppe-002", name: "Mũ bảo hộ (trắng - kỹ sư)", category: "head", inStock: 22, issuedThisMonth: 3, minStock: 10, unitPrice: 95000, lastRestocked: "2026-04-22", status: "ok" },
  { id: "ppe-003", name: "Kính bảo hộ trong suốt", category: "eye", inStock: 35, issuedThisMonth: 12, minStock: 15, unitPrice: 45000, lastRestocked: "2026-04-28", status: "ok" },
  { id: "ppe-004", name: "Găng tay vải bạt", category: "hand", inStock: 8, issuedThisMonth: 47, minStock: 30, unitPrice: 12000, lastRestocked: "2026-04-15", status: "low" },
  { id: "ppe-005", name: "Găng tay chống hóa chất", category: "hand", inStock: 0, issuedThisMonth: 8, minStock: 5, unitPrice: 165000, lastRestocked: "2026-03-20", status: "out" },
  { id: "ppe-006", name: "Giày bảo hộ mũi sắt", category: "foot", inStock: 12, issuedThisMonth: 4, minStock: 8, unitPrice: 385000, lastRestocked: "2026-04-30", status: "ok" },
  { id: "ppe-007", name: "Ủng cao su chống điện", category: "foot", inStock: 6, issuedThisMonth: 1, minStock: 5, unitPrice: 220000, lastRestocked: "2026-03-15", status: "ok" },
  { id: "ppe-008", name: "Áo phản quang HSE", category: "body", inStock: 24, issuedThisMonth: 8, minStock: 12, unitPrice: 78000, lastRestocked: "2026-05-02", status: "ok" },
  { id: "ppe-009", name: "Khẩu trang N95", category: "respiratory", inStock: 156, issuedThisMonth: 84, minStock: 100, unitPrice: 15000, lastRestocked: "2026-04-18", status: "ok" },
  { id: "ppe-010", name: "Mặt nạ phòng độc", category: "respiratory", inStock: 3, issuedThisMonth: 1, minStock: 4, unitPrice: 1_250_000, lastRestocked: "2025-12-10", status: "low" },
  { id: "ppe-011", name: "Dây an toàn toàn thân", category: "fall", inStock: 14, issuedThisMonth: 2, minStock: 10, unitPrice: 580000, lastRestocked: "2026-04-08", status: "ok" },
  { id: "ppe-012", name: "Móc an toàn dây 2 đầu", category: "fall", inStock: 5, issuedThisMonth: 1, minStock: 6, unitPrice: 320000, lastRestocked: "2026-03-28", status: "low" },
];

// ============ HSE TASKS — TODOLIST ============
export const HSE_TASKS: Task[] = [
  // Hôm nay 11/05
  { id: "hset-001", title: "Checklist hằng ngày — 4 công trường", type: "task", dueDate: "2026-05-11", dueTime: "07:00", priority: "high", status: "doing", progress: 75, assignee: "Vũ Đăng Khoa", tags: ["checklist", "hằng ngày"], createdAt: "2026-05-11" },
  { id: "hset-002", title: "Điều tra sự cố cháy nhỏ Saigon Pearl", type: "incident", dueDate: "2026-05-11", dueTime: "10:00", endTime: "12:00", location: "Saigon Pearl", priority: "high", status: "todo", assignee: "Vũ Đăng Khoa", tags: ["sự cố", "điều tra"], createdAt: "2026-05-08" },
  { id: "hset-003", title: "Hoàn tất CAR cho sự cố trượt ngã", type: "report", dueDate: "2026-05-11", dueTime: "14:00", priority: "high", status: "todo", assignee: "Đinh Văn Phước", tags: ["CAR", "báo cáo"], createdAt: "2026-05-11" },
  { id: "hset-004", title: "Cấp phát PPE đợt 2/T5 — 28 NV mới", type: "task", dueDate: "2026-05-11", dueTime: "15:30", location: "Kho HSE tầng B1", priority: "medium", status: "todo", assignee: "Đinh Văn Phước", tags: ["PPE"], createdAt: "2026-05-09" },
  // Ngày mai 12/05
  { id: "hset-005", title: "Đào tạo ATLĐ làm việc trên cao Q2", type: "training", dueDate: "2026-05-12", dueTime: "08:00", endTime: "12:00", location: "Vietcombank Bonday + Zoom", priority: "high", status: "todo", assignee: "Vũ Đăng Khoa", tags: ["đào tạo", "ATLĐ"], createdAt: "2026-04-25" },
  { id: "hset-006", title: "Kiểm tra giàn giáo Macky Hotel — định kỳ tuần", type: "site-visit", dueDate: "2026-05-12", dueTime: "14:00", endTime: "16:00", location: "Macky Hotel", priority: "high", status: "todo", assignee: "Đinh Văn Phước", tags: ["kiểm tra", "giàn giáo"], createdAt: "2026-05-05" },
  // 13/05
  { id: "hset-007", title: "Họp tuần HSE với 4 PM dự án", type: "meeting", dueDate: "2026-05-13", dueTime: "09:00", endTime: "10:30", location: "Phòng họp tầng 4", priority: "medium", status: "todo", assignee: "Vũ Đăng Khoa", tags: ["họp tuần"], createdAt: "2026-05-09" },
  { id: "hset-008", title: "Đặt mua bổ sung 50 đôi găng tay vải", type: "task", dueDate: "2026-05-13", priority: "medium", status: "todo", assignee: "Đinh Văn Phước", tags: ["PPE", "đặt hàng"], createdAt: "2026-05-10" },
  // 14/05
  { id: "hset-009", title: "Gia hạn chứng chỉ ATLĐ cho Nguyễn Tiến Sơn", type: "deadline", dueDate: "2026-05-14", priority: "high", status: "todo", assignee: "Vũ Đăng Khoa", tags: ["chứng chỉ", "gia hạn"], createdAt: "2026-05-09" },
  // 15/05
  { id: "hset-010", title: "Báo cáo HSE tháng 5 nộp BOD", type: "deadline", dueDate: "2026-05-15", dueTime: "17:00", priority: "high", status: "todo", assignee: "Vũ Đăng Khoa", tags: ["báo cáo", "BOD"], createdAt: "2026-05-01" },
  // 18/05
  { id: "hset-011", title: "Đào tạo Sơ cấp cứu cơ bản (TT 115)", type: "training", dueDate: "2026-05-18", dueTime: "08:30", endTime: "17:00", location: "Hội trường tầng 5", priority: "high", status: "todo", assignee: "Vũ Đăng Khoa", tags: ["đào tạo", "sơ cấp cứu"], createdAt: "2026-04-20" },
  // 20/05 - Hết hạn cert
  { id: "hset-012", title: "Chứng chỉ làm việc trên cao của Bùi Quốc Tuấn hết hạn", type: "deadline", dueDate: "2026-05-20", priority: "high", status: "todo", assignee: "Đinh Văn Phước", tags: ["chứng chỉ"], createdAt: "2026-04-20" },
  // 25/05
  { id: "hset-013", title: "Đào tạo PCCC + sử dụng bình chữa cháy", type: "training", dueDate: "2026-05-25", dueTime: "13:30", endTime: "16:30", location: "Sân công ty", priority: "high", status: "todo", assignee: "Vũ Đăng Khoa", tags: ["PCCC"], createdAt: "2026-04-15" },
  // 28/05
  { id: "hset-014", title: "Diễn tập sơ tán khẩn cấp Q2", type: "site-visit", dueDate: "2026-05-28", dueTime: "08:00", endTime: "10:00", location: "Toàn bộ công trường", priority: "high", status: "todo", assignee: "Vũ Đăng Khoa", tags: ["diễn tập"], createdAt: "2026-04-30" },
  // Đã xong
  { id: "hset-015", title: "Đóng CAR sự cố cháy tủ điện", type: "report", dueDate: "2026-05-10", priority: "high", status: "done", progress: 100, assignee: "Vũ Đăng Khoa", tags: ["CAR", "đóng"], completedAt: "2026-05-10", createdAt: "2026-05-08" },
  { id: "hset-016", title: "Báo cáo điều tra rò rỉ gas R32", type: "report", dueDate: "2026-05-09", priority: "high", status: "done", progress: 100, assignee: "Đinh Văn Phước", tags: ["sự cố"], completedAt: "2026-05-09", createdAt: "2026-05-07" },
  { id: "hset-017", title: "Cảnh cáo bằng văn bản — Trần Quang Huy", type: "task", dueDate: "2026-05-09", priority: "high", status: "done", progress: 100, assignee: "Vũ Đăng Khoa", tags: ["vi phạm"], completedAt: "2026-05-09", createdAt: "2026-05-09" },
];

// ============ HSE INCIDENT TREND (12 weeks) ============
export const HSE_INCIDENT_TREND = [
  { week: "T08/26", incidents: 0, nearMiss: 2 },
  { week: "T09/26", incidents: 1, nearMiss: 1 },
  { week: "T10/26", incidents: 0, nearMiss: 3 },
  { week: "T11/26", incidents: 2, nearMiss: 1 },
  { week: "T12/26", incidents: 1, nearMiss: 2 },
  { week: "T13/26", incidents: 0, nearMiss: 4 },
  { week: "T14/26", incidents: 1, nearMiss: 1 },
  { week: "T15/26", incidents: 0, nearMiss: 2 },
  { week: "T16/26", incidents: 2, nearMiss: 1 },
  { week: "T17/26", incidents: 1, nearMiss: 0 },
  { week: "T18/26", incidents: 0, nearMiss: 2 },
  { week: "T19/26", incidents: 3, nearMiss: 2 },
];

// ============ HSE KPIs ============
export const HSE_KPIS = {
  daysSinceLastLTI: 13,         // Lost Time Injury
  recordableIncidents30d: HSE_INCIDENTS.length,
  openIncidents: HSE_INCIDENTS.filter((i) => i.status !== "closed").length,
  nearMisses30d: HSE_INCIDENTS.filter((i) => i.severity === "near-miss").length,
  avgChecklistScore: Math.round(
    HSE_CHECKLISTS.reduce((s, c) => s + c.score, 0) / HSE_CHECKLISTS.length
  ),
  checklistsToday: HSE_CHECKLISTS.filter((c) => c.date === "2026-05-11").length,
  expiringCerts: HSE_CERTIFICATIONS.filter((c) => c.status === "expiring-soon")
    .length,
  expiredCerts: HSE_CERTIFICATIONS.filter((c) => c.status === "expired").length,
  trainingsScheduled: 3,
  ppeAlerts: HSE_PPE_INVENTORY.filter((p) => p.status !== "ok").length,
};

// ============ HSE INCIDENTS BY PROJECT ============
export const HSE_INCIDENTS_BY_PROJECT = [
  { project: "Vietcombank Bonday", incidents: 3, color: "#16A34A" },
  { project: "Macky Hotel", incidents: 2, color: "#F97316" },
  { project: "Saigon Pearl", incidents: 1, color: "#0EA5E9" },
  { project: "92 CMT8", incidents: 1, color: "#A855F7" },
];

// ============================================================
// ============ VẬN HÀNH (OPERATIONS) MODULE
// ============================================================

// ============ EQUIPMENT / TOOLS ============
export type EquipStatus = "available" | "in-use" | "maintenance" | "broken" | "retired";
export type EquipCategory = "hand-tool" | "power-tool" | "measure" | "welding" | "ac-equip" | "scaffold" | "hoist" | "safety";

export interface Equipment {
  id: string;
  code: string;
  name: string;
  category: EquipCategory;
  brand: string;
  model: string;
  status: EquipStatus;
  location: string;
  assignedTo?: string;
  project?: string;
  purchaseDate: string;
  warrantyEnd?: string;
  lastMaintenance?: string;
  nextMaintenance?: string;
  utilizationPct: number;     // 0-100, last 30d
  totalHours: number;
  purchasePrice: number;
  serialNo?: string;
}

export const OPS_EQUIPMENT: Equipment[] = [
  { id: "eq-001", code: "EQ-2024-0001", name: "Máy hàn ống đồng", category: "welding", brand: "DIVERSITECH", model: "DT-700", status: "in-use", location: "Vietcombank Bonday – Tầng 8", assignedTo: "Nguyễn Tiến Sơn", project: "Vietcombank Bonday", purchaseDate: "2024-01-15", warrantyEnd: "2027-01-15", lastMaintenance: "2026-04-22", nextMaintenance: "2026-07-22", utilizationPct: 72, totalHours: 1420, purchasePrice: 18_500_000, serialNo: "DT700-24018" },
  { id: "eq-002", code: "EQ-2024-0002", name: "Máy hàn ống đồng", category: "welding", brand: "DIVERSITECH", model: "DT-700", status: "available", location: "Kho HCM – Khu A", purchaseDate: "2024-01-15", warrantyEnd: "2027-01-15", lastMaintenance: "2026-04-25", nextMaintenance: "2026-07-25", utilizationPct: 45, totalHours: 980, purchasePrice: 18_500_000, serialNo: "DT700-24019" },
  { id: "eq-003", code: "EQ-2023-0042", name: "Máy bơm nước (lắp hệ lạnh)", category: "ac-equip", brand: "WILO", model: "MHI-403", status: "in-use", location: "Macky Hotel – Tầng hầm B1", assignedTo: "Nguyễn Văn An", project: "Macky Hotel", purchaseDate: "2023-08-20", warrantyEnd: "2026-08-20", lastMaintenance: "2026-03-15", nextMaintenance: "2026-06-15", utilizationPct: 88, totalHours: 3260, purchasePrice: 32_000_000, serialNo: "WILO-MHI-23042" },
  { id: "eq-004", code: "EQ-2024-0015", name: "Đồng hồ đo áp suất gas", category: "measure", brand: "TESTO", model: "557", status: "in-use", location: "Vietcombank Bonday", assignedTo: "Nguyễn Tiến Sơn", project: "Vietcombank Bonday", purchaseDate: "2024-03-12", warrantyEnd: "2025-03-12", lastMaintenance: "2026-01-20", nextMaintenance: "2026-07-20", utilizationPct: 62, totalHours: 524, purchasePrice: 8_500_000, serialNo: "TESTO-557-24015" },
  { id: "eq-005", code: "EQ-2023-0028", name: "Máy hút chân không 2 cấp", category: "ac-equip", brand: "ROBINAIR", model: "VacuMaster-15CFM", status: "maintenance", location: "Xưởng bảo trì HCM", purchaseDate: "2023-04-08", warrantyEnd: "2026-04-08", lastMaintenance: "2026-05-11", nextMaintenance: "2026-08-11", utilizationPct: 78, totalHours: 2180, purchasePrice: 24_500_000, serialNo: "RA-15CFM-23028" },
  { id: "eq-006", code: "EQ-2024-0033", name: "Khoan rotary 850W", category: "power-tool", brand: "BOSCH", model: "GBH 2-26 DRE", status: "in-use", location: "Saigon Pearl – Tầng 5", assignedTo: "Phan Văn Đông", project: "Saigon Pearl", purchaseDate: "2024-05-18", warrantyEnd: "2026-05-18", lastMaintenance: "2026-04-10", nextMaintenance: "2026-07-10", utilizationPct: 81, totalHours: 1240, purchasePrice: 3_800_000, serialNo: "BOSCH-26DRE-24033" },
  { id: "eq-007", code: "EQ-2022-0012", name: "Máy cắt sắt nguội 14 inch", category: "power-tool", brand: "MAKITA", model: "LC1230", status: "broken", location: "Xưởng bảo trì HCM", purchaseDate: "2022-06-10", warrantyEnd: "2025-06-10", lastMaintenance: "2026-02-05", utilizationPct: 0, totalHours: 4280, purchasePrice: 12_500_000, serialNo: "MK-LC1230-22012" },
  { id: "eq-008", code: "EQ-2024-0048", name: "Giàn giáo nhôm 6m + bánh xe", category: "scaffold", brand: "GENIE", model: "AWP-25S", status: "in-use", location: "Macky Hotel – Tầng 12", project: "Macky Hotel", purchaseDate: "2024-08-22", warrantyEnd: "2026-08-22", lastMaintenance: "2026-04-30", nextMaintenance: "2026-10-30", utilizationPct: 92, totalHours: 1080, purchasePrice: 45_000_000, serialNo: "GENIE-25S-24048" },
  { id: "eq-009", code: "EQ-2023-0067", name: "Máy đo áp suất đa năng", category: "measure", brand: "FLUKE", model: "718-300G", status: "available", location: "Kho HCM – Khu B", purchaseDate: "2023-11-15", warrantyEnd: "2026-11-15", lastMaintenance: "2026-02-28", nextMaintenance: "2026-08-28", utilizationPct: 35, totalHours: 820, purchasePrice: 18_200_000, serialNo: "FLUKE-718-23067" },
  { id: "eq-010", code: "EQ-2024-0072", name: "Pa-lăng xích 2 tấn", category: "hoist", brand: "KITO", model: "M3-CB020", status: "in-use", location: "Vietcombank Bonday – Tầng hầm", assignedTo: "Bùi Quốc Tuấn", project: "Vietcombank Bonday", purchaseDate: "2024-09-10", warrantyEnd: "2026-09-10", lastMaintenance: "2026-03-12", nextMaintenance: "2026-09-12", utilizationPct: 68, totalHours: 640, purchasePrice: 14_500_000, serialNo: "KITO-CB020-24072" },
  { id: "eq-011", code: "EQ-2024-0089", name: "Đầu hàn TIG", category: "welding", brand: "MILLER", model: "Diversion-180", status: "in-use", location: "92 CMT8 – Khu lắp đặt", assignedTo: "Hoàng Minh Đức", project: "92 CMT8", purchaseDate: "2024-11-05", warrantyEnd: "2027-11-05", lastMaintenance: "2026-04-18", nextMaintenance: "2026-10-18", utilizationPct: 58, totalHours: 480, purchasePrice: 28_000_000, serialNo: "MILLER-180-24089" },
  { id: "eq-012", code: "EQ-2023-0091", name: "Máy phát điện 5KVA dự phòng", category: "power-tool", brand: "HONDA", model: "EU65is", status: "available", location: "Kho HCM – Khu A", purchaseDate: "2023-12-18", warrantyEnd: "2025-12-18", lastMaintenance: "2026-05-02", nextMaintenance: "2026-11-02", utilizationPct: 28, totalHours: 320, purchasePrice: 52_000_000, serialNo: "HONDA-EU65-23091" },
];

// ============ VEHICLES / FLEET ============
export type VehicleStatus = "active" | "in-trip" | "maintenance" | "garage" | "out-of-service";
export type VehicleType = "pickup" | "van" | "truck" | "motorbike" | "sedan";

export interface Vehicle {
  id: string;
  plate: string;            // 51A-12345
  name: string;
  type: VehicleType;
  brand: string;
  model: string;
  year: number;
  status: VehicleStatus;
  driver?: string;
  driverPhone?: string;
  currentLocation: string;
  destination?: string;
  fuelLevel: number;        // 0-100
  fuelType: "diesel" | "gasoline";
  odoKm: number;
  lastService: string;
  nextServiceKm: number;
  insuranceEnd: string;
  registrationEnd: string;
  monthlyKm: number;
  monthlyFuelCost: number;
}

export const OPS_VEHICLES: Vehicle[] = [
  { id: "v-001", plate: "51A-12345", name: "Xe BCH dự án 1", type: "pickup", brand: "Toyota", model: "Hilux 2.4", year: 2023, status: "in-trip", driver: "Lê Văn Long", driverPhone: "0901 234 580", currentLocation: "QL1A – Bình Dương", destination: "Vietcombank Bonday", fuelLevel: 65, fuelType: "diesel", odoKm: 42_580, lastService: "2026-03-15", nextServiceKm: 45_000, insuranceEnd: "2026-12-20", registrationEnd: "2027-03-15", monthlyKm: 2_840, monthlyFuelCost: 4_850_000 },
  { id: "v-002", plate: "51A-67890", name: "Xe BCH dự án 2", type: "pickup", brand: "Ford", model: "Ranger Wildtrak", year: 2022, status: "active", driver: "Trần Văn Tâm", driverPhone: "0901 234 581", currentLocation: "Văn phòng HCM", fuelLevel: 88, fuelType: "diesel", odoKm: 68_240, lastService: "2026-04-22", nextServiceKm: 72_000, insuranceEnd: "2026-08-15", registrationEnd: "2026-11-15", monthlyKm: 3_120, monthlyFuelCost: 5_240_000 },
  { id: "v-003", plate: "51C-11122", name: "Xe tải nhỏ chở vật tư", type: "van", brand: "Hyundai", model: "Porter 150", year: 2024, status: "in-trip", driver: "Phạm Văn Mạnh", driverPhone: "0901 234 582", currentLocation: "Kho HCM → Macky Hotel", destination: "Macky Hotel", fuelLevel: 42, fuelType: "diesel", odoKm: 18_460, lastService: "2026-04-10", nextServiceKm: 20_000, insuranceEnd: "2027-02-20", registrationEnd: "2027-02-20", monthlyKm: 2_240, monthlyFuelCost: 3_680_000 },
  { id: "v-004", plate: "51C-22233", name: "Xe tải lớn", type: "truck", brand: "Hino", model: "Dutro 3.5T", year: 2021, status: "maintenance", driver: "Nguyễn Văn Hải", driverPhone: "0901 234 583", currentLocation: "Garage Hino Q.7", fuelLevel: 30, fuelType: "diesel", odoKm: 124_580, lastService: "2026-05-08", nextServiceKm: 130_000, insuranceEnd: "2026-09-10", registrationEnd: "2026-10-10", monthlyKm: 4_280, monthlyFuelCost: 8_420_000 },
  { id: "v-005", plate: "51A-33344", name: "Xe sếp BOD", type: "sedan", brand: "Mercedes", model: "C300", year: 2024, status: "active", driver: "Đinh Văn Khôi", driverPhone: "0901 234 584", currentLocation: "Văn phòng HCM", fuelLevel: 92, fuelType: "gasoline", odoKm: 15_240, lastService: "2026-04-28", nextServiceKm: 20_000, insuranceEnd: "2027-04-28", registrationEnd: "2027-04-28", monthlyKm: 1_240, monthlyFuelCost: 3_120_000 },
  { id: "v-006", plate: "59A1-12345", name: "Xe BCH miền Bắc", type: "pickup", brand: "Mitsubishi", model: "Triton", year: 2023, status: "active", driver: "Vũ Thành Đạt", driverPhone: "0901 234 585", currentLocation: "Văn phòng HN", fuelLevel: 75, fuelType: "diesel", odoKm: 38_120, lastService: "2026-04-05", nextServiceKm: 40_000, insuranceEnd: "2026-07-20", registrationEnd: "2027-01-20", monthlyKm: 2_680, monthlyFuelCost: 4_420_000 },
  { id: "v-007", plate: "51F-44455", name: "Xe máy đưa đón vật tư", type: "motorbike", brand: "Honda", model: "Wave Alpha", year: 2024, status: "active", driver: "Lê Quốc Thành", driverPhone: "0901 234 586", currentLocation: "Văn phòng HCM", fuelLevel: 80, fuelType: "gasoline", odoKm: 8_240, lastService: "2026-04-15", nextServiceKm: 10_000, insuranceEnd: "2027-03-12", registrationEnd: "2027-03-12", monthlyKm: 1_840, monthlyFuelCost: 680_000 },
  { id: "v-008", plate: "51C-55566", name: "Xe tải vật liệu nặng", type: "truck", brand: "Isuzu", model: "QKR 270", year: 2022, status: "garage", driver: "Trần Văn Lâm", driverPhone: "0901 234 587", currentLocation: "Kho HCM", fuelLevel: 55, fuelType: "diesel", odoKm: 87_240, lastService: "2026-04-30", nextServiceKm: 95_000, insuranceEnd: "2026-11-08", registrationEnd: "2027-02-08", monthlyKm: 2_180, monthlyFuelCost: 4_680_000 },
];

// ============ MAINTENANCE SCHEDULE ============
export type MaintType = "preventive" | "corrective" | "calibration" | "inspection";
export type MaintStatus = "scheduled" | "in-progress" | "completed" | "overdue";

export interface MaintenanceRecord {
  id: string;
  code: string;            // MNT-26-05-001
  assetType: "equipment" | "vehicle";
  assetId: string;
  assetName: string;
  type: MaintType;
  status: MaintStatus;
  scheduledDate: string;
  completedDate?: string;
  performedBy?: string;
  vendor?: string;
  description: string;
  cost?: number;
  partsReplaced?: string[];
  hoursTaken?: number;
  nextDate?: string;
}

export const OPS_MAINTENANCE: MaintenanceRecord[] = [
  { id: "mnt-001", code: "MNT-26-05-008", assetType: "equipment", assetId: "eq-005", assetName: "Máy hút chân không 2 cấp ROBINAIR", type: "corrective", status: "in-progress", scheduledDate: "2026-05-11", performedBy: "Đỗ Văn Thanh (KTV)", description: "Sửa motor bơm + thay seal — phát hiện rò khí ở cấp 2", hoursTaken: 4, partsReplaced: ["Seal cấp 2", "Joint O-ring"] },
  { id: "mnt-002", code: "MNT-26-05-007", assetType: "vehicle", assetId: "v-004", assetName: "Xe tải Hino Dutro 3.5T", type: "preventive", status: "in-progress", scheduledDate: "2026-05-08", vendor: "Garage Hino Q.7", description: "Bảo dưỡng định kỳ 125,000km — thay dầu, lọc gió, lọc dầu, kiểm tra phanh" },
  { id: "mnt-003", code: "MNT-26-05-006", assetType: "equipment", assetId: "eq-007", assetName: "Máy cắt sắt MAKITA LC1230", type: "corrective", status: "scheduled", scheduledDate: "2026-05-13", description: "Hỏng motor — cần thay rotor + chổi than. Đã gửi báo giá cho NCC." },
  { id: "mnt-004", code: "MNT-26-05-005", assetType: "vehicle", assetId: "v-001", assetName: "Toyota Hilux 51A-12345", type: "preventive", status: "scheduled", scheduledDate: "2026-05-15", vendor: "Toyota Q.2", description: "Bảo dưỡng 45,000km — thay dầu + lọc + bộ lọc gió", cost: 3_200_000 },
  { id: "mnt-005", code: "MNT-26-05-004", assetType: "equipment", assetId: "eq-004", assetName: "Đồng hồ đo áp suất TESTO 557", type: "calibration", status: "scheduled", scheduledDate: "2026-05-20", vendor: "TESTO VN Service Center", description: "Hiệu chuẩn định kỳ 6 tháng — chứng nhận VILAS", cost: 2_400_000 },
  { id: "mnt-006", code: "MNT-26-05-003", assetType: "vehicle", assetId: "v-002", assetName: "Ford Ranger 51A-67890", type: "preventive", status: "completed", scheduledDate: "2026-04-22", completedDate: "2026-04-22", vendor: "Ford Bình Tân", description: "Bảo dưỡng 65,000km — đầy đủ + thay phanh sau", cost: 8_500_000, hoursTaken: 4 },
  { id: "mnt-007", code: "MNT-26-05-002", assetType: "equipment", assetId: "eq-001", assetName: "Máy hàn DIVERSITECH DT-700", type: "preventive", status: "completed", scheduledDate: "2026-04-22", completedDate: "2026-04-22", performedBy: "Tổ kỹ thuật nội bộ", description: "Vệ sinh + kiểm tra điện cực + thay vòi gas", hoursTaken: 1.5, partsReplaced: ["Vòi gas Argon"] },
  { id: "mnt-008", code: "MNT-26-05-001", assetType: "equipment", assetId: "eq-008", assetName: "Giàn giáo GENIE AWP-25S", type: "inspection", status: "completed", scheduledDate: "2026-04-30", completedDate: "2026-04-30", performedBy: "Bùi Quốc Tuấn (Giám sát)", description: "Kiểm định định kỳ giàn giáo theo TT-04/2017/BLĐTBXH", hoursTaken: 2 },
  { id: "mnt-009", code: "MNT-26-04-022", assetType: "equipment", assetId: "eq-002", assetName: "Máy hàn DIVERSITECH DT-700 (#2)", type: "preventive", status: "overdue", scheduledDate: "2026-05-05", description: "Bảo trì định kỳ — đã quá hạn 7 ngày" },
];

// ============ INVENTORY ============
export type InvCategory = "ac-unit" | "duct" | "pipe" | "wire" | "valve" | "fitting" | "consumable" | "spare-part";
export interface InventoryItem {
  id: string;
  sku: string;             // VT-001
  name: string;
  category: InvCategory;
  unit: string;            // cái, m, kg, hộp
  inStock: number;
  reserved: number;        // dành cho dự án
  available: number;
  minStock: number;
  unitPrice: number;
  warehouse: "HCM" | "HN" | "Cong-truong";
  location: string;        // Kệ A1, Khu B2
  lastIn?: string;
  lastOut?: string;
  movements30d: number;
  status: "ok" | "low" | "out" | "excess";
}

export const OPS_INVENTORY: InventoryItem[] = [
  { id: "inv-001", sku: "VT-AC-001", name: "Dàn lạnh Daikin FCQ 24K BTU", category: "ac-unit", unit: "bộ", inStock: 8, reserved: 6, available: 2, minStock: 4, unitPrice: 18_500_000, warehouse: "HCM", location: "Kệ A1", lastIn: "2026-05-02", lastOut: "2026-05-10", movements30d: 12, status: "ok" },
  { id: "inv-002", sku: "VT-AC-002", name: "Dàn nóng Daikin RZQ 24K BTU", category: "ac-unit", unit: "bộ", inStock: 6, reserved: 6, available: 0, minStock: 4, unitPrice: 22_500_000, warehouse: "HCM", location: "Kệ A2", lastIn: "2026-05-02", lastOut: "2026-05-11", movements30d: 14, status: "out" },
  { id: "inv-003", sku: "VT-AC-003", name: "Dàn lạnh LG VRF 36K BTU", category: "ac-unit", unit: "bộ", inStock: 3, reserved: 0, available: 3, minStock: 2, unitPrice: 28_400_000, warehouse: "HCM", location: "Kệ A3", lastIn: "2026-04-18", movements30d: 4, status: "ok" },
  { id: "inv-004", sku: "VT-OD-001", name: "Ống đồng φ9.52 (3/8\")", category: "pipe", unit: "m", inStock: 480, reserved: 320, available: 160, minStock: 200, unitPrice: 185_000, warehouse: "HCM", location: "Kệ B1", lastIn: "2026-04-28", lastOut: "2026-05-11", movements30d: 480, status: "ok" },
  { id: "inv-005", sku: "VT-OD-002", name: "Ống đồng φ12.7 (1/2\")", category: "pipe", unit: "m", inStock: 240, reserved: 180, available: 60, minStock: 150, unitPrice: 245_000, warehouse: "HCM", location: "Kệ B1", lastIn: "2026-04-28", lastOut: "2026-05-11", movements30d: 320, status: "low" },
  { id: "inv-006", sku: "VT-OD-003", name: "Ống đồng φ15.88 (5/8\")", category: "pipe", unit: "m", inStock: 320, reserved: 100, available: 220, minStock: 100, unitPrice: 320_000, warehouse: "HCM", location: "Kệ B2", lastIn: "2026-04-15", movements30d: 180, status: "ok" },
  { id: "inv-007", sku: "VT-WR-001", name: "Cáp điều khiển 4x1.5mm", category: "wire", unit: "m", inStock: 1240, reserved: 600, available: 640, minStock: 500, unitPrice: 18_500, warehouse: "HCM", location: "Khu C1", lastIn: "2026-04-25", movements30d: 820, status: "ok" },
  { id: "inv-008", sku: "VT-WR-002", name: "Cáp nguồn 3x2.5mm", category: "wire", unit: "m", inStock: 380, reserved: 120, available: 260, minStock: 300, unitPrice: 32_000, warehouse: "HCM", location: "Khu C1", lastIn: "2026-04-20", movements30d: 580, status: "low" },
  { id: "inv-009", sku: "VT-VL-001", name: "Van 1 chiều Honeywell 3/4\"", category: "valve", unit: "cái", inStock: 24, reserved: 18, available: 6, minStock: 10, unitPrice: 850_000, warehouse: "HCM", location: "Kệ D2", lastIn: "2026-04-12", lastOut: "2026-05-09", movements30d: 28, status: "ok" },
  { id: "inv-010", sku: "VT-VL-002", name: "Van điện từ 220V 1/2\"", category: "valve", unit: "cái", inStock: 0, reserved: 12, available: -12, minStock: 8, unitPrice: 1_250_000, warehouse: "HCM", location: "Kệ D2", lastOut: "2026-05-08", movements30d: 18, status: "out" },
  { id: "inv-011", sku: "VT-DT-001", name: "Ống gió tròn φ300 inox", category: "duct", unit: "m", inStock: 84, reserved: 40, available: 44, minStock: 30, unitPrice: 580_000, warehouse: "HCM", location: "Sân C", lastIn: "2026-04-08", movements30d: 65, status: "ok" },
  { id: "inv-012", sku: "VT-DT-002", name: "Co 90° gió φ300", category: "fitting", unit: "cái", inStock: 18, reserved: 8, available: 10, minStock: 12, unitPrice: 320_000, warehouse: "HCM", location: "Kệ D3", lastIn: "2026-04-08", movements30d: 22, status: "ok" },
  { id: "inv-013", sku: "VT-CN-001", name: "Gas R32 (chai 11.3kg)", category: "consumable", unit: "chai", inStock: 6, reserved: 2, available: 4, minStock: 4, unitPrice: 2_400_000, warehouse: "HCM", location: "Kho hóa chất", lastIn: "2026-04-30", lastOut: "2026-05-10", movements30d: 9, status: "ok" },
  { id: "inv-014", sku: "VT-CN-002", name: "Que hàn đồng phốt-pho 2mm", category: "consumable", unit: "hộp", inStock: 28, reserved: 6, available: 22, minStock: 10, unitPrice: 485_000, warehouse: "HCM", location: "Kệ E1", lastIn: "2026-04-18", movements30d: 12, status: "ok" },
  { id: "inv-015", sku: "VT-CN-003", name: "Băng cách nhiệt cao su Armaflex", category: "consumable", unit: "m", inStock: 42, reserved: 30, available: 12, minStock: 40, unitPrice: 78_000, warehouse: "HCM", location: "Kệ E2", lastIn: "2026-04-22", lastOut: "2026-05-11", movements30d: 168, status: "low" },
  { id: "inv-016", sku: "VT-SP-001", name: "Bo mạch điều khiển dàn lạnh Daikin", category: "spare-part", unit: "cái", inStock: 4, reserved: 0, available: 4, minStock: 2, unitPrice: 4_800_000, warehouse: "HCM", location: "Kệ F1 – khóa", lastIn: "2026-03-15", movements30d: 1, status: "ok" },
  { id: "inv-017", sku: "VT-AC-005", name: "Dàn lạnh Mitsubishi 18K (HN)", category: "ac-unit", unit: "bộ", inStock: 12, reserved: 4, available: 8, minStock: 4, unitPrice: 16_800_000, warehouse: "HN", location: "Kệ A1", lastIn: "2026-04-20", movements30d: 6, status: "excess" },
  { id: "inv-018", sku: "VT-OD-005", name: "Ống đồng φ9.52 (HN)", category: "pipe", unit: "m", inStock: 240, reserved: 80, available: 160, minStock: 100, unitPrice: 185_000, warehouse: "HN", location: "Kệ B1", lastIn: "2026-04-25", movements30d: 180, status: "ok" },
];

// ============ INVENTORY MOVEMENTS (recent IO) ============
export interface InvMovement {
  id: string;
  date: string;            // YYYY-MM-DD
  time: string;            // HH:mm
  type: "in" | "out" | "transfer" | "adjust";
  sku: string;
  itemName: string;
  qty: number;
  unit: string;
  fromLocation?: string;
  toLocation?: string;
  refDoc?: string;         // PO-2026-051, GO-2026-114
  performer: string;
  project?: string;
}

export const OPS_INV_MOVEMENTS: InvMovement[] = [
  { id: "mv-001", date: "2026-05-12", time: "08:15", type: "out", sku: "VT-OD-002", itemName: "Ống đồng φ12.7", qty: 40, unit: "m", fromLocation: "Kho HCM", toLocation: "Vietcombank Bonday", refDoc: "GO-2026-114", performer: "Lê Quốc Thành", project: "Vietcombank Bonday" },
  { id: "mv-002", date: "2026-05-12", time: "07:50", type: "out", sku: "VT-CN-003", itemName: "Armaflex", qty: 28, unit: "m", fromLocation: "Kho HCM", toLocation: "Macky Hotel", refDoc: "GO-2026-113", performer: "Phạm Văn Mạnh", project: "Macky Hotel" },
  { id: "mv-003", date: "2026-05-11", time: "16:42", type: "out", sku: "VT-AC-002", itemName: "Dàn nóng Daikin 24K", qty: 2, unit: "bộ", fromLocation: "Kho HCM", toLocation: "Vietcombank Bonday", refDoc: "GO-2026-112", performer: "Lê Quốc Thành", project: "Vietcombank Bonday" },
  { id: "mv-004", date: "2026-05-11", time: "14:30", type: "in", sku: "VT-WR-001", itemName: "Cáp điều khiển 4x1.5", qty: 500, unit: "m", toLocation: "Kho HCM", refDoc: "PO-2026-051", performer: "Phạm Văn Tài" },
  { id: "mv-005", date: "2026-05-11", time: "10:15", type: "transfer", sku: "VT-AC-005", itemName: "Dàn lạnh Mitsubishi 18K", qty: 2, unit: "bộ", fromLocation: "Kho HN", toLocation: "Kho HCM", refDoc: "TF-2026-008", performer: "Vũ Thành Đạt" },
  { id: "mv-006", date: "2026-05-11", time: "09:00", type: "out", sku: "VT-VL-001", itemName: "Van 1 chiều 3/4\"", qty: 6, unit: "cái", fromLocation: "Kho HCM", toLocation: "Saigon Pearl", refDoc: "GO-2026-111", performer: "Lê Quốc Thành", project: "Saigon Pearl" },
  { id: "mv-007", date: "2026-05-10", time: "15:20", type: "out", sku: "VT-OD-001", itemName: "Ống đồng φ9.52", qty: 60, unit: "m", fromLocation: "Kho HCM", toLocation: "Vietcombank Bonday", refDoc: "GO-2026-110", performer: "Phạm Văn Mạnh", project: "Vietcombank Bonday" },
  { id: "mv-008", date: "2026-05-10", time: "11:00", type: "adjust", sku: "VT-CN-001", itemName: "Gas R32", qty: -1, unit: "chai", fromLocation: "Kho HCM", refDoc: "ADJ-2026-003", performer: "Lê Hoàng Cường" },
  { id: "mv-009", date: "2026-05-10", time: "08:30", type: "in", sku: "VT-OD-002", itemName: "Ống đồng φ12.7", qty: 200, unit: "m", toLocation: "Kho HCM", refDoc: "PO-2026-050", performer: "Phạm Văn Tài" },
  { id: "mv-010", date: "2026-05-09", time: "16:00", type: "out", sku: "VT-VL-002", itemName: "Van điện từ 220V", qty: 4, unit: "cái", fromLocation: "Kho HCM", toLocation: "Macky Hotel", refDoc: "GO-2026-109", performer: "Lê Quốc Thành", project: "Macky Hotel" },
];

// ============ OPS TASKS ============
export const OPS_TASKS: Task[] = [
  // Hôm nay 12/05
  { id: "opst-001", title: "Cấp phát 40m ống đồng φ12.7 cho Vietcombank Bonday", type: "material", dueDate: "2026-05-12", dueTime: "08:00", location: "Kho HCM", priority: "high", status: "done", progress: 100, assignee: "Lê Quốc Thành", tags: ["xuất kho"], completedAt: "2026-05-12", createdAt: "2026-05-11" },
  { id: "opst-002", title: "Kiểm tra xe Hino tại garage — bảo dưỡng 125K km", type: "task", dueDate: "2026-05-12", dueTime: "10:00", location: "Garage Hino Q.7", priority: "high", status: "doing", progress: 50, assignee: "Nguyễn Văn Hải", tags: ["xe", "bảo dưỡng"], createdAt: "2026-05-08" },
  { id: "opst-003", title: "Thay seal máy hút chân không ROBINAIR", type: "task", dueDate: "2026-05-12", dueTime: "13:30", endTime: "17:00", location: "Xưởng bảo trì HCM", priority: "high", status: "doing", progress: 65, assignee: "Đỗ Văn Thanh", tags: ["bảo trì", "sửa chữa"], createdAt: "2026-05-11" },
  { id: "opst-004", title: "Đặt mua bổ sung 100m ống đồng φ12.7", type: "task", dueDate: "2026-05-12", priority: "high", status: "todo", assignee: "Lê Hoàng Cường", tags: ["đặt hàng", "vật tư"], createdAt: "2026-05-12" },
  { id: "opst-005", title: "Đặt gấp 20 cái van điện từ 220V — đang OUT OF STOCK", type: "deadline", dueDate: "2026-05-12", dueTime: "17:00", priority: "high", status: "todo", assignee: "Lê Hoàng Cường", tags: ["khẩn", "đặt hàng"], createdAt: "2026-05-11" },
  // Ngày mai 13/05
  { id: "opst-006", title: "Sửa máy cắt sắt MAKITA — thay rotor", type: "task", dueDate: "2026-05-13", dueTime: "09:00", endTime: "11:00", location: "Xưởng bảo trì HCM", priority: "medium", status: "todo", assignee: "Đỗ Văn Thanh", tags: ["sửa chữa"], createdAt: "2026-05-09" },
  { id: "opst-007", title: "Vận chuyển 28m Armaflex + 6 dàn lạnh Daikin tới Macky Hotel", type: "task", dueDate: "2026-05-13", dueTime: "07:30", location: "Kho HCM → Macky Hotel", priority: "high", status: "todo", assignee: "Phạm Văn Mạnh", tags: ["xuất kho", "vận chuyển"], createdAt: "2026-05-11" },
  // 14/05
  { id: "opst-008", title: "Kiểm kê tồn kho Q2 — Kho HCM", type: "task", dueDate: "2026-05-14", dueTime: "08:00", endTime: "17:00", location: "Kho HCM", priority: "medium", status: "todo", assignee: "Lê Hoàng Cường", tags: ["kiểm kê", "quý"], createdAt: "2026-05-01" },
  // 15/05
  { id: "opst-009", title: "Bảo dưỡng định kỳ Hilux 51A-12345 (45K km)", type: "task", dueDate: "2026-05-15", dueTime: "08:30", location: "Toyota Q.2", priority: "medium", status: "todo", assignee: "Lê Văn Long", tags: ["xe", "bảo dưỡng"], createdAt: "2026-05-05" },
  // 20/05
  { id: "opst-010", title: "Hiệu chuẩn đồng hồ áp suất TESTO 557 — VILAS", type: "task", dueDate: "2026-05-20", priority: "medium", status: "todo", assignee: "Nguyễn Tiến Sơn", tags: ["hiệu chuẩn", "thiết bị"], createdAt: "2026-05-09" },
  // 25/05
  { id: "opst-011", title: "Gia hạn bảo hiểm xe 51A-67890 Ford Ranger", type: "deadline", dueDate: "2026-05-25", priority: "medium", status: "todo", assignee: "Đinh Văn Khôi", tags: ["bảo hiểm", "xe"], createdAt: "2026-05-10" },
  // 28/05
  { id: "opst-012", title: "Đánh giá nhà cung cấp vật tư Q2", type: "review", dueDate: "2026-05-28", priority: "low", status: "todo", assignee: "Lê Hoàng Cường", tags: ["đánh giá", "NCC"], createdAt: "2026-05-05" },
  // Đã xong (hôm qua, hôm kia)
  { id: "opst-013", title: "Xuất 2 dàn nóng Daikin cho Bonday", type: "material", dueDate: "2026-05-11", priority: "high", status: "done", progress: 100, assignee: "Lê Quốc Thành", tags: ["xuất kho"], completedAt: "2026-05-11", createdAt: "2026-05-10" },
  { id: "opst-014", title: "Nhập 500m cáp điều khiển 4x1.5 từ NCC TBĐN", type: "material", dueDate: "2026-05-11", priority: "medium", status: "done", progress: 100, assignee: "Phạm Văn Tài", tags: ["nhập kho"], completedAt: "2026-05-11", createdAt: "2026-05-08" },
  { id: "opst-015", title: "Bảo dưỡng Ford Ranger 65K km", type: "task", dueDate: "2026-04-22", priority: "medium", status: "done", progress: 100, assignee: "Trần Văn Tâm", tags: ["bảo dưỡng"], completedAt: "2026-04-22", createdAt: "2026-04-15" },
];

// ============ OPS DASHBOARD DATA ============
export const OPS_EQUIPMENT_UTILIZATION = [
  { day: "T5 7/5", utilization: 68 },
  { day: "T6 8/5", utilization: 72 },
  { day: "T7 9/5", utilization: 24 },
  { day: "CN 10/5", utilization: 18 },
  { day: "T2 11/5", utilization: 81 },
  { day: "T3 12/5", utilization: 74 },
];

export const OPS_FUEL_TREND = [
  { month: "T12/25", cost: 24_200_000, km: 16_840 },
  { month: "T1/26", cost: 26_800_000, km: 18_240 },
  { month: "T2/26", cost: 28_400_000, km: 19_120 },
  { month: "T3/26", cost: 31_200_000, km: 21_480 },
  { month: "T4/26", cost: 33_800_000, km: 23_280 },
  { month: "T5/26", cost: 35_140_000, km: 24_460 },
];

export const OPS_INV_BY_CATEGORY = [
  { category: "Dàn lạnh/nóng", value: 320_400_000, color: "#0EA5E9" },
  { category: "Ống đồng", value: 184_800_000, color: "#16A34A" },
  { category: "Cáp điện", value: 32_180_000, color: "#F59E0B" },
  { category: "Van", value: 35_400_000, color: "#A855F7" },
  { category: "Phụ kiện", value: 28_640_000, color: "#EC4899" },
  { category: "Vật tư tiêu hao", value: 18_240_000, color: "#0F766E" },
];

export const OPS_KPIS = {
  totalEquipment: OPS_EQUIPMENT.length,
  equipmentInUse: OPS_EQUIPMENT.filter((e) => e.status === "in-use").length,
  equipmentBroken: OPS_EQUIPMENT.filter((e) => e.status === "broken" || e.status === "maintenance").length,
  avgUtilization: Math.round(
    OPS_EQUIPMENT.reduce((s, e) => s + e.utilizationPct, 0) / OPS_EQUIPMENT.length
  ),
  totalVehicles: OPS_VEHICLES.length,
  vehiclesInTrip: OPS_VEHICLES.filter((v) => v.status === "in-trip").length,
  vehiclesMaintenance: OPS_VEHICLES.filter((v) => v.status === "maintenance").length,
  totalKm: OPS_VEHICLES.reduce((s, v) => s + v.monthlyKm, 0),
  fuelCostMonth: OPS_VEHICLES.reduce((s, v) => s + v.monthlyFuelCost, 0),
  maintScheduled: OPS_MAINTENANCE.filter((m) => m.status === "scheduled").length,
  maintInProgress: OPS_MAINTENANCE.filter((m) => m.status === "in-progress").length,
  maintOverdue: OPS_MAINTENANCE.filter((m) => m.status === "overdue").length,
  invItems: OPS_INVENTORY.length,
  invLowStock: OPS_INVENTORY.filter((i) => i.status === "low" || i.status === "out").length,
  invValue: OPS_INVENTORY.reduce((s, i) => s + i.inStock * i.unitPrice, 0),
};

// ============================================================
// ============ MAIL — MICROSOFT 365 SYNC
// ============================================================

export type MailAiCategory =
  | "meeting"          // Có lịch họp / gặp gỡ
  | "deadline"         // Có deadline / hạn chót
  | "task"             // Yêu cầu làm việc cụ thể
  | "approval"         // Yêu cầu phê duyệt
  | "info"             // Chỉ thông tin
  | "internal"         // Email nội bộ
  | "external"         // Khách hàng / NCC
  | "spam";

export type MailImportance = "high" | "normal" | "low";
export type MailStatus = "unread" | "read" | "replied" | "forwarded" | "archived";

export interface MailAccount {
  email: string;
  displayName: string;
  provider: "microsoft365" | "google" | "imap";
  tenantId?: string;
  status: "connected" | "syncing" | "error" | "disconnected";
  lastSyncAt: string;        // ISO
  nextSyncAt: string;
  syncIntervalMin: number;
  totalEmails: number;
  inboxCount: number;
  unreadCount: number;
  scopes: string[];
  syncSince: string;          // ngày bắt đầu sync
  diskUsageMb: number;
}

export const MAIL_ACCOUNT: MailAccount = {
  email: "phu.vt@greenmark.vn",
  displayName: "Võ Tấn Phú",
  provider: "microsoft365",
  tenantId: "greenmark.onmicrosoft.com",
  status: "connected",
  lastSyncAt: "2026-05-12T08:42:18+07:00",
  nextSyncAt: "2026-05-12T08:47:00+07:00",
  syncIntervalMin: 5,
  totalEmails: 12_482,
  inboxCount: 247,
  unreadCount: 18,
  scopes: [
    "Mail.Read",
    "Mail.Send",
    "Calendars.ReadWrite",
    "Contacts.Read",
    "offline_access",
  ],
  syncSince: "2024-08-15",
  diskUsageMb: 348,
};

// ============ EMAIL FOLDERS ============
export const MAIL_FOLDERS = [
  { id: "inbox", name: "Hộp thư đến", icon: "Inbox", count: 247, unread: 18, color: "#0EA5E9" },
  { id: "sent", name: "Đã gửi", icon: "Send", count: 1_842, unread: 0, color: "#16A34A" },
  { id: "drafts", name: "Nháp", icon: "FileEdit", count: 4, unread: 0, color: "#94A3B8" },
  { id: "starred", name: "Đánh dấu sao", icon: "Star", count: 32, unread: 3, color: "#F59E0B" },
  { id: "important", name: "Quan trọng", icon: "AlertCircle", count: 86, unread: 5, color: "#DC2626" },
  { id: "archive", name: "Lưu trữ", icon: "Archive", count: 10_184, unread: 0, color: "#A855F7" },
  { id: "spam", name: "Spam", icon: "Trash2", count: 28, unread: 0, color: "#94A3B8" },
];

// ============ EMAILS ============
export interface MailMessage {
  id: string;
  messageId: string;          // ms-graph message ID
  folder: string;
  from: { name: string; email: string };
  to: { name: string; email: string }[];
  cc?: { name: string; email: string }[];
  subject: string;
  preview: string;
  bodyHtml?: string;
  receivedAt: string;
  hasAttachments: boolean;
  attachmentsCount: number;
  status: MailStatus;
  importance: MailImportance;
  isStarred: boolean;
  isFlagged: boolean;
  // AI fields
  aiCategory: MailAiCategory[];
  aiSummary: string;
  aiConfidence: number;       // 0-100
  // Extracted entities
  extractedDate?: string;
  extractedTime?: string;
  extractedLocation?: string;
  extractedParticipants?: string[];
  hasExtractedTask?: boolean;
  linkedCustomer?: string;
  linkedProject?: string;
}

export const MAIL_INBOX: MailMessage[] = [
  // Hôm nay 12/05
  {
    id: "ml-001",
    messageId: "AAMkADAxYTA1MDM2LWY2NWQtNDk2MS04M2YxLTE3NTllMmQzNGZhYwBGAAAAAAA",
    folder: "inbox",
    from: { name: "Trần Minh Tuấn (Vietcombank)", email: "tuan.tm@vietcombank.com.vn" },
    to: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    cc: [{ name: "Vũ Thu Hà", email: "ha.vt@greenmark.vn" }],
    subject: "[Vietcombank Bonday] Lịch họp duyệt thanh toán đợt 1 — 14h thứ 5 (15/05)",
    preview: "Anh Phú ơi, mình confirm họp duyệt thanh toán đợt 1 vào 14h00 thứ 5 ngày 15/05/2026 tại phòng họp tầng 12 trụ sở VCB Bonday. Mời anh + chị Hà + bên dự án...",
    receivedAt: "2026-05-12T08:34:00+07:00",
    hasAttachments: true,
    attachmentsCount: 2,
    status: "unread",
    importance: "high",
    isStarred: true,
    isFlagged: true,
    aiCategory: ["meeting", "external", "deadline"],
    aiSummary: "Lịch họp duyệt thanh toán đợt 1 vào 14h00 thứ 5 (15/05/2026) tại VCB Bonday tầng 12. Yêu cầu mang biên bản nghiệm thu + báo cáo tiến độ.",
    aiConfidence: 96,
    extractedDate: "2026-05-15",
    extractedTime: "14:00",
    extractedLocation: "VCB Bonday – Phòng họp tầng 12",
    extractedParticipants: ["Võ Tấn Phú", "Vũ Thu Hà", "Trần Minh Tuấn"],
    hasExtractedTask: true,
    linkedCustomer: "Vietcombank",
    linkedProject: "Vietcombank Bonday",
  },
  {
    id: "ml-002",
    messageId: "AAMkADAxYTA1MDM2LWY2NWQtNDk2MS04M2Y",
    folder: "inbox",
    from: { name: "Phan Thế Hoàng (BOD)", email: "hoang.pt@greenmark.vn" },
    to: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    subject: "Họp BOD tuần — sáng thứ 2 (19/05) lúc 8h30",
    preview: "Các bạn, BOD họp tuần sáng thứ 2 tới 8h30 tại phòng họp tầng 5. Agenda: Review KPI tháng, tình hình 4 dự án, kế hoạch Q3.",
    receivedAt: "2026-05-12T07:50:00+07:00",
    hasAttachments: false,
    attachmentsCount: 0,
    status: "unread",
    importance: "high",
    isStarred: false,
    isFlagged: false,
    aiCategory: ["meeting", "internal"],
    aiSummary: "Họp BOD tuần thứ 2 (19/05) 8h30 phòng họp tầng 5. Agenda: KPI tháng, 4 dự án, kế hoạch Q3.",
    aiConfidence: 98,
    extractedDate: "2026-05-19",
    extractedTime: "08:30",
    extractedLocation: "Phòng họp tầng 5",
    extractedParticipants: ["Phan Thế Hoàng", "Võ Tấn Phú", "Đặng Quốc Hùng"],
    hasExtractedTask: true,
  },
  {
    id: "ml-003",
    messageId: "AAMkADAxYTA1MDM2LWY2NWQtNDk",
    folder: "inbox",
    from: { name: "Nguyễn Mai Anh (FPT Software)", email: "anh.nm@fpt-software.com.vn" },
    to: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    subject: "RFP — Hệ thống điều hòa văn phòng FPT Tower (2.8 tỷ)",
    preview: "Kính gửi anh Phú, FPT Software mời Greenmark tham gia chào thầu hệ thống điều hòa cho FPT Tower tại Khu công nghệ cao Q9. Hạn nộp HSDT: 25/05/2026...",
    receivedAt: "2026-05-12T07:15:00+07:00",
    hasAttachments: true,
    attachmentsCount: 5,
    status: "read",
    importance: "high",
    isStarred: true,
    isFlagged: true,
    aiCategory: ["external", "deadline", "approval"],
    aiSummary: "FPT Software mời chào thầu hệ thống điều hòa FPT Tower trị giá ~2.8 tỷ. Hạn nộp HSDT 25/05/2026. Đính kèm 5 file: RFP, BOQ, mặt bằng, điều khoản.",
    aiConfidence: 94,
    extractedDate: "2026-05-25",
    hasExtractedTask: true,
    linkedCustomer: "FPT Software",
  },
  {
    id: "ml-004",
    messageId: "AAMkADAxYTA1MDM2LWY",
    folder: "inbox",
    from: { name: "Daikin VN", email: "support@daikin.com.vn" },
    to: [{ name: "Lê Hoàng Cường", email: "cuong.lh@greenmark.vn" }],
    cc: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    subject: "Báo giá dàn lạnh + dàn nóng 24K BTU — đã có lô mới",
    preview: "Greenmark thân mến, lô dàn lạnh Daikin FCQ 24K + dàn nóng RZQ 24K đã về kho. Giá mới: 18.5tr/dàn lạnh, 22.5tr/dàn nóng. Còn 30 bộ. Đặt trước hết tháng 5...",
    receivedAt: "2026-05-12T06:42:00+07:00",
    hasAttachments: true,
    attachmentsCount: 1,
    status: "read",
    importance: "normal",
    isStarred: false,
    isFlagged: false,
    aiCategory: ["external", "info"],
    aiSummary: "Daikin báo có lô dàn lạnh/nóng 24K BTU mới. 18.5tr + 22.5tr/bộ. Còn 30 bộ. Khuyến nghị đặt trước hết tháng 5.",
    aiConfidence: 88,
  },
  // Hôm qua 11/05
  {
    id: "ml-005",
    messageId: "AAMkADAxYTA1MD",
    folder: "inbox",
    from: { name: "Đỗ Mỹ Linh (Macky Hotel)", email: "linh.dm@mackyhotel.com" },
    to: [{ name: "Đặng Quốc Hùng", email: "hung.dq@greenmark.vn" }],
    cc: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    subject: "Khảo sát hiện trạng tầng 12 — 10h00 thứ 6 (16/05)",
    preview: "Chào anh Hùng, em đặt lịch khảo sát hiện trạng tầng 12 vào 10h00 thứ 6 (16/05) để check hệ thống điều hòa. Mời anh + 1 kỹ sư xuống cùng...",
    receivedAt: "2026-05-11T16:42:00+07:00",
    hasAttachments: false,
    attachmentsCount: 0,
    status: "read",
    importance: "high",
    isStarred: false,
    isFlagged: true,
    aiCategory: ["meeting", "external", "task"],
    aiSummary: "Khảo sát hiện trạng tầng 12 Macky Hotel 10h00 thứ 6 (16/05). Yêu cầu dẫn 1 kỹ sư cùng. Check hệ thống điều hòa.",
    aiConfidence: 95,
    extractedDate: "2026-05-16",
    extractedTime: "10:00",
    extractedLocation: "Macky Hotel – Tầng 12",
    hasExtractedTask: true,
    linkedCustomer: "Macky Hotel",
    linkedProject: "Macky Hotel",
  },
  {
    id: "ml-006",
    messageId: "AAMkADAxYTA1MD2",
    folder: "inbox",
    from: { name: "Trần Thị Bình (Kế toán)", email: "binh.tt@greenmark.vn" },
    to: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    subject: "Đề nghị duyệt thanh toán PO-2026-051 cho NCC TBĐN",
    preview: "Anh Phú, đề nghị anh duyệt thanh toán PO-2026-051 cho NCC TBĐN giá trị 142.6tr (cáp điều khiển 500m). Đã đối chiếu biên bản giao nhận và hóa đơn đúng.",
    receivedAt: "2026-05-11T15:18:00+07:00",
    hasAttachments: true,
    attachmentsCount: 3,
    status: "read",
    importance: "high",
    isStarred: false,
    isFlagged: true,
    aiCategory: ["approval", "internal"],
    aiSummary: "Yêu cầu duyệt thanh toán PO-2026-051 cho NCC TBĐN: 142.6tr (cáp điều khiển 500m). Đã đối chiếu đầy đủ.",
    aiConfidence: 92,
    hasExtractedTask: true,
  },
  {
    id: "ml-007",
    messageId: "AAMkADAxYTA1MD3",
    folder: "inbox",
    from: { name: "Phạm Thị Dung (HR)", email: "dung.pt@greenmark.vn" },
    to: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    subject: "Lịch phỏng vấn ứng viên KS điện — 14h thứ 4 (13/05)",
    preview: "Anh Phú, mời anh tham gia phỏng vấn vòng 2 ứng viên Kỹ sư điện vào 14h00 thứ 4 (13/05) tại phòng họp tầng 4. CV đính kèm.",
    receivedAt: "2026-05-11T14:30:00+07:00",
    hasAttachments: true,
    attachmentsCount: 1,
    status: "replied",
    importance: "normal",
    isStarred: false,
    isFlagged: false,
    aiCategory: ["meeting", "internal", "task"],
    aiSummary: "Phỏng vấn vòng 2 KS điện 14h00 thứ 4 (13/05) phòng họp tầng 4. CV đính kèm.",
    aiConfidence: 96,
    extractedDate: "2026-05-13",
    extractedTime: "14:00",
    extractedLocation: "Phòng họp tầng 4",
    extractedParticipants: ["Võ Tấn Phú", "Phạm Thị Dung"],
    hasExtractedTask: true,
  },
  {
    id: "ml-008",
    messageId: "AAMkADAxYTA1MD4",
    folder: "inbox",
    from: { name: "LinkedIn", email: "notifications@linkedin.com" },
    to: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    subject: "5 cơ hội việc làm mới trong lĩnh vực M&E phù hợp với bạn",
    preview: "5 vị trí Project Manager M&E mới đăng tuyển tại HCM. Click để xem chi tiết.",
    receivedAt: "2026-05-11T12:00:00+07:00",
    hasAttachments: false,
    attachmentsCount: 0,
    status: "read",
    importance: "low",
    isStarred: false,
    isFlagged: false,
    aiCategory: ["info", "external"],
    aiSummary: "Email tự động LinkedIn — gợi ý 5 việc làm M&E. Không có hành động cần thực hiện.",
    aiConfidence: 99,
  },
  // Hôm kia 10/05
  {
    id: "ml-009",
    messageId: "AAMkADAxYTA1MD5",
    folder: "inbox",
    from: { name: "Hoàng Minh Đức (PM Bắc)", email: "duc.hm@greenmark.vn" },
    to: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    cc: [{ name: "Đặng Quốc Hùng", email: "hung.dq@greenmark.vn" }],
    subject: "Báo cáo tuần 19 — Dự án Saigon Pearl",
    preview: "Báo cáo tiến độ tuần 19/2026 dự án Saigon Pearl. Hoàn thành 78% tổng tiến độ, vượt kế hoạch 3%. Đính kèm BCTĐ đầy đủ.",
    receivedAt: "2026-05-10T18:20:00+07:00",
    hasAttachments: true,
    attachmentsCount: 2,
    status: "read",
    importance: "normal",
    isStarred: false,
    isFlagged: false,
    aiCategory: ["info", "internal"],
    aiSummary: "BCTĐ tuần 19 Saigon Pearl. Hoàn thành 78% (vượt 3%). Báo cáo đầy đủ trong attachment.",
    aiConfidence: 90,
    linkedProject: "Saigon Pearl",
  },
  {
    id: "ml-010",
    messageId: "AAMkADAxYTA1MD6",
    folder: "inbox",
    from: { name: "Nguyễn Đình Lâm (Công ty XYZ)", email: "lam.nd@xyz-construction.vn" },
    to: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    subject: "Hợp tác làm nhà thầu phụ M&E cho dự án Thủ Thiêm",
    preview: "Chào anh Phú, XYZ Construction đang triển khai dự án phức hợp Thủ Thiêm, cần đối tác M&E. Mời anh trao đổi qua cuộc gọi 30 phút...",
    receivedAt: "2026-05-10T11:00:00+07:00",
    hasAttachments: false,
    attachmentsCount: 0,
    status: "read",
    importance: "normal",
    isStarred: false,
    isFlagged: false,
    aiCategory: ["external", "task"],
    aiSummary: "Công ty XYZ Construction mời hợp tác làm nhà thầu phụ M&E cho dự án Thủ Thiêm. Đề nghị call 30p.",
    aiConfidence: 87,
    hasExtractedTask: true,
  },
  {
    id: "ml-011",
    messageId: "AAMkADAxYTA1MD7",
    folder: "inbox",
    from: { name: "Microsoft Outlook", email: "no-reply@outlook.com" },
    to: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    subject: "Khuyến mãi 50% Microsoft 365 Business Premium",
    preview: "Nâng cấp tài khoản M365 Business Premium chỉ với 50%...",
    receivedAt: "2026-05-09T10:00:00+07:00",
    hasAttachments: false,
    attachmentsCount: 0,
    status: "read",
    importance: "low",
    isStarred: false,
    isFlagged: false,
    aiCategory: ["spam"],
    aiSummary: "Email quảng cáo M365. Đã đánh dấu spam.",
    aiConfidence: 95,
  },
  {
    id: "ml-012",
    messageId: "AAMkADAxYTA1MD8",
    folder: "inbox",
    from: { name: "Vietcombank Tự động", email: "no-reply@vietcombank.com.vn" },
    to: [{ name: "Võ Tấn Phú", email: "phu.vt@greenmark.vn" }],
    subject: "[VCB] Thông báo giao dịch tài khoản 0421000123456",
    preview: "VCB thông báo giao dịch tài khoản. Số dư: 2.480.250.000đ. Giao dịch gần nhất: chuyển khoản đến NCC TBĐN 142.600.000đ ngày 09/05/2026.",
    receivedAt: "2026-05-09T16:45:00+07:00",
    hasAttachments: false,
    attachmentsCount: 0,
    status: "read",
    importance: "normal",
    isStarred: false,
    isFlagged: false,
    aiCategory: ["info"],
    aiSummary: "Thông báo giao dịch VCB. Số dư 2.48 tỷ. Chuyển TBĐN 142.6tr ngày 09/05.",
    aiConfidence: 97,
  },
];

// ============ AUTO-EXTRACTED TASKS (chờ duyệt) ============
export type ExtractTaskStatus = "pending" | "accepted" | "rejected" | "modified";

export interface MailExtractedTask {
  id: string;
  emailId: string;
  emailSubject: string;
  emailFrom: string;
  detectedAt: string;
  status: ExtractTaskStatus;
  taskType: "meeting" | "call" | "deadline" | "site-visit" | "task";
  title: string;
  description: string;
  dueDate: string;
  dueTime?: string;
  endTime?: string;
  location?: string;
  participants?: string[];
  priority: "high" | "medium" | "low";
  aiConfidence: number;
  suggestedReminder: number;     // phút trước
  linkedCustomer?: string;
  linkedProject?: string;
}

export const MAIL_EXTRACTED_TASKS: MailExtractedTask[] = [
  {
    id: "et-001",
    emailId: "ml-001",
    emailSubject: "[Vietcombank Bonday] Lịch họp duyệt thanh toán đợt 1",
    emailFrom: "Trần Minh Tuấn (Vietcombank)",
    detectedAt: "2026-05-12T08:34:24+07:00",
    status: "pending",
    taskType: "meeting",
    title: "Họp duyệt thanh toán đợt 1 Vietcombank Bonday",
    description: "Họp duyệt thanh toán đợt 1 tại VCB Bonday — mang biên bản nghiệm thu + báo cáo tiến độ. Có CC chị Hà.",
    dueDate: "2026-05-15",
    dueTime: "14:00",
    endTime: "16:00",
    location: "VCB Bonday – Phòng họp tầng 12",
    participants: ["Võ Tấn Phú", "Vũ Thu Hà", "Trần Minh Tuấn"],
    priority: "high",
    aiConfidence: 96,
    suggestedReminder: 60,
    linkedCustomer: "Vietcombank",
    linkedProject: "Vietcombank Bonday",
  },
  {
    id: "et-002",
    emailId: "ml-002",
    emailSubject: "Họp BOD tuần — sáng thứ 2 (19/05) lúc 8h30",
    emailFrom: "Phan Thế Hoàng (BOD)",
    detectedAt: "2026-05-12T07:50:18+07:00",
    status: "pending",
    taskType: "meeting",
    title: "Họp BOD tuần — KPI tháng + 4 dự án + kế hoạch Q3",
    description: "Họp BOD tuần thứ 2 (19/05). Agenda: Review KPI tháng, tình hình 4 dự án đang chạy, kế hoạch Q3.",
    dueDate: "2026-05-19",
    dueTime: "08:30",
    endTime: "10:30",
    location: "Phòng họp tầng 5",
    participants: ["Phan Thế Hoàng", "Võ Tấn Phú", "Đặng Quốc Hùng"],
    priority: "high",
    aiConfidence: 98,
    suggestedReminder: 30,
  },
  {
    id: "et-003",
    emailId: "ml-003",
    emailSubject: "RFP — Hệ thống điều hòa văn phòng FPT Tower",
    emailFrom: "Nguyễn Mai Anh (FPT Software)",
    detectedAt: "2026-05-12T07:15:42+07:00",
    status: "pending",
    taskType: "deadline",
    title: "DEADLINE: Nộp HSDT FPT Tower (~2.8 tỷ)",
    description: "Hạn nộp HSDT chào thầu hệ thống điều hòa FPT Tower. Đính kèm 5 file: RFP, BOQ, mặt bằng, điều khoản.",
    dueDate: "2026-05-25",
    dueTime: "17:00",
    priority: "high",
    aiConfidence: 94,
    suggestedReminder: 1440,        // 1 ngày trước
    linkedCustomer: "FPT Software",
  },
  {
    id: "et-004",
    emailId: "ml-005",
    emailSubject: "Khảo sát hiện trạng tầng 12 Macky Hotel",
    emailFrom: "Đỗ Mỹ Linh (Macky Hotel)",
    detectedAt: "2026-05-11T16:42:38+07:00",
    status: "accepted",
    taskType: "site-visit",
    title: "Khảo sát hiện trạng tầng 12 Macky Hotel",
    description: "Khảo sát hiện trạng hệ thống điều hòa tầng 12. Dẫn 1 kỹ sư cùng.",
    dueDate: "2026-05-16",
    dueTime: "10:00",
    endTime: "12:00",
    location: "Macky Hotel – Tầng 12",
    priority: "high",
    aiConfidence: 95,
    suggestedReminder: 60,
    linkedCustomer: "Macky Hotel",
    linkedProject: "Macky Hotel",
  },
  {
    id: "et-005",
    emailId: "ml-006",
    emailSubject: "Đề nghị duyệt thanh toán PO-2026-051",
    emailFrom: "Trần Thị Bình (Kế toán)",
    detectedAt: "2026-05-11T15:18:12+07:00",
    status: "pending",
    taskType: "task",
    title: "Duyệt thanh toán PO-2026-051 cho NCC TBĐN",
    description: "Duyệt thanh toán PO-2026-051 cho NCC TBĐN giá trị 142.6tr (cáp điều khiển 500m). Đã đối chiếu đầy đủ.",
    dueDate: "2026-05-13",
    priority: "high",
    aiConfidence: 92,
    suggestedReminder: 0,
  },
  {
    id: "et-006",
    emailId: "ml-007",
    emailSubject: "Lịch phỏng vấn ứng viên KS điện — 13/05",
    emailFrom: "Phạm Thị Dung (HR)",
    detectedAt: "2026-05-11T14:30:50+07:00",
    status: "accepted",
    taskType: "meeting",
    title: "Phỏng vấn vòng 2 — Kỹ sư điện",
    description: "Phỏng vấn vòng 2 ứng viên Kỹ sư điện. CV đính kèm trong email.",
    dueDate: "2026-05-13",
    dueTime: "14:00",
    endTime: "15:00",
    location: "Phòng họp tầng 4",
    participants: ["Võ Tấn Phú", "Phạm Thị Dung"],
    priority: "medium",
    aiConfidence: 96,
    suggestedReminder: 30,
  },
  {
    id: "et-007",
    emailId: "ml-010",
    emailSubject: "Hợp tác làm nhà thầu phụ M&E cho dự án Thủ Thiêm",
    emailFrom: "Nguyễn Đình Lâm (XYZ Construction)",
    detectedAt: "2026-05-10T11:00:34+07:00",
    status: "rejected",
    taskType: "call",
    title: "Call với XYZ Construction — Thủ Thiêm",
    description: "Call 30p với XYZ Construction về hợp tác M&E dự án Thủ Thiêm.",
    dueDate: "2026-05-14",
    priority: "low",
    aiConfidence: 87,
    suggestedReminder: 0,
  },
];

// ============ AI EXTRACTION RULES ============
export interface MailAiRule {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  category: "meeting" | "deadline" | "task" | "filter";
  keywords: string[];
  action: string;
  confidence: number;
  triggeredCount30d: number;
}

export const MAIL_AI_RULES: MailAiRule[] = [
  {
    id: "rule-001",
    name: "Tự nhận diện lịch họp",
    description: "Phát hiện email chứa lịch họp, gặp gỡ, hẹn cụ thể",
    enabled: true,
    category: "meeting",
    keywords: ["họp", "meeting", "gặp", "lịch", "appointment", "h00", "giờ"],
    action: "Trích xuất → đề xuất tạo task loại 'meeting' + reminder 60p trước",
    confidence: 94,
    triggeredCount30d: 47,
  },
  {
    id: "rule-002",
    name: "Phát hiện deadline",
    description: "Nhận diện hạn nộp, hạn chót trong email",
    enabled: true,
    category: "deadline",
    keywords: ["deadline", "hạn nộp", "hạn chót", "trước ngày", "due", "expire"],
    action: "Trích xuất → đề xuất task loại 'deadline' + reminder 1 ngày trước",
    confidence: 91,
    triggeredCount30d: 23,
  },
  {
    id: "rule-003",
    name: "Khảo sát hiện trường",
    description: "Email yêu cầu xuống công trường khảo sát",
    enabled: true,
    category: "task",
    keywords: ["khảo sát", "site visit", "hiện trường", "xuống", "công trường"],
    action: "Trích xuất → tạo task 'site-visit' + reminder 60p trước",
    confidence: 92,
    triggeredCount30d: 18,
  },
  {
    id: "rule-004",
    name: "Yêu cầu phê duyệt",
    description: "Email từ phòng ban yêu cầu duyệt",
    enabled: true,
    category: "task",
    keywords: ["duyệt", "phê duyệt", "approve", "ký", "xác nhận"],
    action: "Trích xuất → task ưu tiên cao, đề xuất xử lý trong 1-2 ngày",
    confidence: 88,
    triggeredCount30d: 31,
  },
  {
    id: "rule-005",
    name: "Lọc spam tự động",
    description: "Email quảng cáo, newsletter, no-reply",
    enabled: true,
    category: "filter",
    keywords: ["no-reply", "newsletter", "khuyến mãi", "promotion", "unsubscribe"],
    action: "Tự chuyển vào folder Spam",
    confidence: 96,
    triggeredCount30d: 184,
  },
  {
    id: "rule-006",
    name: "Đề mục dự án",
    description: "Tự gắn email vào dự án nếu tiêu đề chứa tên dự án",
    enabled: true,
    category: "task",
    keywords: ["Vietcombank", "Macky Hotel", "Saigon Pearl", "92 CMT8", "Bonday"],
    action: "Tự gắn email vào dự án tương ứng + báo PM dự án",
    confidence: 89,
    triggeredCount30d: 67,
  },
  {
    id: "rule-007",
    name: "Báo cáo tuần / tháng",
    description: "Email đính kèm báo cáo định kỳ",
    enabled: false,
    category: "filter",
    keywords: ["báo cáo tuần", "weekly report", "báo cáo tháng", "BCTĐ"],
    action: "Tự lưu vào folder 'Báo cáo' + đánh dấu đã đọc",
    confidence: 85,
    triggeredCount30d: 0,
  },
];

// ============ MAIL ACTIVITY TREND (14 days) ============
export const MAIL_ACTIVITY_TREND = [
  { day: "T2 28/4", received: 32, sent: 12, extracted: 5 },
  { day: "T3 29/4", received: 28, sent: 15, extracted: 4 },
  { day: "T4 30/4", received: 24, sent: 8, extracted: 3 },
  { day: "T5 1/5", received: 8, sent: 2, extracted: 0 },     // nghỉ lễ
  { day: "T6 2/5", received: 12, sent: 4, extracted: 1 },
  { day: "T7 3/5", received: 4, sent: 1, extracted: 0 },
  { day: "CN 4/5", received: 2, sent: 0, extracted: 0 },
  { day: "T2 5/5", received: 42, sent: 18, extracted: 7 },
  { day: "T3 6/5", received: 38, sent: 22, extracted: 6 },
  { day: "T4 7/5", received: 34, sent: 14, extracted: 5 },
  { day: "T5 8/5", received: 41, sent: 16, extracted: 8 },
  { day: "T6 9/5", received: 28, sent: 12, extracted: 4 },
  { day: "T7 10/5", received: 6, sent: 2, extracted: 0 },
  { day: "CN 11/5", received: 4, sent: 1, extracted: 0 },
];

// ============ MAIL KPIs ============
export const MAIL_KPIS = {
  totalEmails: MAIL_ACCOUNT.totalEmails,
  unreadInbox: MAIL_ACCOUNT.unreadCount,
  emailsToday: MAIL_INBOX.filter((m) => m.receivedAt.startsWith("2026-05-12")).length,
  extractedTasksPending: MAIL_EXTRACTED_TASKS.filter((t) => t.status === "pending").length,
  extractedTasksTotal: MAIL_EXTRACTED_TASKS.length,
  aiAccuracyAvg: Math.round(
    MAIL_INBOX.reduce((s, m) => s + m.aiConfidence, 0) / MAIL_INBOX.length
  ),
  activeRules: MAIL_AI_RULES.filter((r) => r.enabled).length,
  ruleTriggers30d: MAIL_AI_RULES.reduce((s, r) => s + r.triggeredCount30d, 0),
  syncLatencyMs: 1240,
  syncFrequencyMin: MAIL_ACCOUNT.syncIntervalMin,
};

// ============================================================
// ============ FASTWORK INTEGRATION (HR migration)
// ============================================================

export interface FastWorkAccount {
  status: "connected" | "syncing" | "error" | "disconnected";
  tenantId: string;
  apiEndpoint: string;
  workspaceName: string;
  connectedBy: string;
  connectedAt: string;
  lastSyncAt: string;
  nextSyncAt: string;
  syncIntervalMin: number;
  // Migration progress
  totalRecordsInFastWork: number;
  totalRecordsMigrated: number;
  migrationStatus: "planning" | "in-progress" | "completed";
  migrationStartedAt: string;
  estimatedCompletionDate: string;
}

export const FASTWORK_ACCOUNT: FastWorkAccount = {
  status: "connected",
  tenantId: "greenmark-vn",
  apiEndpoint: "https://api.fastwork.vn/v2",
  workspaceName: "Greenmark Engineering",
  connectedBy: "Phạm Thị Dung (HR)",
  connectedAt: "2026-04-15T09:30:00+07:00",
  lastSyncAt: "2026-05-12T08:00:00+07:00",
  nextSyncAt: "2026-05-12T08:30:00+07:00",
  syncIntervalMin: 30,
  totalRecordsInFastWork: 48_240,
  totalRecordsMigrated: 36_180,
  migrationStatus: "in-progress",
  migrationStartedAt: "2026-04-15",
  estimatedCompletionDate: "2026-06-30",
};

// ============ FIELD MAPPINGS ============
export type MappingStatus = "ok" | "warning" | "conflict" | "skipped";
export interface FastWorkFieldMapping {
  id: string;
  module: "employees" | "attendance" | "leave" | "payroll" | "departments";
  fwField: string;
  fwLabel: string;
  fwType: "string" | "number" | "date" | "datetime" | "boolean" | "enum";
  erpField: string;
  erpLabel: string;
  erpType: string;
  transformation?: string;
  status: MappingStatus;
  sampleValue?: string;
  note?: string;
}

export const FASTWORK_FIELD_MAPPINGS: FastWorkFieldMapping[] = [
  // === Employees ===
  { id: "fm-001", module: "employees", fwField: "employee_code", fwLabel: "Mã NV", fwType: "string", erpField: "code", erpLabel: "Mã NV", erpType: "string", status: "ok", sampleValue: "GME-0003" },
  { id: "fm-002", module: "employees", fwField: "full_name", fwLabel: "Họ tên", fwType: "string", erpField: "name", erpLabel: "Họ tên", erpType: "string", status: "ok", sampleValue: "Võ Tấn Phú" },
  { id: "fm-003", module: "employees", fwField: "email_personal", fwLabel: "Email", fwType: "string", erpField: "email", erpLabel: "Email công ty", erpType: "string", status: "warning", sampleValue: "phu.vt@greenmark.vn", note: "FW lưu email cá nhân nhưng ERP cần email công ty — kiểm tra lại 3 NV có email cá nhân" },
  { id: "fm-004", module: "employees", fwField: "phone", fwLabel: "SĐT", fwType: "string", erpField: "phone", erpLabel: "Số điện thoại", erpType: "string", status: "ok", sampleValue: "0901 234 567" },
  { id: "fm-005", module: "employees", fwField: "department_id", fwLabel: "Phòng ban", fwType: "number", erpField: "department", erpLabel: "Phòng ban", erpType: "string", transformation: "ID → tên (lookup)", status: "ok", sampleValue: "Phòng Kinh doanh" },
  { id: "fm-006", module: "employees", fwField: "position_title", fwLabel: "Chức danh", fwType: "string", erpField: "position", erpLabel: "Chức danh", erpType: "string", status: "ok", sampleValue: "Phó Giám đốc Kinh doanh" },
  { id: "fm-007", module: "employees", fwField: "hire_date", fwLabel: "Ngày vào", fwType: "date", erpField: "joinDate", erpLabel: "Ngày vào làm", erpType: "string", transformation: "DD/MM/YYYY → YYYY-MM-DD", status: "ok", sampleValue: "2024-08-15" },
  { id: "fm-008", module: "employees", fwField: "salary_base", fwLabel: "Lương cơ bản", fwType: "number", erpField: "baseSalary", erpLabel: "Lương cơ bản", erpType: "number", status: "ok", sampleValue: "35,000,000" },
  { id: "fm-009", module: "employees", fwField: "employment_status", fwLabel: "Trạng thái", fwType: "enum", erpField: "status", erpLabel: "Trạng thái", erpType: "enum", transformation: "Active→active, Probation→probation, OnLeave→leave, Resigned→resigned", status: "ok", sampleValue: "active" },
  { id: "fm-010", module: "employees", fwField: "manager_id", fwLabel: "Cấp trên", fwType: "number", erpField: "manager", erpLabel: "Quản lý trực tiếp", erpType: "string", transformation: "ID → tên (lookup)", status: "warning", note: "12 NV chưa có quản lý trực tiếp trong FW — cần map thủ công" },

  // === Attendance ===
  { id: "fm-011", module: "attendance", fwField: "attendance_date", fwLabel: "Ngày chấm", fwType: "date", erpField: "date", erpLabel: "Ngày", erpType: "string", status: "ok", sampleValue: "2026-05-12" },
  { id: "fm-012", module: "attendance", fwField: "check_in_time", fwLabel: "Giờ vào", fwType: "datetime", erpField: "checkIn", erpLabel: "Check-in", erpType: "string", transformation: "ISO datetime → HH:mm", status: "ok", sampleValue: "07:45" },
  { id: "fm-013", module: "attendance", fwField: "check_out_time", fwLabel: "Giờ ra", fwType: "datetime", erpField: "checkOut", erpLabel: "Check-out", erpType: "string", transformation: "ISO datetime → HH:mm", status: "ok", sampleValue: "17:30" },
  { id: "fm-014", module: "attendance", fwField: "work_hours", fwLabel: "Số giờ làm", fwType: "number", erpField: "hours", erpLabel: "Giờ công", erpType: "number", status: "ok", sampleValue: "8" },
  { id: "fm-015", module: "attendance", fwField: "attendance_type", fwLabel: "Loại chấm", fwType: "enum", erpField: "status", erpLabel: "Trạng thái", erpType: "enum", transformation: "Present→present, Late→late, Absent→absent, Leave→leave, WFH→wfh", status: "ok", sampleValue: "present" },
  { id: "fm-016", module: "attendance", fwField: "location_gps", fwLabel: "Tọa độ GPS", fwType: "string", erpField: "—", erpLabel: "Chưa map", erpType: "—", status: "skipped", note: "ERP chưa có field GPS — sẽ bổ sung trong v1.1" },
  { id: "fm-017", module: "attendance", fwField: "device_id", fwLabel: "Mã máy chấm công", fwType: "string", erpField: "—", erpLabel: "Chưa map", erpType: "—", status: "skipped", note: "Không cần thiết — đã map qua location" },

  // === Leave requests ===
  { id: "fm-018", module: "leave", fwField: "leave_type_id", fwLabel: "Loại đơn", fwType: "number", erpField: "type", erpLabel: "Loại đơn", erpType: "enum", transformation: "1→annual, 2→sick, 3→personal, 4→wedding, 5→bereavement, 6→maternity, 7→wfh, 8→business", status: "conflict", note: "FW có 12 loại đơn, ERP có 8 — phải gộp 'Đào tạo'+'Hội nghị' về 'business'" },
  { id: "fm-019", module: "leave", fwField: "from_date", fwLabel: "Từ ngày", fwType: "date", erpField: "fromDate", erpLabel: "Từ ngày", erpType: "string", status: "ok", sampleValue: "2026-05-10" },
  { id: "fm-020", module: "leave", fwField: "to_date", fwLabel: "Đến ngày", fwType: "date", erpField: "toDate", erpLabel: "Đến ngày", erpType: "string", status: "ok", sampleValue: "2026-05-14" },
  { id: "fm-021", module: "leave", fwField: "total_days", fwLabel: "Số ngày", fwType: "number", erpField: "days", erpLabel: "Ngày", erpType: "number", status: "ok", sampleValue: "5" },
  { id: "fm-022", module: "leave", fwField: "reason_text", fwLabel: "Lý do", fwType: "string", erpField: "reason", erpLabel: "Lý do", erpType: "string", status: "ok" },
  { id: "fm-023", module: "leave", fwField: "approval_status", fwLabel: "Trạng thái", fwType: "enum", erpField: "status", erpLabel: "Trạng thái", erpType: "enum", transformation: "Pending→pending, Approved→approved, Rejected→rejected", status: "ok", sampleValue: "approved" },

  // === Payroll ===
  { id: "fm-024", module: "payroll", fwField: "payroll_month", fwLabel: "Tháng tính", fwType: "string", erpField: "month", erpLabel: "Tháng", erpType: "string", status: "ok", sampleValue: "2026-05" },
  { id: "fm-025", module: "payroll", fwField: "work_days_actual", fwLabel: "Ngày công thực tế", fwType: "number", erpField: "workDays", erpLabel: "Ngày công", erpType: "number", status: "ok", sampleValue: "22" },
  { id: "fm-026", module: "payroll", fwField: "gross_salary", fwLabel: "Lương gross", fwType: "number", erpField: "—", erpLabel: "Tính tự động", erpType: "—", status: "skipped", note: "ERP tự tính: baseSalary + allowance + overtime + bonus" },
  { id: "fm-027", module: "payroll", fwField: "allowance_total", fwLabel: "Phụ cấp", fwType: "number", erpField: "allowance", erpLabel: "Phụ cấp", erpType: "number", status: "ok" },
  { id: "fm-028", module: "payroll", fwField: "overtime_pay", fwLabel: "Lương tăng ca", fwType: "number", erpField: "overtime", erpLabel: "Tăng ca", erpType: "number", status: "ok" },
  { id: "fm-029", module: "payroll", fwField: "deductions_total", fwLabel: "Khấu trừ", fwType: "number", erpField: "deductions", erpLabel: "Khấu trừ", erpType: "number", transformation: "BHXH+BHYT+TNCN", status: "ok" },
  { id: "fm-030", module: "payroll", fwField: "net_salary", fwLabel: "Lương net", fwType: "number", erpField: "netSalary", erpLabel: "Net lương", erpType: "number", status: "ok" },

  // === Departments ===
  { id: "fm-031", module: "departments", fwField: "dept_code", fwLabel: "Mã phòng", fwType: "string", erpField: "code", erpLabel: "Mã phòng", erpType: "string", status: "ok", sampleValue: "KD" },
  { id: "fm-032", module: "departments", fwField: "dept_name", fwLabel: "Tên phòng", fwType: "string", erpField: "name", erpLabel: "Tên phòng", erpType: "string", status: "ok" },
  { id: "fm-033", module: "departments", fwField: "parent_dept_id", fwLabel: "Phòng cha", fwType: "number", erpField: "parentId", erpLabel: "Phòng cha", erpType: "string", transformation: "ID → ERP ID (lookup)", status: "ok" },
  { id: "fm-034", module: "departments", fwField: "manager_user_id", fwLabel: "Trưởng phòng", fwType: "number", erpField: "managerId", erpLabel: "Manager", erpType: "string", transformation: "FW user ID → ERP user ID", status: "ok" },
];

// ============ SYNC HISTORY ============
export type SyncLogStatus = "success" | "partial" | "failed" | "in-progress";
export interface FastWorkSyncLog {
  id: string;
  startedAt: string;
  endedAt?: string;
  module: string;
  type: "full-import" | "incremental" | "manual";
  status: SyncLogStatus;
  recordsTotal: number;
  recordsSucceeded: number;
  recordsFailed: number;
  recordsSkipped: number;
  durationSec: number;
  triggeredBy: string;
  errorMessage?: string;
  conflicts?: number;
}

export const FASTWORK_SYNC_LOGS: FastWorkSyncLog[] = [
  { id: "sl-001", startedAt: "2026-05-12T08:00:00+07:00", endedAt: "2026-05-12T08:00:14+07:00", module: "Chấm công", type: "incremental", status: "success", recordsTotal: 124, recordsSucceeded: 124, recordsFailed: 0, recordsSkipped: 0, durationSec: 14, triggeredBy: "Auto-scheduler", conflicts: 0 },
  { id: "sl-002", startedAt: "2026-05-12T07:30:00+07:00", endedAt: "2026-05-12T07:30:08+07:00", module: "Chấm công", type: "incremental", status: "success", recordsTotal: 87, recordsSucceeded: 87, recordsFailed: 0, recordsSkipped: 0, durationSec: 8, triggeredBy: "Auto-scheduler" },
  { id: "sl-003", startedAt: "2026-05-12T00:00:00+07:00", endedAt: "2026-05-12T00:02:42+07:00", module: "Toàn bộ", type: "full-import", status: "partial", recordsTotal: 1_842, recordsSucceeded: 1_836, recordsFailed: 2, recordsSkipped: 4, durationSec: 162, triggeredBy: "Cron 00:00 hằng ngày", conflicts: 6, errorMessage: "2 NV có manager_id không tồn tại trong ERP" },
  { id: "sl-004", startedAt: "2026-05-11T08:00:00+07:00", endedAt: "2026-05-11T08:00:11+07:00", module: "Chấm công", type: "incremental", status: "success", recordsTotal: 96, recordsSucceeded: 96, recordsFailed: 0, recordsSkipped: 0, durationSec: 11, triggeredBy: "Auto-scheduler" },
  { id: "sl-005", startedAt: "2026-05-10T14:25:00+07:00", endedAt: "2026-05-10T14:27:18+07:00", module: "Lương tháng 4", type: "manual", status: "success", recordsTotal: 25, recordsSucceeded: 25, recordsFailed: 0, recordsSkipped: 0, durationSec: 138, triggeredBy: "Phạm Thị Dung" },
  { id: "sl-006", startedAt: "2026-05-08T18:00:00+07:00", endedAt: "2026-05-08T18:08:42+07:00", module: "Đơn từ", type: "full-import", status: "failed", recordsTotal: 412, recordsSucceeded: 0, recordsFailed: 412, recordsSkipped: 0, durationSec: 522, triggeredBy: "Phạm Thị Dung", errorMessage: "API timeout — FW server quá tải, đã retry 3 lần" },
  { id: "sl-007", startedAt: "2026-05-08T18:15:00+07:00", endedAt: "2026-05-08T18:18:24+07:00", module: "Đơn từ", type: "full-import", status: "success", recordsTotal: 412, recordsSucceeded: 408, recordsFailed: 0, recordsSkipped: 4, durationSec: 204, triggeredBy: "Phạm Thị Dung (retry)" },
];

// ============ MIGRATION PLAN ============
export interface MigrationStep {
  id: string;
  order: number;
  name: string;
  module: string;
  status: "completed" | "in-progress" | "pending" | "blocked";
  progress: number;        // 0-100
  recordsTotal: number;
  recordsDone: number;
  startedAt?: string;
  completedAt?: string;
  estimatedDays: number;
  description: string;
  blockers?: string[];
}

export const FASTWORK_MIGRATION_PLAN: MigrationStep[] = [
  {
    id: "ms-001",
    order: 1,
    name: "Đồng bộ Phòng ban & Tổ chức",
    module: "departments",
    status: "completed",
    progress: 100,
    recordsTotal: 10,
    recordsDone: 10,
    startedAt: "2026-04-15",
    completedAt: "2026-04-16",
    estimatedDays: 1,
    description: "Import 10 phòng ban + cây tổ chức từ FastWork. Verify hierarchy + manager assignment.",
  },
  {
    id: "ms-002",
    order: 2,
    name: "Đồng bộ Hồ sơ nhân viên",
    module: "employees",
    status: "completed",
    progress: 100,
    recordsTotal: 87,
    recordsDone: 87,
    startedAt: "2026-04-16",
    completedAt: "2026-04-20",
    estimatedDays: 4,
    description: "Import 87 nhân viên gồm thông tin cá nhân, hợp đồng, lương cơ bản. Xác nhận từng record với HR.",
  },
  {
    id: "ms-003",
    order: 3,
    name: "Đồng bộ Chấm công 12 tháng",
    module: "attendance",
    status: "in-progress",
    progress: 88,
    recordsTotal: 32_400,
    recordsDone: 28_512,
    startedAt: "2026-04-20",
    estimatedDays: 14,
    description: "Đang import 12 tháng dữ liệu chấm công (T5/2025 → T5/2026). Có 6 conflicts cần resolve.",
  },
  {
    id: "ms-004",
    order: 4,
    name: "Đồng bộ Đơn từ & Phép",
    module: "leave",
    status: "in-progress",
    progress: 65,
    recordsTotal: 412,
    recordsDone: 268,
    startedAt: "2026-05-05",
    estimatedDays: 7,
    description: "Đơn nghỉ phép, công tác, WFH. Cần map 12 loại đơn FW → 8 loại đơn ERP.",
    blockers: ["12 loại đơn FW chưa khớp 8 loại ERP — chờ HR duyệt mapping"],
  },
  {
    id: "ms-005",
    order: 5,
    name: "Đồng bộ Lương 12 tháng",
    module: "payroll",
    status: "in-progress",
    progress: 42,
    recordsTotal: 1_044,
    recordsDone: 438,
    startedAt: "2026-05-08",
    estimatedDays: 10,
    description: "Bảng lương 12 tháng. Tính lại các thành phần (phụ cấp, OT, thưởng, khấu trừ) theo công thức ERP.",
  },
  {
    id: "ms-006",
    order: 6,
    name: "Kiểm thử song song (Parallel run)",
    module: "all",
    status: "pending",
    progress: 0,
    recordsTotal: 1,
    recordsDone: 0,
    estimatedDays: 30,
    description: "Chạy song song FW + ERP trong 1 tháng (T6/2026). So sánh kết quả chấm công + lương để đảm bảo độ chính xác.",
  },
  {
    id: "ms-007",
    order: 7,
    name: "Đào tạo nhân viên + chuyển đổi UI",
    module: "all",
    status: "pending",
    progress: 0,
    recordsTotal: 87,
    recordsDone: 0,
    estimatedDays: 7,
    description: "Đào tạo 87 NV cách dùng UI chấm công mới của ERP. Phát hướng dẫn + video.",
  },
  {
    id: "ms-008",
    order: 8,
    name: "Tắt FastWork & cleanup",
    module: "all",
    status: "pending",
    progress: 0,
    recordsTotal: 1,
    recordsDone: 0,
    estimatedDays: 1,
    description: "Hủy subscription FastWork. Backup toàn bộ dữ liệu sang ERP. Lưu trữ FW data archive 5 năm.",
  },
];

// ============ DATA CONFLICTS ============
export interface DataConflict {
  id: string;
  module: string;
  recordType: string;
  recordId: string;
  recordName: string;
  field: string;
  fwValue: string;
  erpValue: string;
  detectedAt: string;
  status: "open" | "resolved-fw" | "resolved-erp" | "ignored";
  resolution?: string;
}

export const FASTWORK_CONFLICTS: DataConflict[] = [
  { id: "cf-001", module: "Hồ sơ NV", recordType: "employee", recordId: "GME-0008", recordName: "Nguyễn Văn An", field: "email", fwValue: "an.nv@gmail.com", erpValue: "an.nv@greenmark.vn", detectedAt: "2026-05-10T14:30:00", status: "resolved-erp", resolution: "Dùng email công ty (ERP)" },
  { id: "cf-002", module: "Hồ sơ NV", recordType: "employee", recordId: "GME-0011", recordName: "Nguyễn Tiến Sơn", field: "baseSalary", fwValue: "17,000,000", erpValue: "17,500,000", detectedAt: "2026-05-11T09:15:00", status: "open" },
  { id: "cf-003", module: "Hồ sơ NV", recordType: "employee", recordId: "GME-0014", recordName: "Lê Văn Khải", field: "manager", fwValue: "(null)", erpValue: "Hoàng Minh Đức", detectedAt: "2026-05-11T09:18:00", status: "resolved-erp", resolution: "FW thiếu manager — dùng giá trị ERP" },
  { id: "cf-004", module: "Chấm công", recordType: "attendance", recordId: "GME-0007 — 10/05/2026", recordName: "Đặng Quốc Hùng", field: "check_in", fwValue: "07:48", erpValue: "07:45", detectedAt: "2026-05-11T10:00:00", status: "ignored", resolution: "Chênh lệch <5p — bỏ qua" },
  { id: "cf-005", module: "Đơn từ", recordType: "leave", recordId: "FW-LV-2024-1842", recordName: "Đơn nghỉ phép cũ", field: "type", fwValue: "Hội nghị", erpValue: "(no mapping)", detectedAt: "2026-05-08T18:00:00", status: "open" },
  { id: "cf-006", module: "Lương", recordType: "payroll", recordId: "GME-0012 — T4/2026", recordName: "Phan Văn Đông", field: "overtime", fwValue: "1,200,000", erpValue: "1,180,000", detectedAt: "2026-05-09T11:30:00", status: "open" },
];

// ============ SYNC STATS (last 14 days) ============
export const FASTWORK_SYNC_TREND = [
  { day: "T2 28/4", succeeded: 2_142, failed: 8, skipped: 4 },
  { day: "T3 29/4", succeeded: 1_984, failed: 12, skipped: 6 },
  { day: "T4 30/4", succeeded: 2_280, failed: 4, skipped: 2 },
  { day: "T5 1/5", succeeded: 124, failed: 0, skipped: 0 },
  { day: "T6 2/5", succeeded: 248, failed: 2, skipped: 0 },
  { day: "T7 3/5", succeeded: 86, failed: 0, skipped: 0 },
  { day: "CN 4/5", succeeded: 42, failed: 0, skipped: 0 },
  { day: "T2 5/5", succeeded: 2_480, failed: 14, skipped: 8 },
  { day: "T3 6/5", succeeded: 2_624, failed: 6, skipped: 4 },
  { day: "T4 7/5", succeeded: 2_412, failed: 18, skipped: 12 },
  { day: "T5 8/5", succeeded: 2_348, failed: 412, skipped: 0 },
  { day: "T6 9/5", succeeded: 2_280, failed: 4, skipped: 6 },
  { day: "T7 10/5", succeeded: 124, failed: 0, skipped: 0 },
  { day: "CN 11/5", succeeded: 64, failed: 0, skipped: 0 },
];

// ============ KPIs ============
export const FASTWORK_KPIS = {
  migrationProgress: Math.round(
    (FASTWORK_ACCOUNT.totalRecordsMigrated / FASTWORK_ACCOUNT.totalRecordsInFastWork) * 100
  ),
  daysRemaining: Math.ceil(
    (new Date(FASTWORK_ACCOUNT.estimatedCompletionDate).getTime() - new Date("2026-05-12").getTime()) /
      (1000 * 60 * 60 * 24)
  ),
  totalMappings: FASTWORK_FIELD_MAPPINGS.length,
  okMappings: FASTWORK_FIELD_MAPPINGS.filter((m) => m.status === "ok").length,
  warningMappings: FASTWORK_FIELD_MAPPINGS.filter((m) => m.status === "warning").length,
  conflictMappings: FASTWORK_FIELD_MAPPINGS.filter((m) => m.status === "conflict").length,
  skippedMappings: FASTWORK_FIELD_MAPPINGS.filter((m) => m.status === "skipped").length,
  openConflicts: FASTWORK_CONFLICTS.filter((c) => c.status === "open").length,
  syncs24h: 48,
  recordsSyncedToday: 124,
  avgLatencyMs: 1850,
};

// ============================================================
// ============ MOBILE ATTENDANCE — GPS LOCATION-BASED CHECK-IN
// ============================================================

export type AttLocationStatus = "active" | "inactive" | "draft";
export type AttRuleValue = "allow" | "require" | "deny" | "phone-only" | "device-only";

export interface AttendanceShift {
  id: string;
  name: string;
  startTime: string;       // HH:mm
  endTime: string;
  breakMinutes: number;
}

export interface AttendanceLocation {
  id: string;
  code: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  status: AttLocationStatus;
  salaryRate: number;         // %
  lateToleranceMin: number;   // phút linh động đi muộn
  radiusMeters: number;       // bán kính cho phép chấm công (m)
  shiftIds: string[];
  groupId?: string;
  groupName?: string;
  responsibleDept: string;
  responsiblePerson: string;
  managerName: string;
  // Network whitelist
  macWhitelist: { name: string; mac: string }[];
  ipWhitelist: { name: string; ip: string }[];
  // Visibility time window
  visibleFrom?: string;        // HH:mm — chỉ hiển thị địa điểm trong khoảng này trên app
  visibleTo?: string;
  blockOutsideHours: boolean;
  // ===== Check-IN rules =====
  inOverDistance: AttRuleValue;     // chấm vào vượt khoảng cách
  inPhoto: AttRuleValue;             // chụp ảnh
  inFaceId: "phone-only" | "device-only" | "off"; // kiểm tra FaceID
  inWrongFaceId: AttRuleValue;
  inWrongWifi: AttRuleValue;
  inWrongIp: AttRuleValue;
  // ===== Check-OUT rules =====
  outOverDistance: AttRuleValue;
  outPhoto: AttRuleValue;
  outFaceId: "phone-only" | "device-only" | "off";
  outWrongFaceId: AttRuleValue;
  outWrongWifi: AttRuleValue;
  outWrongIp: AttRuleValue;
  requireMatchInLocation: boolean;   // chấm ra phải đúng địa điểm chấm vào
  requireReconfirmData: boolean;     // yêu cầu xác nhận lại dữ liệu chấm công
  // Stats
  assignedEmployees: number;
  checkInsToday: number;
  totalCheckIns30d: number;
  createdAt: string;
  createdBy: string;
}

export const ATTENDANCE_SHIFTS: AttendanceShift[] = [
  { id: "sh-001", name: "Ca hành chính (8h–17h)", startTime: "08:00", endTime: "17:00", breakMinutes: 60 },
  { id: "sh-002", name: "Ca sáng công trường (6h–14h)", startTime: "06:00", endTime: "14:00", breakMinutes: 60 },
  { id: "sh-003", name: "Ca chiều công trường (14h–22h)", startTime: "14:00", endTime: "22:00", breakMinutes: 60 },
  { id: "sh-004", name: "Ca trực đêm (22h–6h)", startTime: "22:00", endTime: "06:00", breakMinutes: 60 },
  { id: "sh-005", name: "Ca linh hoạt (8h–18h)", startTime: "08:00", endTime: "18:00", breakMinutes: 60 },
];

export const ATTENDANCE_LOCATION_GROUPS = [
  { id: "lg-001", name: "Văn phòng", color: "#0EA5E9", count: 2 },
  { id: "lg-002", name: "Công trường thi công", color: "#F97316", count: 4 },
  { id: "lg-003", name: "Site khách hàng", color: "#A855F7", count: 2 },
  { id: "lg-004", name: "Kho vật tư", color: "#16A34A", count: 2 },
];

export const ATTENDANCE_LOCATIONS: AttendanceLocation[] = [
  {
    id: "loc-001",
    code: "VP-HCM",
    name: "Văn phòng HCM",
    address: "Số 56 Tống Hữu Định, P. Thảo Điền, Q.2, TP.HCM",
    lat: 10.8054, lng: 106.7404,
    status: "active",
    salaryRate: 100,
    lateToleranceMin: 5,
    radiusMeters: 100,
    shiftIds: ["sh-001"],
    groupId: "lg-001", groupName: "Văn phòng",
    responsibleDept: "Phòng Nhân sự",
    responsiblePerson: "Phạm Thị Dung",
    managerName: "Phan Thế Hoàng",
    macWhitelist: [
      { name: "Router Văn phòng HCM", mac: "A4:5E:60:F1:23:8C" },
      { name: "AP Wifi tầng 4", mac: "B8:27:EB:88:7E:15" },
    ],
    ipWhitelist: [
      { name: "Wifi VP HCM", ip: "192.168.1.0/24" },
      { name: "VPN HCM", ip: "10.10.10.0/24" },
    ],
    visibleFrom: "06:00", visibleTo: "20:00", blockOutsideHours: true,
    inOverDistance: "deny", inPhoto: "require", inFaceId: "phone-only", inWrongFaceId: "deny", inWrongWifi: "allow", inWrongIp: "allow",
    outOverDistance: "allow", outPhoto: "require", outFaceId: "phone-only", outWrongFaceId: "allow", outWrongWifi: "allow", outWrongIp: "allow",
    requireMatchInLocation: false, requireReconfirmData: false,
    assignedEmployees: 21, checkInsToday: 18, totalCheckIns30d: 462,
    createdAt: "2026-04-20", createdBy: "Phạm Thị Dung",
  },
  {
    id: "loc-002",
    code: "VP-HN",
    name: "Văn phòng Hà Nội",
    address: "Tầng 8, Tòa nhà MIPEC, 229 Tây Sơn, Đống Đa, Hà Nội",
    lat: 21.0084, lng: 105.8267,
    status: "active",
    salaryRate: 100,
    lateToleranceMin: 5,
    radiusMeters: 80,
    shiftIds: ["sh-001"],
    groupId: "lg-001", groupName: "Văn phòng",
    responsibleDept: "Phòng Nhân sự",
    responsiblePerson: "Hoàng Mai Anh",
    managerName: "Phan Thế Hoàng",
    macWhitelist: [{ name: "Router VP HN", mac: "C0:25:E9:88:14:3A" }],
    ipWhitelist: [{ name: "Wifi VP HN", ip: "192.168.2.0/24" }],
    visibleFrom: "06:00", visibleTo: "20:00", blockOutsideHours: true,
    inOverDistance: "deny", inPhoto: "require", inFaceId: "phone-only", inWrongFaceId: "deny", inWrongWifi: "allow", inWrongIp: "allow",
    outOverDistance: "allow", outPhoto: "require", outFaceId: "phone-only", outWrongFaceId: "allow", outWrongWifi: "allow", outWrongIp: "allow",
    requireMatchInLocation: false, requireReconfirmData: false,
    assignedEmployees: 4, checkInsToday: 4, totalCheckIns30d: 88,
    createdAt: "2026-04-22", createdBy: "Phạm Thị Dung",
  },
  {
    id: "loc-003",
    code: "CT-BONDAY",
    name: "Công trường Vietcombank Bonday",
    address: "33-39 Pasteur, Q.1, TP.HCM",
    lat: 10.7795, lng: 106.7036,
    status: "active",
    salaryRate: 120,             // hệ số công trường
    lateToleranceMin: 10,
    radiusMeters: 200,
    shiftIds: ["sh-002", "sh-003"],
    groupId: "lg-002", groupName: "Công trường thi công",
    responsibleDept: "Phòng Công trình",
    responsiblePerson: "Nguyễn Văn An",
    managerName: "Đặng Quốc Hùng",
    macWhitelist: [],
    ipWhitelist: [],
    visibleFrom: "05:00", visibleTo: "23:00", blockOutsideHours: false,
    inOverDistance: "deny", inPhoto: "require", inFaceId: "phone-only", inWrongFaceId: "deny", inWrongWifi: "allow", inWrongIp: "allow",
    outOverDistance: "allow", outPhoto: "require", outFaceId: "phone-only", outWrongFaceId: "allow", outWrongWifi: "allow", outWrongIp: "allow",
    requireMatchInLocation: true, requireReconfirmData: false,
    assignedEmployees: 18, checkInsToday: 16, totalCheckIns30d: 412,
    createdAt: "2026-04-18", createdBy: "Phạm Thị Dung",
  },
  {
    id: "loc-004",
    code: "CT-MACKY",
    name: "Công trường Macky Hotel",
    address: "Số 14 Tôn Đức Thắng, Q.1, TP.HCM",
    lat: 10.7813, lng: 106.7042,
    status: "active",
    salaryRate: 120,
    lateToleranceMin: 10,
    radiusMeters: 150,
    shiftIds: ["sh-002", "sh-003"],
    groupId: "lg-002", groupName: "Công trường thi công",
    responsibleDept: "Phòng Công trình",
    responsiblePerson: "Bùi Quốc Tuấn",
    managerName: "Đặng Quốc Hùng",
    macWhitelist: [],
    ipWhitelist: [],
    visibleFrom: "05:00", visibleTo: "23:00", blockOutsideHours: false,
    inOverDistance: "deny", inPhoto: "require", inFaceId: "phone-only", inWrongFaceId: "deny", inWrongWifi: "allow", inWrongIp: "allow",
    outOverDistance: "allow", outPhoto: "require", outFaceId: "phone-only", outWrongFaceId: "allow", outWrongWifi: "allow", outWrongIp: "allow",
    requireMatchInLocation: true, requireReconfirmData: false,
    assignedEmployees: 12, checkInsToday: 11, totalCheckIns30d: 284,
    createdAt: "2026-04-19", createdBy: "Phạm Thị Dung",
  },
  {
    id: "loc-005",
    code: "CT-SP",
    name: "Công trường Saigon Pearl",
    address: "92 Nguyễn Hữu Cảnh, P.22, Q.Bình Thạnh, TP.HCM",
    lat: 10.7944, lng: 106.7176,
    status: "active",
    salaryRate: 120,
    lateToleranceMin: 10,
    radiusMeters: 250,
    shiftIds: ["sh-002", "sh-003"],
    groupId: "lg-002", groupName: "Công trường thi công",
    responsibleDept: "Phòng Công trình",
    responsiblePerson: "Hoàng Minh Đức",
    managerName: "Đặng Quốc Hùng",
    macWhitelist: [],
    ipWhitelist: [],
    visibleFrom: "05:00", visibleTo: "23:00", blockOutsideHours: false,
    inOverDistance: "deny", inPhoto: "require", inFaceId: "phone-only", inWrongFaceId: "deny", inWrongWifi: "allow", inWrongIp: "allow",
    outOverDistance: "allow", outPhoto: "require", outFaceId: "phone-only", outWrongFaceId: "allow", outWrongWifi: "allow", outWrongIp: "allow",
    requireMatchInLocation: true, requireReconfirmData: false,
    assignedEmployees: 8, checkInsToday: 6, totalCheckIns30d: 184,
    createdAt: "2026-04-19", createdBy: "Phạm Thị Dung",
  },
  {
    id: "loc-006",
    code: "CT-92CMT8",
    name: "Công trường 92 CMT8",
    address: "92 Cách Mạng Tháng 8, P.7, Q.3, TP.HCM",
    lat: 10.7790, lng: 106.6843,
    status: "active",
    salaryRate: 115,
    lateToleranceMin: 10,
    radiusMeters: 180,
    shiftIds: ["sh-002"],
    groupId: "lg-002", groupName: "Công trường thi công",
    responsibleDept: "Phòng Công trình",
    responsiblePerson: "Nguyễn Văn An",
    managerName: "Đặng Quốc Hùng",
    macWhitelist: [],
    ipWhitelist: [],
    visibleFrom: "05:00", visibleTo: "20:00", blockOutsideHours: false,
    inOverDistance: "deny", inPhoto: "require", inFaceId: "phone-only", inWrongFaceId: "deny", inWrongWifi: "allow", inWrongIp: "allow",
    outOverDistance: "allow", outPhoto: "require", outFaceId: "phone-only", outWrongFaceId: "allow", outWrongWifi: "allow", outWrongIp: "allow",
    requireMatchInLocation: true, requireReconfirmData: false,
    assignedEmployees: 6, checkInsToday: 5, totalCheckIns30d: 142,
    createdAt: "2026-04-20", createdBy: "Phạm Thị Dung",
  },
  {
    id: "loc-007",
    code: "SITE-CHORAY",
    name: "Bệnh viện Chợ Rẫy (KH)",
    address: "201B Nguyễn Chí Thanh, P.12, Q.5, TP.HCM",
    lat: 10.7559, lng: 106.6603,
    status: "active",
    salaryRate: 110,
    lateToleranceMin: 15,
    radiusMeters: 300,             // BV lớn, bán kính rộng hơn
    shiftIds: ["sh-005"],
    groupId: "lg-003", groupName: "Site khách hàng",
    responsibleDept: "Phòng Công trình",
    responsiblePerson: "Nguyễn Tiến Sơn",
    managerName: "Đặng Quốc Hùng",
    macWhitelist: [],
    ipWhitelist: [],
    visibleFrom: "06:00", visibleTo: "22:00", blockOutsideHours: false,
    inOverDistance: "deny", inPhoto: "require", inFaceId: "phone-only", inWrongFaceId: "deny", inWrongWifi: "allow", inWrongIp: "allow",
    outOverDistance: "allow", outPhoto: "require", outFaceId: "phone-only", outWrongFaceId: "allow", outWrongWifi: "allow", outWrongIp: "allow",
    requireMatchInLocation: false, requireReconfirmData: true,    // BV cần xác nhận lại
    assignedEmployees: 3, checkInsToday: 2, totalCheckIns30d: 48,
    createdAt: "2026-05-02", createdBy: "Phạm Thị Dung",
  },
  {
    id: "loc-008",
    code: "SITE-FPT",
    name: "FPT Tower - Khu CNC Q.9",
    address: "Lô T2-1.2, Khu Công nghệ cao, Q.9, TP.HCM",
    lat: 10.8541, lng: 106.7842,
    status: "draft",
    salaryRate: 110,
    lateToleranceMin: 15,
    radiusMeters: 250,
    shiftIds: ["sh-005"],
    groupId: "lg-003", groupName: "Site khách hàng",
    responsibleDept: "Phòng Kinh doanh",
    responsiblePerson: "Vũ Thu Hà",
    managerName: "Võ Tấn Phú",
    macWhitelist: [],
    ipWhitelist: [],
    visibleFrom: "07:00", visibleTo: "19:00", blockOutsideHours: true,
    inOverDistance: "deny", inPhoto: "require", inFaceId: "phone-only", inWrongFaceId: "deny", inWrongWifi: "allow", inWrongIp: "allow",
    outOverDistance: "allow", outPhoto: "require", outFaceId: "phone-only", outWrongFaceId: "allow", outWrongWifi: "allow", outWrongIp: "allow",
    requireMatchInLocation: false, requireReconfirmData: true,
    assignedEmployees: 0, checkInsToday: 0, totalCheckIns30d: 0,
    createdAt: "2026-05-10", createdBy: "Vũ Thu Hà",
  },
  {
    id: "loc-009",
    code: "KHO-HCM",
    name: "Kho vật tư HCM",
    address: "Lô A3, KCN Tân Bình, Q.Tân Bình, TP.HCM",
    lat: 10.8056, lng: 106.6470,
    status: "active",
    salaryRate: 100,
    lateToleranceMin: 5,
    radiusMeters: 120,
    shiftIds: ["sh-001"],
    groupId: "lg-004", groupName: "Kho vật tư",
    responsibleDept: "Phòng Mua hàng",
    responsiblePerson: "Phạm Văn Tài",
    managerName: "Lê Hoàng Cường",
    macWhitelist: [{ name: "Router Kho HCM", mac: "D4:25:8B:A0:12:7F" }],
    ipWhitelist: [{ name: "Wifi Kho", ip: "192.168.5.0/24" }],
    visibleFrom: "06:00", visibleTo: "20:00", blockOutsideHours: true,
    inOverDistance: "deny", inPhoto: "require", inFaceId: "phone-only", inWrongFaceId: "deny", inWrongWifi: "allow", inWrongIp: "allow",
    outOverDistance: "allow", outPhoto: "require", outFaceId: "phone-only", outWrongFaceId: "allow", outWrongWifi: "allow", outWrongIp: "allow",
    requireMatchInLocation: true, requireReconfirmData: false,
    assignedEmployees: 3, checkInsToday: 3, totalCheckIns30d: 68,
    createdAt: "2026-04-23", createdBy: "Phạm Thị Dung",
  },
  {
    id: "loc-010",
    code: "KHO-HN",
    name: "Kho vật tư Hà Nội",
    address: "KCN Sài Đồng, Q.Long Biên, Hà Nội",
    lat: 21.0271, lng: 105.9094,
    status: "active",
    salaryRate: 100,
    lateToleranceMin: 5,
    radiusMeters: 100,
    shiftIds: ["sh-001"],
    groupId: "lg-004", groupName: "Kho vật tư",
    responsibleDept: "Phòng Mua hàng",
    responsiblePerson: "Vũ Thành Đạt",
    managerName: "Lê Hoàng Cường",
    macWhitelist: [],
    ipWhitelist: [],
    visibleFrom: "06:00", visibleTo: "20:00", blockOutsideHours: true,
    inOverDistance: "deny", inPhoto: "require", inFaceId: "phone-only", inWrongFaceId: "deny", inWrongWifi: "allow", inWrongIp: "allow",
    outOverDistance: "allow", outPhoto: "require", outFaceId: "phone-only", outWrongFaceId: "allow", outWrongWifi: "allow", outWrongIp: "allow",
    requireMatchInLocation: true, requireReconfirmData: false,
    assignedEmployees: 1, checkInsToday: 1, totalCheckIns30d: 22,
    createdAt: "2026-04-23", createdBy: "Phạm Thị Dung",
  },
];

// ============ MOBILE CHECK-IN EVENTS (live feed) ============
export type MobileCheckType = "in" | "out";
export type MobileCheckResult =
  | "ok"               // Hợp lệ
  | "late"             // Muộn (trong tolerance)
  | "very-late"        // Quá muộn — vượt tolerance
  | "far-distance"     // Vượt khoảng cách cho phép
  | "wrong-face"       // FaceID sai
  | "wrong-network"    // Sai wifi/IP
  | "pending";          // Chờ duyệt

export interface MobileCheckEvent {
  id: string;
  timestamp: string;        // ISO
  employeeId: string;
  employeeName: string;
  locationId: string;
  locationName: string;
  type: MobileCheckType;
  result: MobileCheckResult;
  distanceFromLocationM: number;    // distance to location center
  hasPhoto: boolean;
  faceIdMatched: boolean;
  wifiSsid?: string;
  deviceModel: string;
  appVersion: string;
  ipAddress: string;
  lat: number;
  lng: number;
  batteryPct?: number;
  note?: string;
}

export const MOBILE_CHECK_EVENTS: MobileCheckEvent[] = [
  { id: "ck-001", timestamp: "2026-05-12T08:42:14+07:00", employeeId: "e-011", employeeName: "Nguyễn Tiến Sơn", locationId: "loc-007", locationName: "Bệnh viện Chợ Rẫy", type: "in", result: "ok", distanceFromLocationM: 24, hasPhoto: true, faceIdMatched: true, deviceModel: "iPhone 14 Pro", appVersion: "1.2.4", ipAddress: "171.245.10.42", lat: 10.7561, lng: 106.6605, batteryPct: 78 },
  { id: "ck-002", timestamp: "2026-05-12T08:31:08+07:00", employeeId: "e-010", employeeName: "Bùi Quốc Tuấn", locationId: "loc-003", locationName: "VCB Bonday", type: "in", result: "late", distanceFromLocationM: 12, hasPhoto: true, faceIdMatched: true, deviceModel: "Samsung Galaxy S23", appVersion: "1.2.4", ipAddress: "27.65.142.18", lat: 10.7796, lng: 106.7038, batteryPct: 64, note: "Muộn 6 phút (trong tolerance 10p)" },
  { id: "ck-003", timestamp: "2026-05-12T08:18:42+07:00", employeeId: "e-014", employeeName: "Lê Văn Khải", locationId: "loc-003", locationName: "VCB Bonday", type: "in", result: "ok", distanceFromLocationM: 38, hasPhoto: true, faceIdMatched: true, deviceModel: "OPPO Reno 8", appVersion: "1.2.4", ipAddress: "14.241.55.92", lat: 10.7798, lng: 106.7040, batteryPct: 82 },
  { id: "ck-004", timestamp: "2026-05-12T08:15:22+07:00", employeeId: "e-022", employeeName: "Nguyễn Thị Lan", locationId: "loc-001", locationName: "VP HCM", type: "in", result: "wrong-face", distanceFromLocationM: 5, hasPhoto: true, faceIdMatched: false, wifiSsid: "GME_WIFI_4F", deviceModel: "iPhone 13", appVersion: "1.2.4", ipAddress: "192.168.1.84", lat: 10.8053, lng: 106.7403, batteryPct: 91, note: "FaceID không khớp — cần xác minh lại" },
  { id: "ck-005", timestamp: "2026-05-12T07:58:30+07:00", employeeId: "e-008", employeeName: "Nguyễn Văn An", locationId: "loc-003", locationName: "VCB Bonday", type: "in", result: "ok", distanceFromLocationM: 18, hasPhoto: true, faceIdMatched: true, deviceModel: "iPhone 15", appVersion: "1.2.4", ipAddress: "171.245.10.66", lat: 10.7795, lng: 106.7035, batteryPct: 88 },
  { id: "ck-006", timestamp: "2026-05-12T07:52:18+07:00", employeeId: "e-004", employeeName: "Vũ Thu Hà", locationId: "loc-001", locationName: "VP HCM", type: "in", result: "ok", distanceFromLocationM: 8, hasPhoto: true, faceIdMatched: true, wifiSsid: "GME_WIFI_4F", deviceModel: "iPhone 14", appVersion: "1.2.4", ipAddress: "192.168.1.42", lat: 10.8055, lng: 106.7405, batteryPct: 96 },
  { id: "ck-007", timestamp: "2026-05-12T07:48:55+07:00", employeeId: "e-007", employeeName: "Đặng Quốc Hùng", locationId: "loc-001", locationName: "VP HCM", type: "in", result: "ok", distanceFromLocationM: 6, hasPhoto: true, faceIdMatched: true, wifiSsid: "GME_WIFI_4F", deviceModel: "Samsung Galaxy S24 Ultra", appVersion: "1.2.4", ipAddress: "192.168.1.18", lat: 10.8054, lng: 106.7405, batteryPct: 72 },
  { id: "ck-008", timestamp: "2026-05-12T07:45:12+07:00", employeeId: "e-012", employeeName: "Phan Văn Đông", locationId: "loc-003", locationName: "VCB Bonday", type: "in", result: "far-distance", distanceFromLocationM: 482, hasPhoto: true, faceIdMatched: true, deviceModel: "Xiaomi Redmi 12", appVersion: "1.2.3", ipAddress: "27.65.142.224", lat: 10.7758, lng: 106.7012, batteryPct: 54, note: "Cách điểm chấm công 482m (vượt 282m) — chờ duyệt" },
  { id: "ck-009", timestamp: "2026-05-12T07:42:08+07:00", employeeId: "e-013", employeeName: "Mai Thị Hồng", locationId: "loc-002", locationName: "VP HN", type: "in", result: "ok", distanceFromLocationM: 14, hasPhoto: true, faceIdMatched: true, wifiSsid: "GME_HN_WIFI", deviceModel: "iPhone 13", appVersion: "1.2.4", ipAddress: "192.168.2.42", lat: 21.0086, lng: 105.8268, batteryPct: 83 },
  { id: "ck-010", timestamp: "2026-05-12T07:38:42+07:00", employeeId: "e-009", employeeName: "Hoàng Minh Đức", locationId: "loc-002", locationName: "VP HN", type: "in", result: "ok", distanceFromLocationM: 22, hasPhoto: true, faceIdMatched: true, wifiSsid: "GME_HN_WIFI", deviceModel: "iPhone 14 Pro", appVersion: "1.2.4", ipAddress: "192.168.2.12", lat: 21.0082, lng: 105.8268, batteryPct: 78 },
  // Check-out hôm qua
  { id: "ck-011", timestamp: "2026-05-11T17:42:24+07:00", employeeId: "e-008", employeeName: "Nguyễn Văn An", locationId: "loc-003", locationName: "VCB Bonday", type: "out", result: "ok", distanceFromLocationM: 25, hasPhoto: true, faceIdMatched: true, deviceModel: "iPhone 15", appVersion: "1.2.4", ipAddress: "171.245.10.66", lat: 10.7798, lng: 106.7037, batteryPct: 32 },
  { id: "ck-012", timestamp: "2026-05-11T17:35:18+07:00", employeeId: "e-004", employeeName: "Vũ Thu Hà", locationId: "loc-001", locationName: "VP HCM", type: "out", result: "ok", distanceFromLocationM: 12, hasPhoto: true, faceIdMatched: true, wifiSsid: "GME_WIFI_4F", deviceModel: "iPhone 14", appVersion: "1.2.4", ipAddress: "192.168.1.42", lat: 10.8056, lng: 106.7406, batteryPct: 41 },
];

// ============ Attendance config KPIs ============
export const ATT_CONFIG_KPIS = {
  totalLocations: ATTENDANCE_LOCATIONS.length,
  activeLocations: ATTENDANCE_LOCATIONS.filter((l) => l.status === "active").length,
  draftLocations: ATTENDANCE_LOCATIONS.filter((l) => l.status === "draft").length,
  totalAssigned: ATTENDANCE_LOCATIONS.reduce((s, l) => s + l.assignedEmployees, 0),
  checkInsToday: ATTENDANCE_LOCATIONS.reduce((s, l) => s + l.checkInsToday, 0),
  checkIns30d: ATTENDANCE_LOCATIONS.reduce((s, l) => s + l.totalCheckIns30d, 0),
  pendingApprovals: MOBILE_CHECK_EVENTS.filter((e) => e.result === "far-distance" || e.result === "wrong-face").length,
  avgFaceIdMatchRate: 94,
  flaggedToday: MOBILE_CHECK_EVENTS.filter((e) => e.result === "wrong-face" || e.result === "far-distance" || e.result === "very-late").length,
};

// ============================================================
// ============ CRM EXTENSIONS — PIPELINE · CONTRACTS · ACTIVITIES · REPORTS
// ============================================================

// ============ DEAL PIPELINE ============
export type DealStage = "qualified" | "proposal" | "negotiation" | "review" | "won" | "lost";

export interface PipelineDeal {
  id: string;
  code: string;             // DEAL-2026-0042
  title: string;
  customer: string;
  customerLogo?: string;
  contactName: string;
  contactPhone: string;
  value: number;            // VND
  probability: number;      // %
  stage: DealStage;
  ownerName: string;
  ownerRole: string;
  expectedClose: string;
  daysInStage: number;
  source: "website" | "referral" | "cold-call" | "event" | "linkedin" | "existing";
  productCategory: string;
  competitors?: string[];
  riskLevel: "low" | "medium" | "high";
  lastActivity?: string;
  nextAction?: string;
  nextActionDue?: string;
  tags: string[];
}

export const PIPELINE_DEALS: PipelineDeal[] = [
  // QUALIFIED (5 deals)
  { id: "d-001", code: "DEAL-2026-0048", title: "Hệ thống điều hòa văn phòng FPT Tower", customer: "FPT Software", contactName: "Nguyễn Mai Anh", contactPhone: "0902 555 110", value: 2_800_000_000, probability: 25, stage: "qualified", ownerName: "Võ Tấn Phú", ownerRole: "BDD", expectedClose: "2026-07-15", daysInStage: 3, source: "linkedin", productCategory: "HVAC - VRV/VRF", competitors: ["REE M&E", "Searefico"], riskLevel: "medium", lastActivity: "Email RFP nhận hôm nay", nextAction: "Khảo sát hiện trường + chốt scope", nextActionDue: "2026-05-18", tags: ["RFP", "khu CNC", "lớn"] },
  { id: "d-002", code: "DEAL-2026-0047", title: "Bảo trì hệ thống lạnh BIDV", customer: "BIDV Q.1", contactName: "Đỗ Văn Phong", contactPhone: "0903 111 845", value: 480_000_000, probability: 30, stage: "qualified", ownerName: "Trương Văn Long", ownerRole: "BDS", expectedClose: "2026-06-10", daysInStage: 5, source: "referral", productCategory: "Maintenance - Annual", riskLevel: "low", nextAction: "Gửi proposal bảo trì 12 tháng", nextActionDue: "2026-05-15", tags: ["bảo trì", "ngân hàng"] },
  { id: "d-003", code: "DEAL-2026-0046", title: "Lắp đặt M&E văn phòng Techcombank Q.7", customer: "Techcombank", contactName: "Phạm Quốc Bảo", contactPhone: "0901 778 442", value: 1_650_000_000, probability: 35, stage: "qualified", ownerName: "Võ Tấn Phú", ownerRole: "BDD", expectedClose: "2026-08-20", daysInStage: 7, source: "existing", productCategory: "M&E Full", riskLevel: "low", nextAction: "Bóc tách BOQ + gửi báo giá sơ bộ", nextActionDue: "2026-05-16", tags: ["khách cũ", "TCB"] },
  { id: "d-004", code: "DEAL-2026-0045", title: "Nâng cấp hệ thống thông gió KCN Tân Bình", customer: "Công ty CP Tân Bình IZ", contactName: "Trần Thị Mai", contactPhone: "0908 224 776", value: 920_000_000, probability: 20, stage: "qualified", ownerName: "Vũ Thu Hà", ownerRole: "BDS", expectedClose: "2026-08-30", daysInStage: 12, source: "cold-call", productCategory: "Ventilation", competitors: ["REE M&E"], riskLevel: "high", nextAction: "Đặt lịch khảo sát hiện trạng", nextActionDue: "2026-05-19", tags: ["KCN"] },
  { id: "d-005", code: "DEAL-2026-0044", title: "Hệ thống điều hòa shophouse Vinhomes", customer: "Vinhomes Grand Park", contactName: "Lê Anh Tuấn", contactPhone: "0907 663 118", value: 240_000_000, probability: 40, stage: "qualified", ownerName: "Trương Văn Long", ownerRole: "BDS", expectedClose: "2026-06-05", daysInStage: 2, source: "website", productCategory: "Residential", riskLevel: "low", nextAction: "Tư vấn dàn lạnh + báo giá nhanh", nextActionDue: "2026-05-14", tags: ["residential"] },

  // PROPOSAL (4 deals)
  { id: "d-006", code: "DEAL-2026-0042", title: "M&E văn phòng Vietcombank Bonday", customer: "Vietcombank", contactName: "Trần Minh Tuấn", contactPhone: "0901 222 333", value: 1_250_000_000, probability: 65, stage: "proposal", ownerName: "Vũ Thu Hà", ownerRole: "BDS", expectedClose: "2026-05-25", daysInStage: 4, source: "referral", productCategory: "M&E Full", competitors: ["Searefico"], riskLevel: "low", lastActivity: "Họp duyệt thanh toán 15/05", nextAction: "Follow-up sau buổi họp", nextActionDue: "2026-05-16", tags: ["VIP", "VCB", "đang triển khai"] },
  { id: "d-007", code: "DEAL-2026-0041", title: "Hệ thống lạnh khách sạn Macky", customer: "Macky Hotel Group", contactName: "Đỗ Mỹ Linh", contactPhone: "0904 887 221", value: 1_850_000_000, probability: 55, stage: "proposal", ownerName: "Vũ Thu Hà", ownerRole: "BDS", expectedClose: "2026-06-15", daysInStage: 8, source: "existing", productCategory: "HVAC - Centralized", riskLevel: "medium", lastActivity: "Khảo sát hiện trạng tầng 12 ngày 16/05", nextAction: "Hoàn thiện báo giá sau khảo sát", nextActionDue: "2026-05-17", tags: ["hotel", "VRV"] },
  { id: "d-008", code: "DEAL-2026-0040", title: "Lắp đặt điều hòa văn phòng Saigon Pearl", customer: "Saigon Pearl PMC", contactName: "Hoàng Thị Trang", contactPhone: "0905 442 119", value: 780_000_000, probability: 60, stage: "proposal", ownerName: "Vũ Thu Hà", ownerRole: "BDS", expectedClose: "2026-05-30", daysInStage: 6, source: "referral", productCategory: "HVAC - Split", riskLevel: "low", nextAction: "Trình BG cho BQT", nextActionDue: "2026-05-15", tags: ["BQT chung cư"] },
  { id: "d-009", code: "DEAL-2026-0039", title: "Hệ thống làm mát data center BIDV Tower", customer: "BIDV Tower", contactName: "Nguyễn Văn Đức", contactPhone: "0906 117 884", value: 3_400_000_000, probability: 50, stage: "proposal", ownerName: "Võ Tấn Phú", ownerRole: "BDD", expectedClose: "2026-09-30", daysInStage: 14, source: "existing", productCategory: "Data Center Cooling", competitors: ["Searefico", "REE M&E"], riskLevel: "high", nextAction: "Trình BG technical + commercial", nextActionDue: "2026-05-22", tags: ["DC cooling", "lớn", "VIP"] },

  // NEGOTIATION (3 deals)
  { id: "d-010", code: "DEAL-2026-0036", title: "Thi công M&E shophouse Phú Mỹ Hưng", customer: "PMH Investment", contactName: "Vũ Thu Trang", contactPhone: "0901 553 776", value: 580_000_000, probability: 75, stage: "negotiation", ownerName: "Trương Văn Long", ownerRole: "BDS", expectedClose: "2026-05-20", daysInStage: 3, source: "website", productCategory: "Residential M&E", riskLevel: "low", lastActivity: "KH yêu cầu giảm giá 5%", nextAction: "Đàm phán giá + điều khoản thanh toán", nextActionDue: "2026-05-14", tags: ["đàm phán giá"] },
  { id: "d-011", code: "DEAL-2026-0035", title: "Bảo trì + Nâng cấp HCMC Cement Plant", customer: "HCMC Cement", contactName: "Lê Văn Khôi", contactPhone: "0908 776 224", value: 1_120_000_000, probability: 80, stage: "negotiation", ownerName: "Vũ Thu Hà", ownerRole: "BDS", expectedClose: "2026-05-18", daysInStage: 2, source: "existing", productCategory: "Industrial Cooling", riskLevel: "low", lastActivity: "Đã thống nhất scope + giá", nextAction: "Soạn hợp đồng + gửi ký", nextActionDue: "2026-05-13", tags: ["industrial", "khách cũ"] },
  { id: "d-012", code: "DEAL-2026-0033", title: "Hệ thống HVAC bệnh viện Chợ Rẫy mở rộng", customer: "BV Chợ Rẫy", contactName: "BS. Nguyễn Văn Hùng", contactPhone: "0913 442 887", value: 4_200_000_000, probability: 70, stage: "negotiation", ownerName: "Võ Tấn Phú", ownerRole: "BDD", expectedClose: "2026-06-30", daysInStage: 10, source: "referral", productCategory: "Healthcare HVAC", competitors: ["REE M&E"], riskLevel: "medium", lastActivity: "Đàm phán điều khoản thanh toán 30-40-30", nextAction: "Họp với ban GĐ BV chốt điều khoản", nextActionDue: "2026-05-20", tags: ["BV", "VIP", "lớn"] },

  // REVIEW (2 deals)
  { id: "d-013", code: "DEAL-2026-0031", title: "Cải tạo M&E văn phòng Vinatex", customer: "Vinatex Q.1", contactName: "Phạm Minh Hà", contactPhone: "0902 884 117", value: 360_000_000, probability: 90, stage: "review", ownerName: "Trương Văn Long", ownerRole: "BDS", expectedClose: "2026-05-14", daysInStage: 1, source: "existing", productCategory: "Renovation M&E", riskLevel: "low", lastActivity: "BOD đang review HĐ", nextAction: "Chờ BOD duyệt ký", nextActionDue: "2026-05-13", tags: ["chờ BOD"] },
  { id: "d-014", code: "DEAL-2026-0030", title: "Lắp đặt 5 cụm dàn nóng tòa nhà Diamond", customer: "Diamond Plaza", contactName: "Hoàng Thanh Bình", contactPhone: "0904 117 663", value: 920_000_000, probability: 85, stage: "review", ownerName: "Vũ Thu Hà", ownerRole: "BDS", expectedClose: "2026-05-16", daysInStage: 2, source: "referral", productCategory: "HVAC - VRV", riskLevel: "low", lastActivity: "HĐ chờ BOD ký", nextAction: "Theo dõi tiến độ duyệt", nextActionDue: "2026-05-14", tags: ["chờ BOD"] },

  // WON (2 deals)
  { id: "d-015", code: "DEAL-2026-0025", title: "Thi công M&E 92 CMT8", customer: "Vinaland", contactName: "Đặng Văn Long", contactPhone: "0905 663 224", value: 680_000_000, probability: 100, stage: "won", ownerName: "Vũ Thu Hà", ownerRole: "BDS", expectedClose: "2026-04-28", daysInStage: 14, source: "existing", productCategory: "M&E Full", riskLevel: "low", lastActivity: "HĐ ký 28/04, đang thi công", tags: ["đang triển khai"] },
  { id: "d-016", code: "DEAL-2026-0022", title: "Hệ thống lạnh chuỗi cafe Highlands", customer: "Highlands Coffee", contactName: "Trần Mỹ Hạnh", contactPhone: "0901 446 889", value: 1_240_000_000, probability: 100, stage: "won", ownerName: "Võ Tấn Phú", ownerRole: "BDD", expectedClose: "2026-04-15", daysInStage: 30, source: "linkedin", productCategory: "Retail Chain", riskLevel: "low", tags: ["chuỗi cửa hàng"] },

  // LOST (1 deal)
  { id: "d-017", code: "DEAL-2026-0018", title: "Lắp đặt HVAC khách sạn Continental Q.1", customer: "Continental Hotel", contactName: "Vũ Thái Sơn", contactPhone: "0907 224 778", value: 1_580_000_000, probability: 0, stage: "lost", ownerName: "Vũ Thu Hà", ownerRole: "BDS", expectedClose: "2026-04-10", daysInStage: 30, source: "cold-call", productCategory: "Hotel HVAC", competitors: ["REE M&E"], riskLevel: "high", lastActivity: "KH chọn REE do giá thấp hơn 12%", tags: ["thua giá"] },
];

export const PIPELINE_STAGES: { id: DealStage; label: string; color: string; description: string }[] = [
  { id: "qualified", label: "Đã đánh giá", color: "#0EA5E9", description: "Lead chất lượng, đã qualified" },
  { id: "proposal", label: "Báo giá", color: "#F59E0B", description: "Đã gửi báo giá, chờ phản hồi" },
  { id: "negotiation", label: "Đàm phán", color: "#A855F7", description: "Thương lượng giá + điều khoản" },
  { id: "review", label: "Chờ BOD duyệt", color: "#EC4899", description: "Đợi phê duyệt nội bộ" },
  { id: "won", label: "Trúng thầu", color: "#16A34A", description: "Ký HĐ thành công" },
  { id: "lost", label: "Thất bại", color: "#94A3B8", description: "Mất deal — phân tích nguyên nhân" },
];

// ============ CONTRACTS ============
export type ContractStatus = "draft" | "pending-sign" | "active" | "completed" | "terminated";
export type PaymentScheduleStatus = "scheduled" | "due" | "paid" | "overdue";

export interface ContractPaymentMilestone {
  id: string;
  name: string;
  percent: number;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: PaymentScheduleStatus;
}

export interface CrmContract {
  id: string;
  code: string;              // HĐ-2026-04-0042
  title: string;
  customer: string;
  contactName: string;
  signedDate: string;
  startDate: string;
  endDate: string;
  totalValue: number;
  paidValue: number;
  status: ContractStatus;
  ownerName: string;
  paymentTerms: string;
  paymentMilestones: ContractPaymentMilestone[];
  attachments: number;
  linkedDealId?: string;
  warrantyMonths: number;
  warrantyEnd?: string;
}

export const CRM_CONTRACTS: CrmContract[] = [
  {
    id: "ct-001",
    code: "HĐ-2026-04-0042",
    title: "Thi công M&E tòa văn phòng Vietcombank Bonday",
    customer: "Vietcombank",
    contactName: "Trần Minh Tuấn",
    signedDate: "2026-04-12",
    startDate: "2026-04-15",
    endDate: "2026-07-30",
    totalValue: 1_250_000_000,
    paidValue: 375_000_000,
    status: "active",
    ownerName: "Vũ Thu Hà",
    paymentTerms: "30 - 40 - 25 - 5 (tạm ứng / GĐ1 / GĐ2 / bảo hành)",
    paymentMilestones: [
      { id: "pm-1", name: "Tạm ứng", percent: 30, amount: 375_000_000, dueDate: "2026-04-15", paidDate: "2026-04-16", status: "paid" },
      { id: "pm-2", name: "Hoàn thành GĐ 1 (50% tiến độ)", percent: 40, amount: 500_000_000, dueDate: "2026-05-25", status: "due" },
      { id: "pm-3", name: "Hoàn thành GĐ 2 + nghiệm thu", percent: 25, amount: 312_500_000, dueDate: "2026-07-25", status: "scheduled" },
      { id: "pm-4", name: "Hết bảo hành 12 tháng", percent: 5, amount: 62_500_000, dueDate: "2027-07-30", status: "scheduled" },
    ],
    attachments: 12,
    warrantyMonths: 12,
    warrantyEnd: "2027-07-30",
  },
  {
    id: "ct-002",
    code: "HĐ-2026-04-0040",
    title: "Lắp đặt M&E 92 CMT8 - Vinaland",
    customer: "Vinaland",
    contactName: "Đặng Văn Long",
    signedDate: "2026-04-28",
    startDate: "2026-05-01",
    endDate: "2026-09-30",
    totalValue: 680_000_000,
    paidValue: 204_000_000,
    status: "active",
    ownerName: "Vũ Thu Hà",
    paymentTerms: "30 - 50 - 15 - 5",
    paymentMilestones: [
      { id: "pm-1", name: "Tạm ứng 30%", percent: 30, amount: 204_000_000, dueDate: "2026-05-01", paidDate: "2026-05-02", status: "paid" },
      { id: "pm-2", name: "GĐ 1 - 50%", percent: 50, amount: 340_000_000, dueDate: "2026-07-15", status: "scheduled" },
      { id: "pm-3", name: "Nghiệm thu bàn giao", percent: 15, amount: 102_000_000, dueDate: "2026-09-25", status: "scheduled" },
      { id: "pm-4", name: "Bảo hành 12 tháng", percent: 5, amount: 34_000_000, dueDate: "2027-09-30", status: "scheduled" },
    ],
    attachments: 8,
    warrantyMonths: 12,
    warrantyEnd: "2027-09-30",
  },
  {
    id: "ct-003",
    code: "HĐ-2026-04-0038",
    title: "Hệ thống lạnh chuỗi Highlands Coffee (12 cửa hàng)",
    customer: "Highlands Coffee",
    contactName: "Trần Mỹ Hạnh",
    signedDate: "2026-04-15",
    startDate: "2026-04-20",
    endDate: "2026-08-30",
    totalValue: 1_240_000_000,
    paidValue: 620_000_000,
    status: "active",
    ownerName: "Võ Tấn Phú",
    paymentTerms: "50 - 30 - 15 - 5 (theo từng cụm cửa hàng)",
    paymentMilestones: [
      { id: "pm-1", name: "Tạm ứng cụm 1 (6 cửa hàng)", percent: 50, amount: 620_000_000, dueDate: "2026-04-20", paidDate: "2026-04-22", status: "paid" },
      { id: "pm-2", name: "Hoàn thành cụm 1 - 6 CH", percent: 30, amount: 372_000_000, dueDate: "2026-06-15", status: "scheduled" },
      { id: "pm-3", name: "Hoàn thành cụm 2 - 6 CH", percent: 15, amount: 186_000_000, dueDate: "2026-08-15", status: "scheduled" },
      { id: "pm-4", name: "Bảo hành 18 tháng", percent: 5, amount: 62_000_000, dueDate: "2028-02-28", status: "scheduled" },
    ],
    attachments: 15,
    warrantyMonths: 18,
    warrantyEnd: "2028-02-28",
  },
  {
    id: "ct-004",
    code: "HĐ-2026-03-0029",
    title: "Thi công M&E Saigon Pearl Tower B",
    customer: "Saigon Pearl PMC",
    contactName: "Hoàng Thị Trang",
    signedDate: "2026-03-08",
    startDate: "2026-03-15",
    endDate: "2026-06-30",
    totalValue: 2_180_000_000,
    paidValue: 1_308_000_000,
    status: "active",
    ownerName: "Vũ Thu Hà",
    paymentTerms: "30 - 30 - 30 - 10",
    paymentMilestones: [
      { id: "pm-1", name: "Tạm ứng", percent: 30, amount: 654_000_000, dueDate: "2026-03-15", paidDate: "2026-03-16", status: "paid" },
      { id: "pm-2", name: "Hoàn thành 50%", percent: 30, amount: 654_000_000, dueDate: "2026-05-10", paidDate: "2026-05-12", status: "paid" },
      { id: "pm-3", name: "Hoàn thành 100%", percent: 30, amount: 654_000_000, dueDate: "2026-06-25", status: "scheduled" },
      { id: "pm-4", name: "Bảo hành 24 tháng", percent: 10, amount: 218_000_000, dueDate: "2028-06-30", status: "scheduled" },
    ],
    attachments: 20,
    warrantyMonths: 24,
    warrantyEnd: "2028-06-30",
  },
  {
    id: "ct-005",
    code: "HĐ-2026-02-0021",
    title: "Bảo trì hệ thống lạnh Macky Hotel năm 2026",
    customer: "Macky Hotel",
    contactName: "Đỗ Mỹ Linh",
    signedDate: "2026-02-10",
    startDate: "2026-02-15",
    endDate: "2027-02-15",
    totalValue: 480_000_000,
    paidValue: 120_000_000,
    status: "active",
    ownerName: "Trương Văn Long",
    paymentTerms: "Thanh toán theo quý",
    paymentMilestones: [
      { id: "pm-1", name: "Q1/2026", percent: 25, amount: 120_000_000, dueDate: "2026-02-15", paidDate: "2026-02-18", status: "paid" },
      { id: "pm-2", name: "Q2/2026", percent: 25, amount: 120_000_000, dueDate: "2026-05-15", status: "due" },
      { id: "pm-3", name: "Q3/2026", percent: 25, amount: 120_000_000, dueDate: "2026-08-15", status: "scheduled" },
      { id: "pm-4", name: "Q4/2026", percent: 25, amount: 120_000_000, dueDate: "2026-11-15", status: "scheduled" },
    ],
    attachments: 5,
    warrantyMonths: 0,
  },
  {
    id: "ct-006",
    code: "HĐ-2025-12-0184",
    title: "Lắp đặt VRV BIDV Tower (đã bàn giao)",
    customer: "BIDV Tower",
    contactName: "Nguyễn Văn Đức",
    signedDate: "2025-12-15",
    startDate: "2025-12-20",
    endDate: "2026-04-15",
    totalValue: 1_840_000_000,
    paidValue: 1_840_000_000,
    status: "completed",
    ownerName: "Võ Tấn Phú",
    paymentTerms: "30 - 40 - 25 - 5",
    paymentMilestones: [
      { id: "pm-1", name: "Tạm ứng", percent: 30, amount: 552_000_000, dueDate: "2025-12-20", paidDate: "2025-12-22", status: "paid" },
      { id: "pm-2", name: "GĐ 1", percent: 40, amount: 736_000_000, dueDate: "2026-02-28", paidDate: "2026-03-02", status: "paid" },
      { id: "pm-3", name: "Bàn giao", percent: 25, amount: 460_000_000, dueDate: "2026-04-15", paidDate: "2026-04-18", status: "paid" },
      { id: "pm-4", name: "Bảo hành", percent: 5, amount: 92_000_000, dueDate: "2027-04-15", status: "scheduled" },
    ],
    attachments: 28,
    warrantyMonths: 12,
    warrantyEnd: "2027-04-15",
  },
  {
    id: "ct-007",
    code: "HĐ-2026-05-0048",
    title: "Cải tạo M&E văn phòng Vinatex Q.1",
    customer: "Vinatex Q.1",
    contactName: "Phạm Minh Hà",
    signedDate: "2026-05-10",
    startDate: "2026-05-15",
    endDate: "2026-07-30",
    totalValue: 360_000_000,
    paidValue: 0,
    status: "pending-sign",
    ownerName: "Trương Văn Long",
    paymentTerms: "40 - 50 - 10",
    paymentMilestones: [
      { id: "pm-1", name: "Tạm ứng", percent: 40, amount: 144_000_000, dueDate: "2026-05-15", status: "scheduled" },
      { id: "pm-2", name: "Hoàn thành 100%", percent: 50, amount: 180_000_000, dueDate: "2026-07-25", status: "scheduled" },
      { id: "pm-3", name: "Bảo hành", percent: 10, amount: 36_000_000, dueDate: "2027-07-30", status: "scheduled" },
    ],
    attachments: 3,
    warrantyMonths: 12,
  },
];

// ============ ACTIVITIES (interactions với KH) ============
export type ActivityKind = "call" | "email" | "meeting" | "note" | "demo" | "site-visit" | "proposal-sent" | "contract-signed";
export interface CrmActivity {
  id: string;
  kind: ActivityKind;
  title: string;
  description: string;
  customer: string;
  contact: string;
  dealId?: string;
  dealCode?: string;
  ownerName: string;
  timestamp: string;
  durationMin?: number;
  outcome?: "positive" | "neutral" | "negative" | "no-answer";
  attachments?: number;
  nextStep?: string;
  nextStepDate?: string;
}

export const CRM_ACTIVITIES: CrmActivity[] = [
  { id: "act-001", kind: "email", title: "Email RFP FPT Tower", description: "Nhận RFP từ Nguyễn Mai Anh cho dự án điều hòa FPT Tower 2.8 tỷ. Hạn nộp HSDT 25/05.", customer: "FPT Software", contact: "Nguyễn Mai Anh", dealId: "d-001", dealCode: "DEAL-2026-0048", ownerName: "Võ Tấn Phú", timestamp: "2026-05-12T07:15:00+07:00", attachments: 5, outcome: "positive", nextStep: "Khảo sát hiện trường + chốt scope", nextStepDate: "2026-05-18" },
  { id: "act-002", kind: "call", title: "Gọi Trần Minh Tuấn xác nhận họp 15/05", description: "Confirm lịch họp duyệt thanh toán đợt 1 lúc 14h00 thứ 5 (15/05) tại VCB Bonday tầng 12.", customer: "Vietcombank", contact: "Trần Minh Tuấn", dealId: "d-006", dealCode: "DEAL-2026-0042", ownerName: "Vũ Thu Hà", timestamp: "2026-05-12T09:42:00+07:00", durationMin: 8, outcome: "positive", nextStep: "Chuẩn bị biên bản nghiệm thu", nextStepDate: "2026-05-14" },
  { id: "act-003", kind: "meeting", title: "Họp với BQT Saigon Pearl về BG sửa lại", description: "BQT yêu cầu chỉnh BG xuống còn 780tr (giảm 4%), bù lại sẽ trả tạm ứng cao hơn (40% thay vì 30%).", customer: "Saigon Pearl PMC", contact: "Hoàng Thị Trang", dealId: "d-008", dealCode: "DEAL-2026-0040", ownerName: "Vũ Thu Hà", timestamp: "2026-05-11T15:30:00+07:00", durationMin: 60, outcome: "positive", nextStep: "Trình lại BG đã chỉnh + soạn HĐ", nextStepDate: "2026-05-15" },
  { id: "act-004", kind: "proposal-sent", title: "Gửi báo giá BG/26/05/0045 - Macky Hotel", description: "Báo giá hệ thống lạnh trung tâm 1.85 tỷ đã gửi qua email, đính kèm BOQ + drawing + warranty terms.", customer: "Macky Hotel Group", contact: "Đỗ Mỹ Linh", dealId: "d-007", dealCode: "DEAL-2026-0041", ownerName: "Vũ Thu Hà", timestamp: "2026-05-11T11:20:00+07:00", attachments: 4, outcome: "neutral", nextStep: "Follow-up sau 3 ngày", nextStepDate: "2026-05-14" },
  { id: "act-005", kind: "site-visit", title: "Khảo sát hiện trạng FPT Tower", description: "Đã xuống khảo sát Lô T2-1.2 KCN cao Q.9. Diện tích sàn 3,200m², trần cao 4.2m, cần VRV 850HP tổng.", customer: "FPT Software", contact: "Nguyễn Mai Anh", dealId: "d-001", dealCode: "DEAL-2026-0048", ownerName: "Võ Tấn Phú", timestamp: "2026-05-10T14:00:00+07:00", durationMin: 180, outcome: "positive", attachments: 12, nextStep: "Bóc tách BOQ + soạn báo giá", nextStepDate: "2026-05-16" },
  { id: "act-006", kind: "note", title: "Ghi chú: BV Chợ Rẫy chốt điều khoản 30-40-30", description: "Sau cuộc gọi với BS. Hùng — BV chấp nhận điều khoản 30-40-30 thay vì 30-50-20 như ban đầu yêu cầu. Lý do: dòng tiền BV chậm.", customer: "BV Chợ Rẫy", contact: "BS. Nguyễn Văn Hùng", dealId: "d-012", dealCode: "DEAL-2026-0033", ownerName: "Võ Tấn Phú", timestamp: "2026-05-10T10:45:00+07:00", outcome: "positive", nextStep: "Họp ban GĐ BV chốt cuối", nextStepDate: "2026-05-20" },
  { id: "act-007", kind: "call", title: "Gọi BIDV - không bắt máy", description: "Gọi Phong (BIDV) để follow proposal bảo trì, không bắt máy. Đã gửi tin nhắn.", customer: "BIDV Q.1", contact: "Đỗ Văn Phong", dealId: "d-002", dealCode: "DEAL-2026-0047", ownerName: "Trương Văn Long", timestamp: "2026-05-09T16:30:00+07:00", durationMin: 0, outcome: "no-answer", nextStep: "Thử gọi lại sáng mai", nextStepDate: "2026-05-13" },
  { id: "act-008", kind: "contract-signed", title: "Ký HĐ-2026-04-0042 với VCB", description: "Hợp đồng thi công M&E VCB Bonday 1.25 tỷ ký ngày 12/04. Tạm ứng 30% (375tr) đã chuyển khoản 16/04.", customer: "Vietcombank", contact: "Trần Minh Tuấn", dealId: "d-006", dealCode: "DEAL-2026-0042", ownerName: "Vũ Thu Hà", timestamp: "2026-04-12T11:00:00+07:00", attachments: 2, outcome: "positive" },
  { id: "act-009", kind: "demo", title: "Demo hệ thống VRV cho Vinhomes", description: "Demo thực tế dàn lạnh Daikin FCQ 24K + remote điều khiển cho KH tại showroom Daikin Bình Tân.", customer: "Vinhomes Grand Park", contact: "Lê Anh Tuấn", dealId: "d-005", dealCode: "DEAL-2026-0044", ownerName: "Trương Văn Long", timestamp: "2026-05-09T14:00:00+07:00", durationMin: 90, outcome: "positive", nextStep: "Gửi báo giá nhanh trong tuần", nextStepDate: "2026-05-14" },
  { id: "act-010", kind: "email", title: "Email theo dõi PMH Investment", description: "Follow-up KH PMH về deal shophouse 580tr, đang đàm phán giảm 5%. KH yêu cầu giảm thêm 3%.", customer: "PMH Investment", contact: "Vũ Thu Trang", dealId: "d-010", dealCode: "DEAL-2026-0036", ownerName: "Trương Văn Long", timestamp: "2026-05-09T10:15:00+07:00", outcome: "neutral", nextStep: "Đàm phán cuối + chốt giá", nextStepDate: "2026-05-14" },
  { id: "act-011", kind: "call", title: "Call kết thúc với Continental - thua thầu", description: "KH thông báo chọn REE M&E. Lý do: REE giá thấp hơn 12%. Cảm ơn KH và xin feedback chi tiết.", customer: "Continental Hotel", contact: "Vũ Thái Sơn", dealId: "d-017", dealCode: "DEAL-2026-0018", ownerName: "Vũ Thu Hà", timestamp: "2026-04-10T15:00:00+07:00", durationMin: 15, outcome: "negative", nextStep: "Note vào sales playbook" },
  { id: "act-012", kind: "meeting", title: "Họp pitch với Techcombank Q.7", description: "Pitch sơ bộ scope M&E văn phòng mới. KH quan tâm gói full + bảo trì. Đề nghị gửi BG sơ bộ trong tuần.", customer: "Techcombank", contact: "Phạm Quốc Bảo", dealId: "d-003", dealCode: "DEAL-2026-0046", ownerName: "Võ Tấn Phú", timestamp: "2026-05-08T10:00:00+07:00", durationMin: 90, outcome: "positive", nextStep: "Bóc tách BOQ + gửi BG sơ bộ", nextStepDate: "2026-05-16" },
];

// ============ SALES REPORTS / ANALYTICS ============
export const SALES_MONTHLY_TREND = [
  { month: "T12/25", revenue: 1_840_000_000, target: 2_000_000_000, deals: 8 },
  { month: "T1/26", revenue: 2_120_000_000, target: 2_200_000_000, deals: 11 },
  { month: "T2/26", revenue: 1_960_000_000, target: 2_200_000_000, deals: 9 },
  { month: "T3/26", revenue: 2_480_000_000, target: 2_400_000_000, deals: 14 },
  { month: "T4/26", revenue: 2_840_000_000, target: 2_500_000_000, deals: 16 },
  { month: "T5/26", revenue: 1_240_000_000, target: 2_600_000_000, deals: 5 },
];

export const SALES_BY_OWNER = [
  { owner: "Vũ Thu Hà", role: "BDS", deals: 18, wonDeals: 6, revenue: 4_280_000_000, pipelineValue: 5_660_000_000, color: "#22C55E" },
  { owner: "Võ Tấn Phú", role: "BDD", deals: 12, wonDeals: 4, revenue: 3_840_000_000, pipelineValue: 10_240_000_000, color: "#16A34A" },
  { owner: "Trương Văn Long", role: "BDS", deals: 14, wonDeals: 5, revenue: 1_680_000_000, pipelineValue: 2_140_000_000, color: "#0EA5E9" },
];

export const SALES_BY_SOURCE = [
  { source: "Khách cũ", deals: 18, won: 9, value: 5_840_000_000, color: "#16A34A" },
  { source: "Giới thiệu", deals: 14, won: 6, value: 4_120_000_000, color: "#22C55E" },
  { source: "Website", deals: 8, won: 2, value: 1_280_000_000, color: "#0EA5E9" },
  { source: "LinkedIn", deals: 6, won: 1, value: 3_640_000_000, color: "#A855F7" },
  { source: "Cold call", deals: 9, won: 1, value: 2_500_000_000, color: "#F59E0B" },
  { source: "Sự kiện", deals: 4, won: 1, value: 1_080_000_000, color: "#EC4899" },
];

export const SALES_BY_CATEGORY = [
  { category: "M&E Full", value: 8_240_000_000, color: "#16A34A" },
  { category: "HVAC - VRV/VRF", value: 5_440_000_000, color: "#0EA5E9" },
  { category: "Bảo trì định kỳ", value: 1_840_000_000, color: "#A855F7" },
  { category: "Cải tạo", value: 1_240_000_000, color: "#F59E0B" },
  { category: "Data Center", value: 3_400_000_000, color: "#EC4899" },
  { category: "Industrial", value: 1_120_000_000, color: "#7C3AED" },
];

export const SALES_CONVERSION_FUNNEL = [
  { stage: "Lead mới", count: 142, color: "#94A3B8" },
  { stage: "Qualified", count: 86, color: "#0EA5E9" },
  { stage: "Báo giá", count: 48, color: "#F59E0B" },
  { stage: "Đàm phán", count: 24, color: "#A855F7" },
  { stage: "Trúng thầu", count: 14, color: "#16A34A" },
];

export const CRM_REPORT_KPIS = {
  revenueMTD: 1_240_000_000,
  revenueTargetMTD: 2_600_000_000,
  revenueYTD: 12_480_000_000,
  revenueTargetYTD: 25_200_000_000,
  pipelineValue: PIPELINE_DEALS.filter((d) => !["won", "lost"].includes(d.stage)).reduce((s, d) => s + d.value, 0),
  weightedPipeline: PIPELINE_DEALS.filter((d) => !["won", "lost"].includes(d.stage)).reduce((s, d) => s + (d.value * d.probability) / 100, 0),
  activeDeals: PIPELINE_DEALS.filter((d) => !["won", "lost"].includes(d.stage)).length,
  wonDealsMTD: PIPELINE_DEALS.filter((d) => d.stage === "won").length,
  lostDealsMTD: PIPELINE_DEALS.filter((d) => d.stage === "lost").length,
  conversionRate: 9.8,
  avgDealSize: Math.round(PIPELINE_DEALS.reduce((s, d) => s + d.value, 0) / PIPELINE_DEALS.length),
  avgDaysToClose: 38,
  activeContracts: CRM_CONTRACTS.filter((c) => c.status === "active").length,
  totalContractValue: CRM_CONTRACTS.filter((c) => c.status === "active").reduce((s, c) => s + c.totalValue, 0),
  totalPaid: CRM_CONTRACTS.reduce((s, c) => s + c.paidValue, 0),
};





