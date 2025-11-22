'use client';

import { Notification } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface NotificationsPanelProps {
  notifications: Notification[];
}

const severityColors: Record<string, string> = {
  info: 'bg-sky-100 text-sky-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-rose-100 text-rose-700',
  success: 'bg-emerald-100 text-emerald-700',
};

export function NotificationsPanel({ notifications }: NotificationsPanelProps) {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{t('latestNotifications')}</h3>
          <p className="text-sm text-slate-500">{t('notifications')}</p>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {notifications.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
            {t('emptyNotifications')}
          </div>
        )}
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
          >
            <div className="flex items-center justify-between gap-4">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  severityColors[notification.severity] ?? 'bg-slate-200 text-slate-600'
                }`}
              >
                {t(`severity${notification.severity[0].toUpperCase()}${notification.severity.slice(1)}`)}
              </span>
              <span className="text-xs text-slate-400">{notification.created_at.slice(0, 16)}</span>
            </div>
            <h4 className="mt-2 text-sm font-semibold text-slate-800">{notification.title}</h4>
            <p className="mt-1 text-xs text-slate-500">{notification.body ?? '—'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
