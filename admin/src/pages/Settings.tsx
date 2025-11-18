import { useState } from 'react';
import { Save } from 'lucide-react';

export default function Settings() {
  const [settings, setSettings] = useState({
    appName: 'Regular Mind & Body',
    supportEmail: 'support@regularmind.app',
    privacyPolicyUrl: 'https://regularmind.app/privacy',
    termsUrl: 'https://regularmind.app/terms',
    defaultNotificationTime: '09:00',
    trialDays: 7,
    freeBreathingOnly: true,
  });

  const handleSave = () => {
    // Save settings to backend
    console.log('Saving settings:', settings);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <button onClick={handleSave} className="btn-primary flex items-center gap-2">
          <Save className="h-4 w-4" />
          Save Changes
        </button>
      </div>

      <div className="space-y-6">
        {/* General Settings */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            General Settings
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                App Name
              </label>
              <input
                type="text"
                value={settings.appName}
                onChange={(e) =>
                  setSettings({ ...settings, appName: e.target.value })
                }
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Support Email
              </label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) =>
                  setSettings({ ...settings, supportEmail: e.target.value })
                }
                className="input w-full"
              />
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Legal Links
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Privacy Policy URL
              </label>
              <input
                type="url"
                value={settings.privacyPolicyUrl}
                onChange={(e) =>
                  setSettings({ ...settings, privacyPolicyUrl: e.target.value })
                }
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Terms of Service URL
              </label>
              <input
                type="url"
                value={settings.termsUrl}
                onChange={(e) =>
                  setSettings({ ...settings, termsUrl: e.target.value })
                }
                className="input w-full"
              />
            </div>
          </div>
        </div>

        {/* Subscription Settings */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Subscription Settings
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Trial Period (days)
              </label>
              <input
                type="number"
                value={settings.trialDays}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    trialDays: parseInt(e.target.value),
                  })
                }
                className="input w-32"
              />
            </div>
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="freeBreathing"
                checked={settings.freeBreathingOnly}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    freeBreathingOnly: e.target.checked,
                  })
                }
                className="h-4 w-4 text-primary-500 rounded"
              />
              <label htmlFor="freeBreathing" className="text-sm text-gray-700">
                Free tier: Breathing activities only
              </label>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Default Notification Settings
          </h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Default Reminder Time
            </label>
            <input
              type="time"
              value={settings.defaultNotificationTime}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  defaultNotificationTime: e.target.value,
                })
              }
              className="input"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
