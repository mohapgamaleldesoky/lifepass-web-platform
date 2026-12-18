import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { api, usingMockApi } from '../api';
import type { LoginInput, Session } from '../api/types';
import type { Role } from '../types';
import { readSession, writeSession } from '../lib/session';
import { roleConfig } from '../config/roles';

interface AuthContextValue {
  session: Session | null;
  signIn: (input: LoginInput) => Promise<Session>;
  signOut: () => Promise<void>;
  /** Demo-only: switch the workspace without a real credential exchange. */
  switchRole: (role: Role) => Promise<void>;
  canSwitchRole: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => readSession());

  const signIn = useCallback(async (input: LoginInput) => {
    const next = await api.auth.login(input);
    writeSession(next);
    setSession(next);
    return next;
  }, []);

  const signOut = useCallback(async () => {
    try {
      await api.auth.logout();
    } catch {
      /* signing out locally matters more than the server round-trip */
    }
    writeSession(null);
    setSession(null);
  }, []);

  const switchRole = useCallback(async (role: Role) => {
    const cfg = roleConfig[role];
    const next = await api.auth.login({ email: cfg.email, password: 'demo', role });
    writeSession(next);
    setSession(next);
  }, []);

  const value = useMemo(
    () => ({ session, signIn, signOut, switchRole, canSwitchRole: usingMockApi }),
    [session, signIn, signOut, switchRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
