import {
  adminChart,
  adminUsers,
  auditEvents,
  careNotes,
  checkIns,
  fallAlert,
  lifePassCard,
  mayaProfile,
  organizations,
  patientActivity,
  patientProfiles,
  patientRecords,
  patientRows,
  prioritiesByRole,
  verificationQueue,
  vitals,
} from '../data/mock';
import { metricContent, roleConfig } from '../config/roles';
import type { AdminUser, AppSettings, CareNote, PatientProfile, PatientRow, Role, VerificationRequest, VitalReading } from '../types';
import type { LifePassApi } from './adapter';
import { ApiError, type CreateUserInput, type ProfileInput, type RegistrationInput, type Session, type VitalsInput } from './types';

const LATENCY_MS = 320;
const FAIL = import.meta.env.VITE_MOCK_FAIL === '1';

let queue = [...verificationQueue];
let users = [...adminUsers];
let notes = [...careNotes];
let readings = [...vitals];
let profile: PatientProfile = structuredClone(mayaProfile);
let card = { ...lifePassCard };
let settings: AppSettings = { theme: 'dark', productUpdates: true, securityAlerts: true, auditRetentionDays: 365 };

function wait<T>(value: T, ms = LATENCY_MS): Promise<T> {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      if (FAIL) {
        reject(new ApiError('The LifePass service is unavailable right now. Try again in a moment.', { status: 503, code: 'service_unavailable' }));
        return;
      }
      resolve(value);
    }, ms);
  });
}

function requireFields(fields: Record<string, string>) {
  const fieldErrors: Record<string, string> = {};
  Object.entries(fields).forEach(([key, value]) => {
    if (!value || !value.trim()) fieldErrors[key] = 'This field is required.';
  });
  if (Object.keys(fieldErrors).length > 0) {
    throw new ApiError('Please complete the highlighted fields.', { status: 422, code: 'validation_failed', fieldErrors });
  }
}

const splitList = (value: string) => value.split(',').map((item) => item.trim()).filter(Boolean);

