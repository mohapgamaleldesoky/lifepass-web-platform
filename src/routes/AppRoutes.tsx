import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { isRole, paths } from './paths';
import { RequireAuth } from './RequireRole';
import { AppShell } from '../components/layout/AppShell';
import { ProductSwitcher } from '../components/layout/ProductSwitcher';
import { LoginPage } from '../pages/LoginPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { PublicEmergencyPage } from '../pages/public/PublicEmergencyPage';
import { FallAlertPage } from '../pages/public/FallAlertPage';
import { PatientOverviewPage } from '../pages/patient/PatientOverviewPage';
import { MedicalProfilePage } from '../pages/patient/MedicalProfilePage';
import { CardPage } from '../pages/patient/CardPage';
import { EmergencyDetailsPage } from '../pages/patient/EmergencyDetailsPage';
import { ActivityPage } from '../pages/patient/ActivityPage';
import { PatientSettingsPage } from '../pages/patient/PatientSettingsPage';
import { StaffOverviewPage } from '../pages/staff/StaffOverviewPage';
import { PatientSearchPage } from '../pages/staff/PatientSearchPage';
import { RecordVitalsPage } from '../pages/staff/RecordVitalsPage';
import { NursingNotesPage } from '../pages/staff/NursingNotesPage';
import { NfcScanPage } from '../pages/staff/NfcScanPage';
import { RegistrationPage } from '../pages/staff/RegistrationPage';
import { AssignedPatientsPage, CheckInsPage, DoctorVerificationPage, PatientRecordsPage, StaffProfilePage, VisitsPage } from '../pages/staff/RecordsPages';
import { AdminOverviewPage } from '../pages/admin/AdminOverviewPage';
import { UsersPage } from '../pages/admin/UsersPage';
import { VerificationPage } from '../pages/admin/VerificationPage';
import { OrganizationsPage } from '../pages/admin/OrganizationsPage';
import { AuditLogsPage } from '../pages/admin/AuditLogsPage';
import { AdminSettingsPage } from '../pages/admin/AdminSettingsPage';
import type { Role } from '../types';

const sections: Record<Role, Record<string, () => JSX.Element>> = {
  patient: {
    overview: PatientOverviewPage,
    'medical-profile': MedicalProfilePage,
    'lifepass-card': CardPage,
    'emergency-details': EmergencyDetailsPage,
    activity: ActivityPage,
    settings: PatientSettingsPage,
  },
  doctor: {
    overview: () => <StaffOverviewPage role="doctor" />,
    'patient-search': () => <PatientSearchPage role="doctor" />,
    'patient-records': PatientRecordsPage,
    visits: VisitsPage,
    verification: DoctorVerificationPage,
    profile: StaffProfilePage,
  },
  nurse: {
    overview: () => <StaffOverviewPage role="nurse" />,
    'assigned-patients': AssignedPatientsPage,
    'patient-search': () => <PatientSearchPage role="nurse" />,
    'record-vitals': RecordVitalsPage,
    'nursing-notes': NursingNotesPage,
  },
  receptionist: {
    overview: () => <StaffOverviewPage role="receptionist" />,
    'identify-patient': () => <PatientSearchPage role="receptionist" />,
    'nfc-scan': NfcScanPage,
    registration: RegistrationPage,
    'recent-check-ins': CheckInsPage,
  },
  admin: {
    overview: AdminOverviewPage,
    users: UsersPage,
    'doctor-verification': VerificationPage,
    organizations: OrganizationsPage,
    'audit-logs': AuditLogsPage,
    'system-settings': AdminSettingsPage,
  },
};

const searchTargets: Record<Role, string> = {
  patient: paths.app('patient', 'activity'),
  doctor: paths.app('doctor', 'patient-search'),
  nurse: paths.app('nurse', 'patient-search'),
  receptionist: paths.app('receptionist', 'identify-patient'),
  admin: paths.app('admin', 'audit-logs'),
};

function WorkspaceLayout() {
  const { role, section = 'overview' } = useParams();
  const { session } = useAuth();

  if (!session) return <Navigate to={paths.login} replace />;
  if (!isRole(role)) return <NotFoundPage />;
  if (session.user.role !== role) return <Navigate to={paths.app(session.user.role)} replace />;

  const Page = sections[role][section];
  if (!Page) return <NotFoundPage />;

  return (
    <>
      <ProductSwitcher />
      <AppShell role={role} searchTarget={searchTargets[role]}>
        <Page />
      </AppShell>
    </>
  );
}

function RootRedirect() {
  const { session } = useAuth();
  return <Navigate to={session ? paths.app(session.user.role) : paths.login} replace />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/emergency"
        element={
          <>
            <ProductSwitcher />
            <PublicEmergencyPage />
          </>
        }
      />
      <Route
        path="/emergency/:cardId"
        element={
          <>
            <ProductSwitcher />
            <PublicEmergencyPage />
          </>
        }
      />
      <Route
        path="/alert"
        element={
          <>
            <ProductSwitcher />
            <FallAlertPage />
          </>
        }
      />
      <Route
        path="/alert/:alertId"
        element={
          <>
            <ProductSwitcher />
            <FallAlertPage />
          </>
        }
      />
      <Route
        path="/app/:role/:section?"
        element={
          <RequireAuth>
            <WorkspaceLayout />
          </RequireAuth>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
