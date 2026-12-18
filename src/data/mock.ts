/**
 * Mock dataset used by the mock API adapter.
 * Kept in one place so the whole demo can be replaced by a real backend
 * without touching a single component.
 */
import type {
  ActivityItem,
  AdminUser,
  AuditEvent,
  CareNote,
  FallAlertInfo,
  LifePassCard,
  Organization,
  PatientProfile,
  PatientRecord,
  PatientRow,
  PlatformPoint,
  PriorityItem,
  VerificationRequest,
  VitalReading,
} from '../types';

export const patientRows: PatientRow[] = [
  { id: 'LP-2048-91', name: 'Maya Anderson', status: 'In consultation', time: '09:30', flag: 'Allergy alert' },
  { id: 'LP-5831-20', name: 'James Wilson', status: 'Waiting', time: '10:15', flag: 'Standard' },
  { id: 'LP-9012-44', name: 'Amelia Taylor', status: 'Vitals due', time: '10:45', flag: 'Fall risk' },
  { id: 'LP-6620-18', name: 'Benjamin Clark', status: 'Confirmed', time: '11:30', flag: 'Standard' },
];

export const prioritiesByRole: Record<string, PriorityItem[]> = {
  doctor: [
    { id: 'p1', time: 'Now', title: 'Maya Anderson', detail: 'Review allergy interaction', urgent: true },
    { id: 'p2', time: '10:30', title: 'Amelia Taylor', detail: 'Follow-up consultation' },
    { id: 'p3', time: '11:15', title: 'James Wilson', detail: 'Review care notes' },
  ],
  nurse: [
    { id: 'p1', time: 'Now', title: 'Maya Anderson', detail: 'Repeat oxygen saturation', urgent: true },
    { id: 'p2', time: '10:30', title: 'Amelia Taylor', detail: 'Routine vital signs' },
    { id: 'p3', time: '11:15', title: 'James Wilson', detail: 'Review care notes' },
  ],
};

export const patientActivity: ActivityItem[] = [
  { id: 'a1', title: 'Card scanned', detail: 'St. Joseph Medical Center · 12 May' },
  { id: 'a2', title: 'Profile updated', detail: 'Emergency contacts · 09 May' },
  { id: 'a3', title: 'Secure sign-in', detail: 'iPhone 15 Pro · 08 May' },
];

export const adminChart: PlatformPoint[] = [
  { label: 'W1', value: 42 },
  { label: 'W2', value: 56 },
  { label: 'W3', value: 49 },
  { label: 'W4', value: 70 },
  { label: 'W5', value: 64 },
  { label: 'W6', value: 78 },
  { label: 'W7', value: 72 },
  { label: 'W8', value: 91 },
  { label: 'W9', value: 84 },
  { label: 'W10', value: 96 },
  { label: 'W11', value: 88 },
  { label: 'W12', value: 100 },
];

export const verificationQueue: VerificationRequest[] = [
  { id: 'v-1082', name: 'Dr. Elena Rossi', specialty: 'Cardiology', clinic: 'St. Joseph', submittedAt: '2 hours ago', priority: true },
  { id: 'v-1081', name: 'Dr. Lucas Martin', specialty: 'Neurology', clinic: 'City Health', submittedAt: '5 hours ago', priority: false },
  { id: 'v-1080', name: 'Dr. Aisha Khan', specialty: 'Pediatrics', clinic: 'Willow Clinic', submittedAt: 'Yesterday', priority: false },
];

export const auditEvents: AuditEvent[] = [
  { id: 'e1', event: 'Patient record accessed', actor: 'Dr. N. Williams', scope: 'LP-2048-91', time: '2 min ago', result: 'Authorized' },
  { id: 'e2', event: 'Permission policy updated', actor: 'Aiden Brooks', scope: 'Nurse role', time: '18 min ago', result: 'Completed' },
  { id: 'e3', event: 'Doctor documents viewed', actor: 'Emily Chen', scope: 'Verification #1082', time: '42 min ago', result: 'Authorized' },
  { id: 'e4', event: 'Emergency profile opened', actor: 'Public responder', scope: 'LP-2048-91', time: '1 hour ago', result: 'Authorized' },
  { id: 'e5', event: 'Failed sign-in attempt', actor: 'unknown@clinic.org', scope: 'Doctor role', time: '3 hours ago', result: 'Blocked' },
];

