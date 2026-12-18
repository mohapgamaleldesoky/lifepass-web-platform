import { HttpClient } from './client';
import type { LifePassApi } from './adapter';

/**
 * Real backend adapter. Paths are the contract the LifePass backend team
 * implements; see README for the full endpoint list.
 */
export function createHttpApi(client: HttpClient): LifePassApi {
  const get = <T>(path: string, query?: Record<string, string | number | boolean | undefined>) => client.request<T>('GET', path, { query });
  const post = <T>(path: string, body?: unknown) => client.request<T>('POST', path, { body });
  const patch = <T>(path: string, body?: unknown) => client.request<T>('PATCH', path, { body });

  return {
    auth: {
      login: (input) => post('/auth/login', input),
      logout: () => post<void>('/auth/logout'),
      me: () => get('/auth/session'),
    },
    patient: {
      getOverview: () => get('/patients/me/overview'),
      getProfile: () => get('/patients/me'),
      updateProfile: (input) => patch('/patients/me', input),
      getEmergencyDetails: () => get('/patients/me/emergency-profile'),
      updateEmergencyDetails: (input) => patch('/patients/me/emergency-profile', input),
      listActivity: () => get('/patients/me/activity'),
      getCard: () => get('/patients/me/card'),
      requestReplacementCard: () => post('/patients/me/card/replacement'),
      getSettings: () => get('/patients/me/settings'),
      updateSettings: (patchBody) => patch('/patients/me/settings', patchBody),
    },
    staff: {
      getOverview: (role) => get('/staff/overview', { role }),
      searchPatients: (query) => get('/patients', { query }),
      getPatient: (patientId) => get(`/patients/${encodeURIComponent(patientId)}`),
      listRecords: () => get('/records'),
      listVisits: () => get('/visits', { date: 'today' }),
      listAssignedPatients: () => get('/staff/assigned-patients'),
      listVitals: () => get('/vitals'),
      recordVitals: (input) => post('/vitals', input),
      listNotes: () => get('/notes'),
      addNote: (input) => post('/notes', input),
      listCheckIns: () => get('/check-ins', { date: 'today' }),
      identifyByCard: (cardId) => get('/cards/lookup', { cardId }),
      registerPatient: (input) => post('/patients', input),
    },
    admin: {
      getOverview: () => get('/admin/overview'),
      listUsers: () => get('/admin/users'),
      createUser: (input) => post('/admin/users', input),
      listVerification: () => get('/admin/verification'),
      approveVerification: (id) => post(`/admin/verification/${encodeURIComponent(id)}/approve`),
      listOrganizations: () => get('/admin/organizations'),
      listAudit: (query) => get('/admin/audit', { query }),
      getSettings: () => get('/admin/settings'),
      updateSettings: (patchBody) => patch('/admin/settings', patchBody),
    },
    public: {
      getEmergencyProfile: (cardId) => get(`/public/emergency/${encodeURIComponent(cardId)}`),
      getFallAlert: (alertId) => get(`/public/alerts/${encodeURIComponent(alertId)}`),
    },
  };
}
