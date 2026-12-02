import { Toast as BaseToast } from '@base-ui/react/toast';
import { CheckCircle, Info, Warning, WarningOctagon, X } from '@phosphor-icons/react';
import { useMemo, type ReactNode } from 'react';

import type { NoStyleProps, StatusTone } from '../../lib/types';

export type ToastTone = StatusTone;

export interface ToastOptions {
  /** What happened, in a few words: "Run started". */
  title: ReactNode;
  /** One sentence of detail, such as the object's name. */
  description?: ReactNode;
  /**
   * Meaning. `critical` is for a failure people should know about; an error that needs action
   * belongs in an inline `Alert` instead.
   * @default 'neutral'
   */
  tone?: ToastTone;
  /** One action, usually Undo. The toast closes after it runs. */
  action?: { label: string; onClick: () => void };
  /**
   * Milliseconds before it closes on its own; 0 keeps it until dismissed. Toasts with an action
   * stay 8 seconds by default so people can reach it.
   * @default 5000
   */
  duration?: number;
  /** Reuses an id to update a toast in place instead of stacking a new one. */
  id?: string;
}

export interface ToastPromiseMessages<Value> {
  /** Shown while the promise runs. */
  loading: ToastOptions;
  /** Shown when it resolves. */
  success: ToastOptions | ((value: Value) => ToastOptions);
  /** Shown when it rejects. */
  error: ToastOptions | ((error: unknown) => ToastOptions);
}

export interface ToastApi {
  /** Shows a toast and returns its id. */
  show: (options: ToastOptions) => string;
  /** Closes one toast, or all of them without an id. */
  close: (id?: string) => void;
  /** Shows a loading toast that turns into success or error when the promise settles. */
  promise: <Value>(
    promise: Promise<Value>,
    messages: ToastPromiseMessages<Value>,
  ) => Promise<Value>;
}

function toBase(options: ToastOptions, close?: (id: string) => void) {
  const tone = options.tone ?? 'neutral';
  const id = options.id ?? `ns-toast-${Math.random().toString(36).slice(2)}`;
  return {
    id,
    title: options.title,
    description: options.description,
    type: tone,
    timeout: options.duration ?? (options.action ? 8000 : 5000),
    priority: tone === 'critical' ? ('high' as const) : ('low' as const),
    actionProps: options.action
      ? {
          children: options.action.label,
          onClick: () => {
            options.action?.onClick();
            close?.(id);
          },
        }
      : undefined,
  };
}

/** Shows toasts from anywhere inside `DesignSystemProvider`. */
export function useToast(): ToastApi {
  const manager = BaseToast.useToastManager();
  return useMemo<ToastApi>(
    () => ({
      show: (options) => manager.add(toBase(options, manager.close)),
      close: (id) => manager.close(id),
      promise: (promise, messages) =>
        manager.promise(promise, {
          loading: { ...toBase(messages.loading, manager.close), timeout: 0 },
          success: (value) => {
            const { id: _id, ...options } = toBase(
              typeof messages.success === 'function' ? messages.success(value) : messages.success,
              manager.close,
            );
            return options;
          },
          error: (error) => {
            const { id: _id, ...options } = toBase(
              typeof messages.error === 'function' ? messages.error(error) : messages.error,
              manager.close,
            );
            return options;
          },
        }),
    }),
    [manager],
  );
}

const ICONS: Record<ToastTone, ReactNode> = {
  neutral: null,
  info: <Info weight="fill" />,
  success: <CheckCircle weight="fill" />,
  warning: <Warning weight="fill" />,
  critical: <WarningOctagon weight="fill" />,
};

function ToastList() {
  const { toasts } = BaseToast.useToastManager();
  return toasts.map((toast) => {
    const tone = (toast.type as ToastTone | undefined) ?? 'neutral';
    return (
      <BaseToast.Root key={toast.id} toast={toast} className="ns-toast" data-tone={tone}>
        <BaseToast.Content className="ns-toast-content">
          {ICONS[tone] ? (
            <span className="ns-toast-icon" aria-hidden="true">
              {ICONS[tone]}
            </span>
          ) : null}
          <div className="ns-toast-text">
            <BaseToast.Title className="ns-toast-title" />
            <BaseToast.Description className="ns-toast-description" />
          </div>
          {toast.actionProps ? (
            <BaseToast.Action className="ns-toast-action ns-focus-ring" />
          ) : null}
          <BaseToast.Close className="ns-toast-close ns-focus-ring" aria-label="Dismiss">
            <X aria-hidden="true" />
          </BaseToast.Close>
        </BaseToast.Content>
      </BaseToast.Root>
    );
  });
}

export interface ToasterProps extends NoStyleProps {
  /** Portal container, from the provider. */
  container?: HTMLElement;
}

/**
 * The toast region. `DesignSystemProvider` renders it; products do not.
 * @internal
 */
export function Toaster({ container }: ToasterProps) {
  return (
    <BaseToast.Portal container={container}>
      <BaseToast.Viewport className="ns-toast-viewport">
        <ToastList />
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}

export interface ToastProviderProps {
  /** The app. */
  children: ReactNode;
  /**
   * Most toasts shown at once; older ones collapse behind.
   * @default 3
   */
  limit?: number;
}

/**
 * Holds the toast queue. `DesignSystemProvider` renders it; products do not.
 * @internal
 */
export function ToastProvider({ children, limit = 3 }: ToastProviderProps) {
  return <BaseToast.Provider limit={limit}>{children}</BaseToast.Provider>;
}
