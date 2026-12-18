/** Domain types shared by the UI, the API adapters and the mock data. */

export type Role = 'patient' | 'doctor' | 'nurse' | 'receptionist' | 'admin';

export const ROLES: Role[] = ['patient', 'doctor', 'nurse', 'receptionist', 'admin'];

export interface SessionUser {
  id: string;
  name: string;
  role: Role;
  detail: string;
  email: string;
}

export interface Metric {
  label: string;
  value: string;
  note: string;
  icon: IconName;
}

export type IconName =
  | 'activity' | 'alert' | 'arrow' | 'bell' | 'card' | 'check' | 'chevron' | 'clock'
  | 'document' | 'heart' | 'home' | 'lock' | 'menu' | 'moon' | 'plus' | 'search'
  | 'settings' | 'shield' | 'spark' | 'sun' | 'user' | 'users';

export interface NavItem {
  label: string;
  slug: string;
  icon: IconName;
  badge?: string;
}

/** One row in a queue or list table. */
export interface PatientRow {
  id: string;
  name: string;
  status: string;
  time: string;
  flag: string;
}

export interface PriorityItem {
  id: string;
  time: string;
  title: string;
  detail: string;
  urgent?: boolean;
}

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
}

export interface AuditEvent {
  id: string;
  event: string;
  actor: string;
  scope: string;
  time: string;
  result: string;
}

export interface VerificationRequest {
  id: string;
  name: string;
  specialty: string;
  clinic: string;
  submittedAt: string;
  priority: boolean;
}

export interface Organization {
  id: string;
  name: string;
  type: string;
  members: number;
  status: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: string;
  lastActive: string;
}

export interface Allergy {
  name: string;
  severity: string;
}

export interface Condition {
  name: string;
  status: string;
  note: string;
}

export interface Medication {
  name: string;
  dose: string;
  schedule: string;
}

export interface EmergencyContact {
  name: string;
  relation: string;
  phone: string;
  notifiedAt?: string;
}

export interface PatientProfile {
  id: string;
  name: string;
  birthDate: string;
  sex: string;
  bloodType: string;
  lastConfirmed: string;
  allergies: Allergy[];
  conditions: Condition[];
  medications: Medication[];
  contact: EmergencyContact;
}

export interface CareNote {
  id: string;
  patientName: string;
  author: string;
  at: string;
  body: string;
}

export interface VitalReading {
  id: string;
  patientName: string;
  at: string;
  heartRate: string;
  oxygen: string;
  bloodPressure: string;
  temperature: string;
}

export interface LifePassCard {
  id: string;
  status: string;
  issuedAt: string;
  lastScan: string;
  member: string;
}

export interface FallAlertInfo {
  id: string;
  patient: PatientProfile;
  firedAt: string;
  firedLabel: string;
  address: string;
  coordinates: string;
  accuracy: string;
  source: string;
  mapsUrl: string;
  timeline: { label: string; detail: string; done: boolean }[];
  contact: EmergencyContact;
}

export interface PlatformPoint {
  label: string;
  value: number;
}

export interface PatientRecord {
  id: string;
  patientName: string;
  title: string;
  summary: string;
  updatedAt: string;
  status: string;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  productUpdates: boolean;
  securityAlerts: boolean;
  auditRetentionDays: number;
}
