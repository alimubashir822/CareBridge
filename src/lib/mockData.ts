export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'NURSE' | 'CAREGIVER' | 'FAMILY' | 'SENIOR';
  avatar: string;
  organizationId?: string;
}

export interface Senior {
  id: string;
  userId: string;
  dob: string;
  allergies: string[];
  bloodType: string;
  conditions: string[];
  emergencyContactName: string;
  emergencyContactPhone: string;
  primaryCaregiverId?: string;
}

export interface FamilyMember {
  id: string;
  userId: string;
  relationship: string;
  seniorId: string;
}

export interface Caregiver {
  id: string;
  userId: string;
  certification: string;
  notes: string;
}

export interface Appointment {
  id: string;
  seniorId: string;
  title: string;
  description?: string;
  date: string; // ISO string
  type: 'CARE_VISIT' | 'MEDICAL' | 'THERAPY' | 'TRANSPORT';
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  caregiverId?: string;
}

export interface CarePlan {
  id: string;
  seniorId: string;
  morningTasks: string[];
  afternoonTasks: string[];
  eveningTasks: string[];
  updatedAt: string;
}

export interface Medication {
  id: string;
  seniorId: string;
  name: string;
  dosage: string;
  frequency: string;
  instructions?: string;
  stock: number;
  refillAlertAt: number;
}

export interface MedicationLog {
  id: string;
  medicationId: string;
  timestamp: string;
  status: 'TAKEN' | 'MISSED' | 'DELAYED';
  loggedBy: string; // Name or role
}

export interface DailyWellness {
  id: string;
  seniorId: string;
  date: string; // YYYY-MM-DD
  mood: 'Positive' | 'Neutral' | 'Negative';
  sleepHours: number;
  hydrationMl: number;
  systolicBP: number;
  diastolicBP: number;
  heartRate: number;
  weightKg: number;
  notes?: string;
}

export interface CareNote {
  id: string;
  seniorId: string;
  caregiverId: string;
  date: string;
  content: string;
  aiSummary?: string;
}

export interface Message {
  id: string;
  senderId: string;
  channel: 'family-mary' | 'staff-coordination';
  content: string;
  timestamp: string;
  senderName: string;
  senderRole: string;
}

export interface Document {
  id: string;
  seniorId: string;
  title: string;
  category: 'DISCHARGE' | 'CLINICAL' | 'LAB' | 'INSURANCE' | 'PLAN';
  fileUrl?: string;
  uploadedAt: string;
}

export interface Payment {
  id: string;
  organizationId: string;
  amount: number;
  status: 'PAID' | 'PENDING' | 'FAILED';
  plan: string;
  date: string;
  invoiceNumber: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  target: string;
  performedById: string;
  performedByName: string;
  timestamp: string;
  details?: string;
}

export interface Organization {
  id: string;
  name: string;
  location: string;
  createdAt: string;
}

// Initial Seed Data
export const initialOrganizations: Organization[] = [
  {
    id: 'org-carebridge-main',
    name: 'CareBridge Premium Senior Care Inc.',
    location: 'Metropolis Region & Suburbs',
    createdAt: '2026-01-10T08:00:00.000Z',
  },
];

export const initialUsers: User[] = [
  {
    id: 'user-mary',
    email: 'mary.davis@carebridge.ai',
    name: 'Mary Davis',
    role: 'SENIOR',
    avatar: '👵',
    organizationId: 'org-carebridge-main',
  },
  {
    id: 'user-sarah',
    email: 'sarah.davis@gmail.com',
    name: 'Sarah Davis',
    role: 'FAMILY',
    avatar: '👩',
    organizationId: 'org-carebridge-main',
  },
  {
    id: 'user-david',
    email: 'david.miller@carebridge.ai',
    name: 'David Miller',
    role: 'CAREGIVER',
    avatar: '👨‍⚕️',
    organizationId: 'org-carebridge-main',
  },
  {
    id: 'user-elena',
    email: 'elena.vance@carebridge.ai',
    name: 'Dr. Elena Vance',
    role: 'NURSE',
    avatar: '👩‍⚕️',
    organizationId: 'org-carebridge-main',
  },
  {
    id: 'user-robert',
    email: 'robert.sterling@carebridge.ai',
    name: 'Robert Sterling',
    role: 'ADMIN',
    avatar: '👔',
    organizationId: 'org-carebridge-main',
  },
];

