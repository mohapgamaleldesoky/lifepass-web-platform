import { useEffect, useState } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { useApi } from '../../hooks/useApi';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../../components/ui/Button';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { StateBlock } from '../../components/ui/StateBlock';
import type { AppSettings } from '../../types';

export function PatientSettingsPage() {
  const { data, loading, error, reload } = useApi(() => api.patient.getSettings(), []);
  const { theme, setTheme } = useTheme();
  const [prefs, setPrefs] = useState<Pick<AppSettings, 'productUpdates' | 'securityAlerts'>>({ productUpdates: true, securityAlerts: true });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [failure, setFailure] = useState<ApiError | null>(null);

  useEffect(() => {
    if (!data) return;
    setPrefs({ productUpdates: data.productUpdates, securityAlerts: data.securityAlerts });
    setTheme(data.theme);
  }, [data, setTheme]);

  const save = async () => {
    setSaving(true);
    setSaved(false);
    setFailure(null);
    try {
      await api.patient.updateSettings({ ...prefs, theme });
      setSaved(true);
    } catch (err) {
      setFailure(toApiError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="PATIENT WORKSPACE" title="Settings" description="Appearance and notifications for your LifePass account." />

      {error ? (
        <Panel>
          <StateBlock tone="error" title="We could not load your settings" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
        </Panel>
      ) : (
        <div className="split-panels">
          <Panel className="grow">
            <SectionTitle eyebrow="APPEARANCE" title="Theme" />
            <div className="segmented" role="radiogroup" aria-label="Theme">
              <button type="button" role="radio" aria-checked={theme === 'dark'} className={theme === 'dark' ? 'active' : ''} onClick={() => setTheme('dark')}>
                Dark
              </button>
              <button type="button" role="radio" aria-checked={theme === 'light'} className={theme === 'light' ? 'active' : ''} onClick={() => setTheme('light')}>
                Light
              </button>
            </div>

            <SectionTitle eyebrow="NOTIFICATIONS" title="What we send you" />
            <label className="checkbox">
              <input type="checkbox" checked={prefs.securityAlerts} onChange={(event) => setPrefs({ ...prefs, securityAlerts: event.target.checked })} />
              Security alerts when your profile is opened
            </label>
            <label className="checkbox">
              <input type="checkbox" checked={prefs.productUpdates} onChange={(event) => setPrefs({ ...prefs, productUpdates: event.target.checked })} />
              Product updates and release notes
            </label>

            {failure && <InlineNote tone="error">{failure.message}</InlineNote>}
            {saved && <InlineNote tone="success">Settings saved.</InlineNote>}

            <div className="form-actions">
              <Button onClick={save} loading={saving} disabled={loading}>
                Save settings
              </Button>
            </div>
          </Panel>

          <Panel className="focus-panel">
            <SectionTitle title="Privacy boundary" />
            <div className="privacy-note">
              <p>You can turn off product updates at any time. Security alerts about access to your emergency profile cannot be disabled.</p>
            </div>
          </Panel>
        </div>
      )}
    </>
  );
}