export function createMockApi(): LifePassApi {
  return {
    auth: {
      async login({ email, password, role }) {
        requireFields({ email, password });
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          throw new ApiError('Enter a valid email address.', { status: 422, code: 'validation_failed', fieldErrors: { email: 'Enter a valid email address.' } });
        }
        const cfg = roleConfig[role];
        const session: Session = {
          token: `mock-${role}-token`,
          user: { id: `user-${role}`, name: cfg.name, email: email.trim(), role, detail: cfg.detail },
        };
        return wait(session, 420);
      },
      async logout() {
        return wait(undefined, 120);
      },
      async me() {
        return wait({ id: 'user-patient', name: roleConfig.patient.name, email: roleConfig.patient.email, role: 'patient' as Role, detail: roleConfig.patient.detail });
      },
    },
    patient: {
      async getOverview() {
        return wait({ metrics: metricContent.patient, profile: structuredClone(profile), activity: patientActivity });
      },
      getProfile: () => wait(structuredClone(profile)),
      async updateProfile(input: ProfileInput) {
        requireFields({ bloodType: input.bloodType });
        profile = {
          ...profile,
          bloodType: input.bloodType.trim(),
          lastConfirmed: 'Today',
          allergies: splitList(input.allergies).map((name) => ({ name, severity: 'Review needed' })),
          conditions: splitList(input.conditions).map((name) => ({ name, status: 'Monitoring', note: 'Updated by patient' })),
          medications: splitList(input.medications).map((name) => ({ name, dose: '—', schedule: 'As prescribed' })),
        };
        return wait(structuredClone(profile), 520);
      },
      getEmergencyDetails: () => wait(structuredClone(profile)),
      async updateEmergencyDetails(input) {
        requireFields({ contactName: input.contactName, contactPhone: input.contactPhone });
        profile = {
          ...profile,
          contact: { name: input.contactName.trim(), relation: profile.contact.relation, phone: input.contactPhone.trim() },
        };
        return wait(structuredClone(profile), 480);
      },
      listActivity: () => wait(patientActivity),
      getCard: () => wait({ ...card }),
      getSettings: () => wait({ ...settings }),
      async updateSettings(patch) {
        settings = { ...settings, ...patch };
        return wait({ ...settings }, 320);
      },
      async requestReplacementCard() {
        card = { ...card, status: 'Replacement ordered', issuedAt: 'Pending' };
        return wait({ ...card }, 600);
      },
    },
    staff: {
      async getOverview(role) {
        return wait({
          metrics: metricContent[role],
          queue: patientRows,
          priorities: prioritiesByRole[role] ?? [],
        });
      },
      async searchPatients(query) {
        const term = query.trim().toLowerCase();
        if (!term) return wait(patientRows);
        const matches = patientRows.filter((row) => `${row.name} ${row.id}`.toLowerCase().includes(term));
        return wait(matches);
      },
      async getPatient(patientId) {
        const found = patientProfiles[patientId];
        if (!found) throw new ApiError('No patient found for that ID.', { status: 404, code: 'not_found' });
        return wait(structuredClone(found));
      },
      listRecords: () => wait(patientRecords),
      listVisits: () => wait(patientRows),
      listAssignedPatients: () => wait(patientRows.slice(0, 3)),
      listVitals: () => wait([...readings]),
      async recordVitals(input: VitalsInput) {
        requireFields({ patientId: input.patientId, heartRate: input.heartRate, oxygen: input.oxygen, bloodPressure: input.bloodPressure });
        const patient = patientProfiles[input.patientId];
        if (!patient) throw new ApiError('Unknown patient ID.', { status: 404, code: 'not_found' });
        const reading: VitalReading = {
          id: `v-${readings.length + 1}`,
          patientName: patient.name,
          at: 'Just now',
          heartRate: `${input.heartRate} bpm`,
          oxygen: `${input.oxygen}%`,
          bloodPressure: input.bloodPressure,
          temperature: input.temperature || '—',
        };
        readings = [reading, ...readings];
        return wait(reading, 520);
      },
      listNotes: () => wait([...notes]),
      async addNote(input) {
        requireFields({ body: input.body });
        const patient = patientProfiles[input.patientId];
        const note: CareNote = {
          id: `n-${notes.length + 1}`,
          patientName: patient?.name ?? 'Unassigned patient',
          author: 'Olivia Davis, RN',
          at: 'Just now',
          body: input.body.trim(),
        };
        notes = [note, ...notes];
        return wait(note, 450);
      },
      listCheckIns: () => wait(checkIns),
      async identifyByCard(cardId) {
        const row = patientRows.find((item) => item.id.toLowerCase() === cardId.trim().toLowerCase());
        if (!row) throw new ApiError('That card is not registered to an active patient.', { status: 404, code: 'card_not_found' });
        return wait(row);
      },
      async registerPatient(input: RegistrationInput) {
        requireFields({ name: input.name, email: input.email, dateOfBirth: input.dateOfBirth });
        const row: PatientRow = {
          id: `LP-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(10 + Math.random() * 89)}`,
          name: input.name.trim(),
          status: 'Registered',
          time: 'Now',
          flag: input.reason || 'Standard',
        };
        patientRows.unshift(row);
        return wait(row, 560);
      },
    },
    admin: {
      async getOverview() {
        return wait({
          metrics: metricContent.admin,
          chart: adminChart,
          verification: queue,
          audit: auditEvents.slice(0, 3),
        });
      },
      listUsers: () => wait([...users]),
      async createUser(input: CreateUserInput) {
        requireFields({ name: input.name, email: input.email });
        const user: AdminUser = {
          id: `u-${users.length + 1}`,
          name: input.name.trim(),
          email: input.email.trim(),
          role: input.role,
          status: 'Invited',
          lastActive: 'Never',
        };
        users = [user, ...users];
        return wait(user, 520);
      },
      listVerification: () => wait([...queue]),
      async approveVerification(id: string) {
        const found = queue.find((item) => item.id === id);
        if (!found) throw new ApiError('That verification request no longer exists.', { status: 404, code: 'not_found' });
        queue = queue.filter((item) => item.id !== id);
        return wait({ ...found }, 400);
      },
      listOrganizations: () => wait(organizations),
      async listAudit(query: string) {
        const term = query.trim().toLowerCase();
        if (!term) return wait([...auditEvents]);
        return wait(auditEvents.filter((event) => `${event.event} ${event.actor} ${event.scope}`.toLowerCase().includes(term)));
      },
      getSettings: () => wait({ ...settings }),
      async updateSettings(patch: Partial<AppSettings>) {
        settings = { ...settings, ...patch };
        return wait({ ...settings }, 380);
      },
    },
    public: {
      async getEmergencyProfile(cardId: string) {
        const found = patientProfiles[cardId] ?? patientProfiles['LP-2048-91'];
        return wait(structuredClone(found), 380);
      },
      getFallAlert: () => wait(structuredClone(fallAlert), 380),
    },
  };
}