export const initialSeniors: Senior[] = [
  {
    id: 'senior-mary',
    userId: 'user-mary',
    dob: '1942-05-14',
    allergies: ['Penicillin', 'Strawberries'],
    bloodType: 'O+',
    conditions: ['Hypertension', 'Early Stage Dementia', 'Mild Osteoarthritis'],
    emergencyContactName: 'Sarah Davis (Daughter)',
    emergencyContactPhone: '+1 (555) 934-8210',
    primaryCaregiverId: 'caregiver-david',
  },
];

export const initialFamilyMembers: FamilyMember[] = [
  {
    id: 'family-sarah',
    userId: 'user-sarah',
    relationship: 'Daughter',
    seniorId: 'senior-mary',
  },
];

export const initialCaregivers: Caregiver[] = [
  {
    id: 'caregiver-david',
    userId: 'user-david',
    certification: 'CNA (Certified Nursing Assistant)',
    notes: '5 years experience in geriatric memory care. Known for patience and therapeutic recreational plans.',
  },
];

export const initialCarePlans: CarePlan[] = [
  {
    id: 'plan-mary',
    seniorId: 'senior-mary',
    morningTasks: [
      'Record vitals (Blood Pressure & Heart Rate)',
      'Assist with morning shower and dressing',
      'Administer morning medications (Amlodipine)',
      'Prepare high-fiber breakfast with water',
      '20-minute light walk in garden',
    ],
    afternoonTasks: [
      'Provide nutritious lunch (low sodium)',
      'Medication check (Multivitamin)',
      'Encourage hydration (at least 500ml fluid intake)',
      'Cognitive exercise: 30 minutes of puzzles or reading',
      'Gentle lower-body range of motion stretches',
    ],
    eveningTasks: [
      'Prepare light dinner',
      'Record evening blood pressure',
      'Administer evening medications (Donepezil)',
      'Ensure paths are clear of tripping hazards',
      'Help with bedtime routine (relaxing music & warm chamomile tea)',
    ],
    updatedAt: '2026-07-02T16:30:00.000Z',
  },
];

export const initialMedications: Medication[] = [
  {
    id: 'med-amlodipine',
    seniorId: 'senior-mary',
    name: 'Amlodipine',
    dosage: '10mg',
    frequency: 'Once Daily (Morning)',
    instructions: 'Take with or without food. Monitor for ankle swelling.',
    stock: 12,
    refillAlertAt: 5,
  },
  {
    id: 'med-donepezil',
    seniorId: 'senior-mary',
    name: 'Donepezil',
    dosage: '5mg',
    frequency: 'Once Daily (Evening)',
    instructions: 'Take right before bedtime. Can take with a light snack to prevent nausea.',
    stock: 26,
    refillAlertAt: 5,
  },
  {
    id: 'med-multivitamin',
    seniorId: 'senior-mary',
    name: 'Senior Multivitamin',
    dosage: '1 Tablet',
    frequency: 'Once Daily (Afternoon)',
    instructions: 'Take with food to aid absorption.',
    stock: 4,
    refillAlertAt: 7,
  },
];

export const initialMedicationLogs: MedicationLog[] = [
  // Past 2 days logs
  {
    id: 'ml-1',
    medicationId: 'med-amlodipine',
    timestamp: '2026-07-01T08:15:00.000Z',
    status: 'TAKEN',
    loggedBy: 'David Miller (Caregiver)',
  },
  {
    id: 'ml-2',
    medicationId: 'med-multivitamin',
    timestamp: '2026-07-01T13:10:00.000Z',
    status: 'TAKEN',
    loggedBy: 'David Miller (Caregiver)',
  },
  {
    id: 'ml-3',
    medicationId: 'med-donepezil',
    timestamp: '2026-07-01T21:05:00.000Z',
    status: 'TAKEN',
    loggedBy: 'Sarah Davis (Family)',
  },
  {
    id: 'ml-4',
    medicationId: 'med-amlodipine',
    timestamp: '2026-07-02T08:10:00.000Z',
    status: 'TAKEN',
    loggedBy: 'David Miller (Caregiver)',
  },
  {
    id: 'ml-5',
    medicationId: 'med-multivitamin',
    timestamp: '2026-07-02T13:20:00.000Z',
    status: 'TAKEN',
    loggedBy: 'David Miller (Caregiver)',
  },
  {
    id: 'ml-6',
    medicationId: 'med-donepezil',
    timestamp: '2026-07-02T21:15:00.000Z',
    status: 'TAKEN',
    loggedBy: 'Sarah Davis (Family)',
  },
];

