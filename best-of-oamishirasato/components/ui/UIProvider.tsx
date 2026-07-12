'use client';

import { createContext, useCallback, useContext, useState, ReactNode } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

interface ToastState {
  id: number;
  message: string;
  description?: string;
  tone: 'success' | 'info';
}

interface ModalState {
  title: string;
  message: string;
}

interface UIContextValue {
  showToast: (message: string, description?: string, tone?: 'success' | 'info') => void;
  showModal: (title: string, message: string) => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastState[]>([]);
  const [modal, setModal] = useState<ModalState | null>(null);

  const showToast = useCallback(
    (message: string, description?: string, tone: 'success' | 'info' = 'success') => {
      const id = Date.now();
      setToasts((prev) => [...prev, { id, message, description, tone }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  const showModal = useCallback((title: string, message: string) => {
    setModal({ title, message });
  }, []);

  return (
    <UIContext.Provider value={{ showToast, showModal }}>
      {children}

      {/* トースト表示エリア */}
      <div className="pointer-events-none fixed bottom-24 left-1/2 z-[100] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4 md:bottom-8">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto animate-toast-in rounded-2xl bg-brand-navy px-5 py-4 text-white shadow-xl"
          >
            <div className="flex items-start gap-3">
              {t.tone === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
              ) : (
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
              )}
              <div className="text-sm leading-relaxed">
                <p className="font-bold">{t.message}</p>
                {t.description && <p className="mt-0.5 text-white/70">{t.description}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* モーダル（ログイン未実装など） */}
      {modal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-brand-navy/40 px-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setModal(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-bold text-brand-navy">{modal.title}</h3>
              <button
                onClick={() => setModal(null)}
                aria-label="閉じる"
                className="rounded-full p-1 text-brand-navy/40 hover:bg-surface-soft hover:text-brand-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-brand-navy/70">{modal.message}</p>
            <button
              onClick={() => setModal(null)}
              className="mt-6 w-full rounded-pill bg-brand-blue py-3 text-sm font-bold text-white transition hover:bg-brand-blue-dark"
            >
              閉じる
            </button>
          </div>
        </div>
      )}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
}
