export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';

export interface RequestOptions {
  query?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
  signal?: AbortSignal;
  headers?: Record<string, string>;
}

/** Every failure the UI can see is an ApiError, whoever produced it. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fieldErrors?: Record<string, string>;

  constructor(message: string, options: { status?: number; code?: string; fieldErrors?: Record<string, string> } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = options.status ?? 0;
    this.code = options.code ?? 'unknown_error';
    this.fieldErrors = options.fieldErrors;
  }

  static isApiError(value: unknown): value is ApiError {
    return value instanceof ApiError;
  }
}

export function toApiError(value: unknown): ApiError {
  if (ApiError.isApiError(value)) return value;
  if (value instanceof Error) {
    return new ApiError(value.message || 'Something went wrong.', { code: value.name === 'AbortError' ? 'aborted' : 'client_error' });
  }
  return new ApiError('Something went wrong.');
}

export interface Session {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: import('../types').Role;
    detail: string;
  };
}

export interface LoginInput {
  email: string;
  password: string;
  role: import('../types').Role;
}

export interface ProfileInput {
  bloodType: string;
  allergies: string;
  conditions: string;
  medications: string;
}

export interface EmergencyContactInput {
  contactName: string;
  contactPhone: string;
  shareAllergies: boolean;
  shareConditions: boolean;
  shareMedications: boolean;
}

export interface VitalsInput {
  patientId: string;
  heartRate: string;
  oxygen: string;
  bloodPressure: string;
  temperature: string;
}

export interface RegistrationInput {
  name: string;
  email: string;
  dateOfBirth: string;
  reason: string;
}

export interface NoteInput {
  patientId: string;
  body: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
  role: import('../types').Role;
}
