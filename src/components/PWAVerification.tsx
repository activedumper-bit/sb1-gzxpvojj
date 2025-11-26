import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { checkPWASupport, isPWAInstalled } from '../utils/pwa';

interface PWAStatus {
  serviceWorker: boolean;
  manifest: boolean;
  beforeInstallPrompt: boolean;
  notification: boolean;
  pushManager: boolean;
  isInstalled: boolean;
  manifestData?: any;
  serviceWorkerState?: string;
}

export function PWAVerification() {
  const [status, setStatus] = useState<PWAStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      const support = checkPWASupport();
      const installed = isPWAInstalled();

      let manifestData = null;
      let serviceWorkerState = 'Not registered';

      try {
        const response = await fetch('/manifest.json');
        manifestData = await response.json();
      } catch (error) {
        console.error('Failed to fetch manifest:', error);
      }

      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.getRegistration();
        if (registration) {
          if (registration.active) {
            serviceWorkerState = 'Active';
          } else if (registration.installing) {
            serviceWorkerState = 'Installing';
          } else if (registration.waiting) {
            serviceWorkerState = 'Waiting';
          }
        }
      }

      setStatus({
        ...support,
        isInstalled: installed,
        manifestData,
        serviceWorkerState
      });

      setLoading(false);
    };

    checkStatus();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <p className="text-gray-600">Loading PWA status...</p>
      </div>
    );
  }

  if (!status) {
    return null;
  }

  const StatusIcon = ({ value }: { value: boolean }) => {
    return value ? (
      <CheckCircle2 className="w-5 h-5 text-green-600" />
    ) : (
      <XCircle className="w-5 h-5 text-red-600" />
    );
  };

  const getInstallStatus = () => {
    if (status.isInstalled) {
      return {
        icon: <CheckCircle2 className="w-6 h-6 text-green-600" />,
        title: 'PWA Installed',
        description: 'This app is running as an installed PWA',
        color: 'bg-green-50 border-green-200'
      };
    } else if (status.beforeInstallPrompt) {
      return {
        icon: <AlertCircle className="w-6 h-6 text-blue-600" />,
        title: 'Ready to Install',
        description: 'This PWA can be installed on your device',
        color: 'bg-blue-50 border-blue-200'
      };
    } else {
      return {
        icon: <AlertCircle className="w-6 h-6 text-yellow-600" />,
        title: 'Browser Access',
        description: 'Running in browser mode',
        color: 'bg-yellow-50 border-yellow-200'
      };
    }
  };

  const installStatus = getInstallStatus();

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">PWA Implementation Status</h2>

      <div className={`p-4 rounded-lg border ${installStatus.color} mb-6`}>
        <div className="flex items-start gap-3">
          {installStatus.icon}
          <div>
            <h3 className="font-semibold text-gray-900">{installStatus.title}</h3>
            <p className="text-sm text-gray-600 mt-1">{installStatus.description}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Browser Support</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Service Worker</span>
              <StatusIcon value={status.serviceWorker} />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Web Manifest</span>
              <StatusIcon value={status.manifest} />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Install Prompt</span>
              <StatusIcon value={status.beforeInstallPrompt} />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Notifications</span>
              <StatusIcon value={status.notification} />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Push Manager</span>
              <StatusIcon value={status.pushManager} />
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Service Worker Status</h3>
          <div className="p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">State: </span>
            <span className={`text-sm font-semibold ${
              status.serviceWorkerState === 'Active' ? 'text-green-600' : 'text-gray-600'
            }`}>
              {status.serviceWorkerState}
            </span>
          </div>
        </div>

        {status.manifestData && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Manifest Configuration</h3>
            <div className="space-y-2">
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Name: </span>
                <span className="text-sm text-gray-900">{status.manifestData.name}</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Short Name: </span>
                <span className="text-sm text-gray-900">{status.manifestData.short_name}</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Display Mode: </span>
                <span className="text-sm text-gray-900">{status.manifestData.display}</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Theme Color: </span>
                <div className="inline-flex items-center gap-2">
                  <span className="text-sm text-gray-900">{status.manifestData.theme_color}</span>
                  <div
                    className="w-6 h-6 rounded border border-gray-300"
                    style={{ backgroundColor: status.manifestData.theme_color }}
                  />
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Icons: </span>
                <span className="text-sm text-gray-900">
                  {status.manifestData.icons?.length || 0} configured
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">Installation Instructions:</h3>
          <ol className="space-y-1 text-sm text-blue-800 list-decimal list-inside">
            <li>Open the browser menu (three dots)</li>
            <li>Look for "Install app" or "Add to Home Screen"</li>
            <li>Click to install and follow the prompts</li>
            <li>Access the app from your home screen or app drawer</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
