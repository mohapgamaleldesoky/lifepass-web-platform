import type { Metric, NavItem, Role } from '../types';

export interface RoleConfig {
  label: string;
  name: string;
  detail: string;
  avatar: string;
  email: string;
  home: string;
}

export const roleConfig: Record<Role, RoleConfig> = {
  patient: {
    label: 'Patient',
    name: 'Maya Anderson',
    detail: 'Patient ID · LP-2048-91',
    avatar: 'MA',
    email: 'maya.anderson@lifepass.health',
    home: 'overview',
  },
  doctor: {
    label: 'Doctor',
    name: 'Dr. Noah Williams',
    detail: 'Cardiology · Verified',
    avatar: 'NW',
    email: 'noah.williams@lifepass.health',
    home: 'overview',
  },
  nurse: {
    label: 'Nurse',
    name: 'Olivia Davis, RN',
    detail: 'Emergency Department',
    avatar: 'OD',
    email: 'olivia.davis@lifepass.health',
    home: 'overview',
  },
  receptionist: {
    label: 'Reception',
    name: 'Sophia Miller',
    detail: 'North Wing Front Desk',
    avatar: 'SM',
    email: 'sophia.miller@lifepass.health',
    home: 'overview',
  },
  admin: {
    label: 'Admin',
    name: 'Aiden Brooks',
    detail: 'Platform administrator',
    avatar: 'AB',
    email: 'aiden.brooks@lifepass.health',
    home: 'overview',
  },
};

export const navByRole: Record<Role, NavItem[]> = {
  patient: [
    { label: 'Overview', slug: 'overview', icon: 'home' },
    { label: 'Medical profile', slug: 'medical-profile', icon: 'heart' },
    { label: 'LifePass card', slug: 'lifepass-card', icon: 'card' },
    { label: 'Emergency details', slug: 'emergency-details', icon: 'alert' },
    { label: 'Activity', slug: 'activity', icon: 'activity' },
    { label: 'Settings', slug: 'settings', icon: 'settings' },
  ],
  doctor: [
    { label: 'Overview', slug: 'overview', icon: 'home' },
    { label: 'Patient search', slug: 'patient-search', icon: 'search' },
    { label: 'Patient records', slug: 'patient-records', icon: 'document' },
    { label: 'Visits', slug: 'visits', icon: 'clock' },
    { label: 'Verification', slug: 'verification', icon: 'shield' },
    { label: 'Profile', slug: 'profile', icon: 'user' },
  ],
  nurse: [
    { label: 'Overview', slug: 'overview', icon: 'home' },
    { label: 'Assigned patients', slug: 'assigned-patients', icon: 'users' },
    { label: 'Patient search', slug: 'patient-search', icon: 'search' },
    { label: 'Record vitals', slug: 'record-vitals', icon: 'activity' },
    { label: 'Nursing notes', slug: 'nursing-notes', icon: 'document' },
  ],
  receptionist: [
    { label: 'Overview', slug: 'overview', icon: 'home' },
    { label: 'Identify patient', slug: 'identify-patient', icon: 'search' },
    { label: 'NFC scan', slug: 'nfc-scan', icon: 'card' },
    { label: 'Registration', slug: 'registration', icon: 'document' },
    { label: 'Recent check-ins', slug: 'recent-check-ins', icon: 'clock' },
  ],
  admin: [
    { label: 'Overview', slug: 'overview', icon: 'home' },
    { label: 'Users', slug: 'users', icon: 'users' },
    { label: 'Doctor verification', slug: 'doctor-verification', icon: 'shield', badge: '28' },
    { label: 'Organizations', slug: 'organizations', icon: 'heart' },
    { label: 'Audit logs', slug: 'audit-logs', icon: 'document' },
    { label: 'System settings', slug: 'system-settings', icon: 'settings' },
  ],
};

export const metricContent: Record<Role, Metric[]> = {
  patient: [
    { label: 'Profile readiness', value: '92%', note: '2 details to complete', icon: 'user' },
    { label: 'Card status', value: 'Active', note: 'Last scanned 12 May', icon: 'card' },
    { label: 'Emergency access', value: 'Protected', note: 'Permissions up to date', icon: 'shield' },
  ],
  doctor: [
    { label: 'Patients today', value: '12', note: '4 remaining visits', icon: 'users' },
    { label: 'Pending notes', value: '3', note: 'Requires signature', icon: 'document' },
    { label: 'Access status', value: 'Verified', note: 'Renewal Mar 2027', icon: 'shield' },
  ],
  nurse: [
    { label: 'Assigned patients', value: '8', note: '2 high priority', icon: 'users' },
    { label: 'Vitals due', value: '4', note: 'Next in 18 minutes', icon: 'activity' },
    { label: 'Handover notes', value: '6', note: 'All acknowledged', icon: 'document' },
  ],
  receptionist: [
    { label: 'Checked in today', value: '46', note: '+8 from yesterday', icon: 'users' },
    { label: 'Waiting now', value: '7', note: 'Average 11 minutes', icon: 'clock' },
    { label: 'Registrations', value: '5', note: '1 needs review', icon: 'document' },
  ],
  admin: [
    { label: 'Active users', value: '24,892', note: '+12.4% this month', icon: 'users' },
    { label: 'Active cards', value: '18,430', note: '98.7% healthy', icon: 'card' },
    { label: 'Pending reviews', value: '28', note: '7 high priority', icon: 'shield' },
  ],
};

export const roleLabel = (role: Role) => roleConfig[role].label;
