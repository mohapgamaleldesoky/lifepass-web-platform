import type { Role } from '../types';

export const paths = {
  login: '/login',
  app: (role: Role, section = 'overview') => `/app/${role}/${section}`,
  emergency: (cardId = 'LP-2048-91') => `/emergency/${cardId}`,
  fallAlert: (alertId = 'alert-4471') => `/alert/${alertId}`,
};

export function isRole(value: string | undefined): value is Role {
  return value === 'patient' || value === 'doctor' || value === 'nurse' || value === 'receptionist' || value === 'admin';
}
