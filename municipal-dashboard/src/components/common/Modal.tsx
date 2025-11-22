'use client';

import { useEffect } from 'react';
import { clsx } from 'clsx';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  widthClassName?: string;
}

export function Modal({ open, onClose, title, children, actions, widthClassName }: ModalProps) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={clsx(
          'w-full max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl border border-slate-200',
          widthClassName ?? 'max-w-2xl',
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        </div>
        <div className="px-6 py-4">{children}</div>
        {actions && <div className="border-t border-slate-100 px-6 py-4 flex gap-3">{actions}</div>}
      </div>
    </div>
  );
}
