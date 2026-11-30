import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

import Icon from "src/options/components/ui/Icon";

type Tone = "success" | "danger" | "info";

interface ToastItem {
  id: number;
  message: string;
  tone: Tone;
}

interface ToastContextValue {
  showToast: (message: string, tone?: Tone) => void;
}

const ToastContext = createContext<ToastContextValue>({ showToast: () => undefined });

let toastCounter = 0;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timers = useRef<number[]>([]);

  const remove = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, tone: Tone = "success") => {
      const id = (toastCounter += 1);
      setToasts((current) => [...current, { id, message, tone }]);
      const timer = window.setTimeout(() => remove(id), 4000);
      timers.current.push(timer);
    },
    [remove]
  );

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="ff-toasts" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div className={`ff-toast ff-toast--${toast.tone}`} key={toast.id}>
            <Icon name={toast.tone === "danger" ? "alert" : "check"} size={16} />
            <span>{toast.message}</span>
            <button type="button" className="ff-toast__close" onClick={() => remove(toast.id)} aria-label="×">
              <Icon name="x" size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  return useContext(ToastContext);
}