export const organizations: Organization[] = [
  { id: 'o1', name: 'St. Joseph Medical Center', type: 'Hospital', members: 412, status: 'Active' },
  { id: 'o2', name: 'City Health', type: 'Clinic network', members: 168, status: 'Active' },
  { id: 'o3', name: 'Willow Clinic', type: 'Clinic', members: 34, status: 'Review' },
];

export const adminUsers: AdminUser[] = [
  { id: 'u1', name: 'Aiden Brooks', email: 'aiden.brooks@lifepass.health', role: 'admin', status: 'Active', lastActive: 'Now' },
  { id: 'u2', name: 'Dr. Noah Williams', email: 'noah.williams@lifepass.health', role: 'doctor', status: 'Active', lastActive: '4 min ago' },
  { id: 'u3', name: 'Olivia Davis, RN', email: 'olivia.davis@lifepass.health', role: 'nurse', status: 'Active', lastActive: '12 min ago' },
  { id: 'u4', name: 'Sophia Miller', email: 'sophia.miller@lifepass.health', role: 'receptionist', status: 'Active', lastActive: '20 min ago' },
  { id: 'u5', name: 'Maya Anderson', email: 'maya.anderson@lifepass.health', role: 'patient', status: 'Active', lastActive: 'Yesterday' },
  { id: 'u6', name: 'Dr. Lucas Martin', email: 'lucas.martin@cityhealth.org', role: 'doctor', status: 'Pending', lastActive: 'Never' },
];

export const mayaProfile: PatientProfile = {
  id: 'LP-2048-91',
  name: 'Maya Anderson',
  birthDate: '14 August 1994',
  sex: 'Female',
  bloodType: 'O+',
  lastConfirmed: '09 May 2026',
  allergies: [
    { name: 'Penicillin', severity: 'Severe · Anaphylaxis risk' },
    { name: 'Peanuts', severity: 'Severe · Carries epinephrine' },
  ],
  conditions: [{ name: 'Asthma', status: 'Controlled', note: 'Rescue inhaler: Albuterol 90 mcg' }],
  medications: [{ name: 'Albuterol', dose: '90 mcg', schedule: 'As needed' }],
  contact: { name: 'Ethan Anderson', relation: 'Spouse · Primary contact', phone: '+1 (415) 555-0142' },
};

export const patientProfiles: Record<string, PatientProfile> = {
  'LP-2048-91': mayaProfile,
  'LP-5831-20': {
    id: 'LP-5831-20',
    name: 'James Wilson',
    birthDate: '02 February 1968',
    sex: 'Male',
    bloodType: 'A-',
    lastConfirmed: '02 April 2026',
    allergies: [{ name: 'Latex', severity: 'Moderate · Contact rash' }],
    conditions: [{ name: 'Type 2 diabetes', status: 'Managed', note: 'Metformin 500 mg twice daily' }],
    medications: [{ name: 'Metformin', dose: '500 mg', schedule: 'Twice daily' }],
    contact: { name: 'Grace Wilson', relation: 'Daughter · Primary contact', phone: '+1 (415) 555-0188' },
  },
  'LP-9012-44': {
    id: 'LP-9012-44',
    name: 'Amelia Taylor',
    birthDate: '27 September 1949',
    sex: 'Female',
    bloodType: 'B+',
    lastConfirmed: '18 June 2026',
    allergies: [],
    conditions: [{ name: 'Osteoarthritis', status: 'Monitoring', note: 'Fall risk · mobility aid' }],
    medications: [{ name: 'Paracetamol', dose: '500 mg', schedule: 'As needed' }],
    contact: { name: 'Daniel Taylor', relation: 'Son · Primary contact', phone: '+1 (415) 555-0110' },
  },
  'LP-6620-18': {
    id: 'LP-6620-18',
    name: 'Benjamin Clark',
    birthDate: '11 November 1985',
    sex: 'Male',
    bloodType: 'AB+',
    lastConfirmed: '30 July 2026',
    allergies: [{ name: 'Sulfa drugs', severity: 'Mild · Rash' }],
    conditions: [{ name: 'Hypertension', status: 'Controlled', note: 'Home monitoring' }],
    medications: [{ name: 'Amlodipine', dose: '5 mg', schedule: 'Once daily' }],
    contact: { name: 'Ruth Clark', relation: 'Partner · Primary contact', phone: '+1 (415) 555-0164' },
  },
};