export const initialDailyWellness: DailyWellness[] = [
  {
    id: 'dw-1',
    seniorId: 'senior-mary',
    date: '2026-06-27',
    mood: 'Positive',
    sleepHours: 7.5,
    hydrationMl: 1400,
    systolicBP: 125,
    diastolicBP: 80,
    heartRate: 72,
    weightKg: 68.2,
    notes: 'Walked in garden, was cheerful and energetic.',
  },
  {
    id: 'dw-2',
    seniorId: 'senior-mary',
    date: '2026-06-28',
    mood: 'Neutral',
    sleepHours: 6.0,
    hydrationMl: 1200,
    systolicBP: 130,
    diastolicBP: 84,
    heartRate: 75,
    weightKg: 68.1,
    notes: 'Complained of slight fatigue, otherwise normal.',
  },
  {
    id: 'dw-3',
    seniorId: 'senior-mary',
    date: '2026-06-29',
    mood: 'Positive',
    sleepHours: 8.0,
    hydrationMl: 1600,
    systolicBP: 122,
    diastolicBP: 78,
    heartRate: 68,
    weightKg: 68.0,
    notes: 'Appetite was great, loved the lunch.',
  },
  {
    id: 'dw-4',
    seniorId: 'senior-mary',
    date: '2026-06-30',
    mood: 'Negative',
    sleepHours: 5.5,
    hydrationMl: 950, // Needs attention
    systolicBP: 138,  // Slightly elevated
    diastolicBP: 88,
    heartRate: 80,
    weightKg: 67.8,
    notes: 'Agitated in afternoon, refused to finish her water. Sleep was poor due to thunderstorm.',
  },
  {
    id: 'dw-5',
    seniorId: 'senior-mary',
    date: '2026-07-01',
    mood: 'Neutral',
    sleepHours: 7.0,
    hydrationMl: 1300,
    systolicBP: 128,
    diastolicBP: 82,
    heartRate: 74,
    weightKg: 68.0,
    notes: 'Regained focus, did puzzles in the afternoon.',
  },
  {
    id: 'dw-6',
    seniorId: 'senior-mary',
    date: '2026-07-02',
    mood: 'Positive',
    sleepHours: 7.8,
    hydrationMl: 1500,
    systolicBP: 124,
    diastolicBP: 80,
    heartRate: 70,
    weightKg: 68.3,
    notes: 'Very communicative. Completed stretches easily.',
  },
];

export const initialCareNotes: CareNote[] = [
  {
    id: 'cn-1',
    seniorId: 'senior-mary',
    caregiverId: 'caregiver-david',
    date: '2026-07-01T17:00:00.000Z',
    content: 'Mary had a steady day today. Assisted her with personal hygiene in the morning. She took her Amlodipine with breakfast. In the afternoon, she was slightly unfocused and completed only half of the puzzle, but did walk in the garden. Hydration was satisfactory. Evening routine was handed over to Sarah.',
    aiSummary: 'Steady day. Assisted with morning hygiene and meds. Completed partial puzzle and light garden walk. Good compliance. Handed over to daughter.',
  },
  {
    id: 'cn-2',
    seniorId: 'senior-mary',
    caregiverId: 'caregiver-david',
    date: '2026-07-02T17:00:00.000Z',
    content: 'Fantastic visit today! Mary was very happy and greeted me with a smile. She was extremely cooperative with blood pressure checks (124/80). Hydration was excellent today, hitting 1500ml by late afternoon. We worked on cognitive recognition card games and she excelled, remembering the names of all her grandchildren. Administered all afternoon vitamins.',
    aiSummary: 'Excellent visit. Coopeartive and happy. Blood pressure normal (124/80). High compliance with hydration (1500ml) and cognitive memory cards.',
  },
];

export const initialAppointments: Appointment[] = [
  {
    id: 'apt-1',
    seniorId: 'senior-mary',
    title: 'Dr. Katherine Aris (Cardiologist Check-up)',
    description: 'Routine follow-up for blood pressure adjustments. Bring recent wellness vitals logs.',
    date: '2026-07-04T10:00:00.000Z', // Tomorrow (relative to July 3)
    type: 'MEDICAL',
    status: 'SCHEDULED',
    caregiverId: 'caregiver-david',
  },
  {
    id: 'apt-2',
    seniorId: 'senior-mary',
    title: 'Physical Therapy Session',
    description: 'Focus on balance and ankle stability exercises.',
    date: '2026-07-06T14:30:00.000Z',
    type: 'THERAPY',
    status: 'SCHEDULED',
  },
  {
    id: 'apt-3',
    seniorId: 'senior-mary',
    title: 'Senior Recreation Garden Tour',
    description: 'Community gathering and gentle botanical walk.',
    date: '2026-07-08T09:00:00.000Z',
    type: 'TRANSPORT',
    status: 'SCHEDULED',
    caregiverId: 'caregiver-david',
  },
];

