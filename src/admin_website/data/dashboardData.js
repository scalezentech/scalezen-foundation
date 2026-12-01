
export const dashboardStats = [
  {
    title: "Total Applications",
    value: "1,284",
    change: "+12.8%",
    description: "Compared with last month",
    icon: "applications",
    trend: "up",
  },
  {
    title: "Pending Reviews",
    value: "186",
    change: "24 urgent",
    description: "Require administrative attention",
    icon: "pending",
    trend: "neutral",
  },
  {
    title: "Approved Applications",
    value: "842",
    change: "+8.4%",
    description: "Compared with last month",
    icon: "approved",
    trend: "up",
  },
  {
    title: "Active Programmes",
    value: "08",
    change: "03 upcoming",
    description: "Currently listed in the system",
    icon: "programmes",
    trend: "neutral",
  },
]

export const applicationTrend = [
  { month: "Jan", applications: 42 },
  { month: "Feb", applications: 58 },
  { month: "Mar", applications: 49 },
  { month: "Apr", applications: 75 },
  { month: "May", applications: 64 },
  { month: "Jun", applications: 88 },
  { month: "Jul", applications: 72 },
  { month: "Aug", applications: 96 },
  { month: "Sep", applications: 83 },
  { month: "Oct", applications: 112 },
  { month: "Nov", applications: 104 },
  { month: "Dec", applications: 128 },
]

export const recentApplications = [
  {
    id: "APP-2026-001",
    applicant: "Aarav Sharma",
    programme: "Education Support",
    submitted: "01 Dec 2026",
    status: "Under Review",
  },
  {
    id: "APP-2026-002",
    applicant: "Priya Patil",
    programme: "Skill Development",
    submitted: "30 Nov 2026",
    status: "Submitted",
  },
  {
    id: "APP-2026-003",
    applicant: "Rohan Deshmukh",
    programme: "Scholarship Support",
    submitted: "29 Nov 2026",
    status: "Approved",
  },
  {
    id: "APP-2026-004",
    applicant: "Sneha Joshi",
    programme: "Education Support",
    submitted: "28 Nov 2026",
    status: "Documents Required",
  },
  {
    id: "APP-2026-005",
    applicant: "Aditya Kulkarni",
    programme: "Skill Development",
    submitted: "27 Nov 2026",
    status: "Under Review",
  },
]

export const programmeOverview = [
  {
    name: "Education Support",
    category: "Education",
    applications: 248,
    capacity: 300,
    status: "Active",
  },
  {
    name: "Skill Development",
    category: "Employment",
    applications: 186,
    capacity: 250,
    status: "Active",
  },
  {
    name: "Scholarship Support",
    category: "Education",
    applications: 142,
    capacity: 200,
    status: "Active",
  },
  {
    name: "Community Development",
    category: "Community",
    applications: 94,
    capacity: 150,
    status: "Upcoming",
  },
]

export const recentActivity = [
  {
    id: 1,
    title: "New application received",
    description: "Aarav Sharma submitted an Education Support application.",
    time: "10 minutes ago",
    type: "application",
  },
  {
    id: 2,
    title: "Application approved",
    description: "An application for Scholarship Support was approved.",
    time: "45 minutes ago",
    type: "approved",
  },
  {
    id: 3,
    title: "Programme updated",
    description: "Skill Development programme details were updated.",
    time: "2 hours ago",
    type: "programme",
  },
  {
    id: 4,
    title: "New partnership enquiry",
    description: "A new institutional partnership enquiry was received.",
    time: "5 hours ago",
    type: "partnership",
  },
  {
    id: 5,
    title: "Website resource updated",
    description: "A resource document was updated in the content section.",
    time: "Yesterday",
    type: "content",
  },
]
