"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type ToastType = "success" | "error";

export type ToastItem = {
  id: string;
  type: ToastType;
  message: string;
};

const createToastId = (): string =>
  `${Date.now()}_${Math.random().toString(16).slice(2)}`;

export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timeoutsRef = useRef<Record<string, number>>({});

  useEffect(() => {
    const timeouts = timeoutsRef.current;
    return () => {
      for (const timeoutId of Object.values(timeouts)) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  const addToast = useCallback((type: ToastType, message: string) => {
    const id = createToastId();
    setToasts((prev) => [...prev, { id, type, message }]);

    const timeoutId = window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      delete timeoutsRef.current[id];
    }, 3500);

    timeoutsRef.current[id] = timeoutId;
  }, []);

  const api = useMemo(() => ({ toasts, addToast }), [toasts, addToast]);
  return api;
}

export function ToastViewport({ toasts }: { toasts: ToastItem[] }) {
  return (
    <div className="fixed right-4 top-4 z-[100] flex w-[90%] max-w-sm flex-col gap-3 sm:right-6 sm:top-6">
      {toasts.map((toast) => {
        const isSuccess = toast.type === "success";
        return (
          <div
            key={toast.id}
            className={[
              "rounded-xl border p-3 shadow-sm backdrop-blur",
              isSuccess
                ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                : "border-red-200 bg-red-50 text-red-950",
            ].join(" ")}
            role="status"
            aria-live="polite"
          >
            <div className="text-sm font-semibold">
              {isSuccess ? "Success" : "Error"}
            </div>
            <div className="mt-1 text-sm leading-snug">{toast.message}</div>
          </div>
        );
      })}
    </div>
  );
}