export const patientRecords: PatientRecord[] = [
  { id: 'r1', patientName: 'Maya Anderson', title: 'Allergy assessment', summary: 'Penicillin and peanut allergy reconfirmed at intake.', updatedAt: '2h ago', status: 'Review' },
  { id: 'r2', patientName: 'James Wilson', title: 'Medication review', summary: 'Metformin dose unchanged, next review in 3 months.', updatedAt: '3h ago', status: 'Current' },
  { id: 'r3', patientName: 'Amelia Taylor', title: 'Vital signs recorded', summary: 'Oxygen saturation 96%, blood pressure 128/78.', updatedAt: '4h ago', status: 'Current' },
  { id: 'r4', patientName: 'Benjamin Clark', title: 'Visit summary', summary: 'Routine hypertension follow-up, no changes.', updatedAt: '5h ago', status: 'Current' },
];

export const careNotes: CareNote[] = [
  { id: 'n1', patientName: 'Maya Anderson', author: 'Olivia Davis, RN', at: '09:42', body: 'Oxygen saturation 94% on room air, repeat in 15 minutes.' },
  { id: 'n2', patientName: 'Amelia Taylor', author: 'Olivia Davis, RN', at: '08:55', body: 'Mobility aid checked, fall precautions reinforced.' },
  { id: 'n3', patientName: 'James Wilson', author: 'Olivia Davis, RN', at: '08:20', body: 'Blood glucose 7.1 mmol/L before breakfast.' },
];

export const vitals: VitalReading[] = [
  { id: 'v1', patientName: 'Maya Anderson', at: '09:42', heartRate: '88 bpm', oxygen: '94%', bloodPressure: '118/74', temperature: '36.8 °C' },
  { id: 'v2', patientName: 'Amelia Taylor', at: '08:55', heartRate: '76 bpm', oxygen: '96%', bloodPressure: '128/78', temperature: '36.5 °C' },
  { id: 'v3', patientName: 'James Wilson', at: '08:20', heartRate: '82 bpm', oxygen: '97%', bloodPressure: '132/84', temperature: '36.6 °C' },
];

export const lifePassCard: LifePassCard = {
  id: 'LP-2048-91',
  status: 'Active',
  issuedAt: '18 March 2025',
  lastScan: '12 May 2026',
  member: 'Maya Anderson',
};

export const fallAlert: FallAlertInfo = {
  id: 'alert-4471',
  patient: mayaProfile,
  firedAt: '14:32',
  firedLabel: 'Today, 18 Dec · 3 min ago',
  address: '214 Maple Avenue, Apt 3B',
  coordinates: '40.7411, -73.9897',
  accuracy: '12 m',
  source: 'Phone GPS · fall sensor',
  mapsUrl: 'https://www.google.com/maps?q=40.7411,-73.9897',
  timeline: [
    { label: '14:32', detail: "Fall detected on Maya's phone", done: true },
    { label: '14:32', detail: 'No response to the on-screen check', done: true },
    { label: '14:33', detail: 'Alert sent to Ethan Anderson', done: true },
    { label: 'Now', detail: 'Waiting for a responder to acknowledge', done: false },
  ],
  contact: { ...mayaProfile.contact, notifiedAt: 'Notified 14:33' },
};

export const checkIns = [
  { id: 'c1', name: 'Maya Anderson', card: 'LP-2048-91', desk: 'North Wing', time: '09:12', state: 'Checked in' },
  { id: 'c2', name: 'James Wilson', card: 'LP-5831-20', desk: 'North Wing', time: '09:48', state: 'Checked in' },
  { id: 'c3', name: 'Amelia Taylor', card: 'LP-9012-44', desk: 'South Wing', time: '10:03', state: 'Waiting' },
  { id: 'c4', name: 'Benjamin Clark', card: 'LP-6620-18', desk: 'North Wing', time: '10:31', state: 'Checked in' },
];
