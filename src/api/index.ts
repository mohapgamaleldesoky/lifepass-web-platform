import { HttpClient } from './client';
import { createHttpApi } from './httpAdapter';
import { createMockApi } from './mockAdapter';
import { getToken } from '../lib/session';
import type { LifePassApi } from './adapter';

const useMock = (import.meta.env.VITE_USE_MOCK ?? 'true') !== 'false';

export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? '/api';
export const usingMockApi = useMock;

export const api: LifePassApi = useMock
  ? createMockApi()
  : createHttpApi(new HttpClient({ baseUrl: apiBaseUrl, getToken }));

export type { LifePassApi } from './adapter';
export { ApiError, toApiError } from './types';
export type { CheckInRow, StaffOverview, AdminOverview, PatientOverview } from './adapter';