export const initialMessages: Message[] = [
  {
    id: 'msg-1',
    senderId: 'user-david',
    channel: 'family-mary',
    content: "Hi Sarah, Mary's blood pressure is 124/80 today. She's in great spirits and had a nice walk in the garden.",
    timestamp: '2026-07-02T14:45:00.000Z',
    senderName: 'David Miller',
    senderRole: 'CAREGIVER',
  },
  {
    id: 'msg-2',
    senderId: 'user-sarah',
    channel: 'family-mary',
    content: 'Thank you so much for the update, David! Did she have any issues taking her morning pill?',
    timestamp: '2026-07-02T14:55:00.000Z',
    senderName: 'Sarah Davis',
    senderRole: 'FAMILY',
  },
  {
    id: 'msg-3',
    senderId: 'user-david',
    channel: 'family-mary',
    content: 'None at all. Took it right after eating her toast.',
    timestamp: '2026-07-02T15:02:00.000Z',
    senderName: 'David Miller',
    senderRole: 'CAREGIVER',
  },
  {
    id: 'msg-4',
    senderId: 'user-elena',
    channel: 'staff-coordination',
    content: "Team, I reviewed Mary's cardiological logs. Since her systolic has stabilized around 125, we will keep Amlodipine at 10mg. David, please ensure we do not miss any measurements.",
    timestamp: '2026-07-02T16:15:00.000Z',
    senderName: 'Dr. Elena Vance',
    senderRole: 'NURSE',
  },
];

export const initialDocuments: Document[] = [
  {
    id: 'doc-1',
    seniorId: 'senior-mary',
    title: 'Discharge Summary - St. Jude Medical',
    category: 'DISCHARGE',
    uploadedAt: '2026-05-10T12:00:00.000Z',
  },
  {
    id: 'doc-2',
    seniorId: 'senior-mary',
    title: 'Cardiology Assessment (Q2)',
    category: 'CLINICAL',
    uploadedAt: '2026-06-15T09:30:00.000Z',
  },
  {
    id: 'doc-3',
    seniorId: 'senior-mary',
    title: 'CareBridge Care Agreement Form',
    category: 'PLAN',
    uploadedAt: '2026-01-10T10:00:00.000Z',
  },
];

export const initialPayments: Payment[] = [
  {
    id: 'pay-1',
    organizationId: 'org-carebridge-main',
    amount: 149.0,
    status: 'PAID',
    plan: 'Family Premium Care (Monthly)',
    date: '2026-06-01T08:00:00.000Z',
    invoiceNumber: 'INV-2026-0082',
  },
  {
    id: 'pay-2',
    organizationId: 'org-carebridge-main',
    amount: 149.0,
    status: 'PAID',
    plan: 'Family Premium Care (Monthly)',
    date: '2026-07-01T08:00:00.000Z',
    invoiceNumber: 'INV-2026-0145',
  },
];

export const initialNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'user-sarah',
    title: 'Medication Administered',
    message: 'Amlodipine logged as Taken for Mary Davis by David Miller.',
    read: false,
    createdAt: '2026-07-02T08:12:00.000Z',
  },
  {
    id: 'notif-2',
    userId: 'user-sarah',
    title: 'Caregiver Check-in',
    message: 'David Miller checked in at Mary Davis Home Care (GPS verified).',
    read: true,
    createdAt: '2026-07-02T08:02:00.000Z',
  },
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'aud-1',
    action: 'MEDICATION_ADMINISTERED',
    target: 'Amlodipine 10mg',
    performedById: 'user-david',
    performedByName: 'David Miller',
    timestamp: '2026-07-02T08:10:00.000Z',
    details: 'Administered during morning care visit. Compliance verified.',
  },
  {
    id: 'aud-2',
    action: 'CAREPLAN_UPDATED',
    target: 'Daily Exercise Plan',
    performedById: 'user-elena',
    performedByName: 'Dr. Elena Vance',
    timestamp: '2026-07-02T16:30:00.000Z',
    details: 'Added mild lower-body stretches to afternoon task list.',
  },
  {
    id: 'aud-3',
    action: 'RECORD_ACCESSED',
    target: 'Cardiology Lab Report',
    performedById: 'user-elena',
    performedByName: 'Dr. Elena Vance',
    timestamp: '2026-07-02T16:10:00.000Z',
    details: 'Accessed for routine health audit evaluation.',
  },
];
