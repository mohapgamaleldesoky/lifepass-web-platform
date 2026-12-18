import type {
  ActivityItem,
  AdminUser,
  AppSettings,
  AuditEvent,
  CareNote,
  FallAlertInfo,
  LifePassCard,
  Metric,
  Organization,
  PatientProfile,
  PatientRecord,
  PatientRow,
  PlatformPoint,
  PriorityItem,
  Role,
  VerificationRequest,
  VitalReading,
} from '../types';
import type {
  CreateUserInput,
  EmergencyContactInput,
  LoginInput,
  NoteInput,
  ProfileInput,
  RegistrationInput,
  Session,
  VitalsInput,
} from './types';

export interface CheckInRow {
  id: string;
  name: string;
  card: string;
  desk: string;
  time: string;
  state: string;
}

export interface PatientOverview {
  metrics: Metric[];
  profile: PatientProfile;
  activity: ActivityItem[];
}

export interface StaffOverview {
  metrics: Metric[];
  queue: PatientRow[];
  priorities: PriorityItem[];
}

export interface AdminOverview {
  metrics: Metric[];
  chart: PlatformPoint[];
  verification: VerificationRequest[];
  audit: AuditEvent[];
}

/**
 * One typed method per backend endpoint. The mock adapter and the HTTP adapter
 * implement the same interface, so switching to the real backend is a one-line
 * change in api/index.ts.
 */
export interface LifePassApi {
  auth: {
    login(input: LoginInput): Promise<Session>;
    logout(): Promise<void>;
    me(): Promise<Session['user']>;
  };
  patient: {
    getOverview(): Promise<PatientOverview>;
    getProfile(): Promise<PatientProfile>;
    updateProfile(input: ProfileInput): Promise<PatientProfile>;
    getEmergencyDetails(): Promise<PatientProfile>;
    updateEmergencyDetails(input: EmergencyContactInput): Promise<PatientProfile>;
    listActivity(): Promise<ActivityItem[]>;
    getCard(): Promise<LifePassCard>;
    requestReplacementCard(): Promise<LifePassCard>;
    getSettings(): Promise<AppSettings>;
    updateSettings(patch: Partial<AppSettings>): Promise<AppSettings>;
  };
  staff: {
    getOverview(role: Exclude<Role, 'patient' | 'admin'>): Promise<StaffOverview>;
    searchPatients(query: string): Promise<PatientRow[]>;
    getPatient(patientId: string): Promise<PatientProfile>;
    listRecords(): Promise<PatientRecord[]>;
    listVisits(): Promise<PatientRow[]>;
    listAssignedPatients(): Promise<PatientRow[]>;
    listVitals(): Promise<VitalReading[]>;
    recordVitals(input: VitalsInput): Promise<VitalReading>;
    listNotes(): Promise<CareNote[]>;
    addNote(input: NoteInput): Promise<CareNote>;
    listCheckIns(): Promise<CheckInRow[]>;
    identifyByCard(cardId: string): Promise<PatientRow>;
    registerPatient(input: RegistrationInput): Promise<PatientRow>;
  };
  admin: {
    getOverview(): Promise<AdminOverview>;
    listUsers(): Promise<AdminUser[]>;
    createUser(input: CreateUserInput): Promise<AdminUser>;
    listVerification(): Promise<VerificationRequest[]>;
    approveVerification(id: string): Promise<VerificationRequest>;
    listOrganizations(): Promise<Organization[]>;
    listAudit(query: string): Promise<AuditEvent[]>;
    getSettings(): Promise<AppSettings>;
    updateSettings(patch: Partial<AppSettings>): Promise<AppSettings>;
  };
  public: {
    getEmergencyProfile(cardId: string): Promise<PatientProfile>;
    getFallAlert(alertId: string): Promise<FallAlertInfo>;
  };
}
