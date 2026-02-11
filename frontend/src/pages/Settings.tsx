import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Sun, Moon, Save } from 'lucide-react';

export function Settings() {
  const theme = useStore((state) => state.theme);
  const setTheme = useStore((state) => state.setTheme);
  const addToast = useStore((state) => state.addToast);
  const settings = useStore((state) => state.settings);
  const updateSettings = useStore((state) => state.updateSettings);

  const [apiEndpoint, setApiEndpoint] = useState(settings.apiEndpoint);
  const [autoRefresh, setAutoRefresh] = useState(settings.autoRefresh);
  const [refreshInterval, setRefreshInterval] = useState(settings.refreshInterval / 1000);

  const handleSave = () => {
    updateSettings({
      apiEndpoint,
      autoRefresh,
      refreshInterval: refreshInterval * 1000,
    });

    addToast({
      type: 'success',
      message: 'Settings saved successfully',
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your application preferences
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 divide-y divide-gray-200 dark:divide-gray-700">
        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Appearance
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Theme
                </label>
                <div className="flex gap-4">
                  <button
                    onClick={() => setTheme('light')}
                    className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                      theme === 'light'
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Sun className="w-6 h-6 text-yellow-500" />
                      <div className="text-left">
                        <p className="font-medium text-gray-900 dark:text-white">Light</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Bright and clean
                        </p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setTheme('dark')}
                    className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                      theme === 'dark'
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Moon className="w-6 h-6 text-blue-500" />
                      <div className="text-left">
                        <p className="font-medium text-gray-900 dark:text-white">Dark</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Easy on the eyes
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              API Configuration
            </h2>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="api-endpoint"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  API Endpoint
                </label>
                <input
                  id="api-endpoint"
                  type="text"
                  value={apiEndpoint}
                  onChange={(e) => setApiEndpoint(e.target.value)}
                  placeholder="https://api.example.com"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                />
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Custom API endpoint for data analysis
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Data Refresh
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Auto Refresh
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Automatically refresh dashboard data
                  </p>
                </div>
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    autoRefresh ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      autoRefresh ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {autoRefresh && (
                <div>
                  <label
                    htmlFor="refresh-interval"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Refresh Interval (seconds)
                  </label>
                  <input
                    id="refresh-interval"
                    type="number"
                    min="5"
                    max="300"
                    value={refreshInterval}
                    onChange={(e) => setRefreshInterval(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-6">
          <button
            onClick={handleSave}
            className="w-full sm:w-auto px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Settings
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          About
        </h2>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <p>
            <strong className="text-gray-900 dark:text-white">Version:</strong> 1.0.0
          </p>
          <p>
            <strong className="text-gray-900 dark:text-white">Built with:</strong> React,
            TypeScript, Vite, Tailwind CSS, Recharts, Supabase
          </p>
          <p>
            <strong className="text-gray-900 dark:text-white">Description:</strong> A
            production-ready data analysis and monitoring platform for visualizing and
            analyzing datasets.
          </p>
        </div>
      </div>
    </div>
  );
}
