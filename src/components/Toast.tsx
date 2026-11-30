import React from 'react';
import { CheckCircle2, Heart, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type?: 'success' | 'heart' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-once max-w-sm w-full bg-neutral-900 text-white rounded-2xl p-4 shadow-2xl border border-neutral-700/60 flex items-start gap-3">
      <div className="mt-0.5 shrink-0">
        {toast.type === 'heart' ? (
          <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
          </div>
        ) : toast.type === 'info' ? (
          <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <Info className="w-4 h-4 text-blue-400" />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
        )}
      </div>

      <div className="flex-1 space-y-0.5">
        <h4 className="text-xs font-bold text-white">{toast.title}</h4>
        <p className="text-[11px] text-neutral-300 leading-relaxed">{toast.message}</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="text-neutral-400 hover:text-white p-1"
        aria-label="닫기"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
