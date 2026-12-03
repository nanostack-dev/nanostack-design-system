import { Toast as BaseToast } from '@base-ui/react/toast';
import { CheckCircle, Info, Warning, WarningOctagon, X } from '@phosphor-icons/react';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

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

function newId() {
  return `ns-toast-${Math.random().toString(36).slice(2)}`;
}

/** Maps our options to Base UI's. `closeId` is the toast the action closes: the one on screen. */
function toBase(options: ToastOptions, close: (id: string) => void, closeId?: string) {
  const tone = options.tone ?? 'neutral';
  const id = options.id ?? closeId ?? newId();
  const target = closeId ?? id;
  return {
    id,
    title: options.title,
    description: options.description,
    type: tone,
    data: { tone },
    timeout: options.duration ?? (options.action ? 8000 : 5000),
    // Every toast is announced politely. Base UI's high priority hides the visible toast from
    // assistive technology while its buttons stay focusable (axe: aria-hidden-focus), and an
    // error that needs attention belongs in an inline Alert anyway.
    priority: 'low' as const,
    actionProps: options.action
      ? {
          children: options.action.label,
          onClick: () => {
            options.action?.onClick();
            close(target);
          },
        }
      : undefined,
  };
}

/**
 * Builds the stable API. Base UI's provider subscribes to the manager in an effect, which runs
 * after the effects of its children, so a toast shown from a child's mount effect would be lost.
 * Calls made before `flush` are queued and replayed in order.
 */
function createApi(manager: ReturnType<typeof BaseToast.createToastManager>) {
  let ready = false;
  const queue: Array<() => void> = [];
  const run = (task: () => void) => (ready ? task() : void queue.push(task));
  const close = (id?: string) => run(() => manager.close(id));
  const api: ToastApi = {
    show: (options) => {
      const toast = toBase(options, close);
      run(() => manager.add(toast));
      return toast.id;
    },
    close,
    promise: (promise, messages) => {
      // One id for the whole life of the toast, so the success and error toasts' action closes it.
      const id = messages.loading.id ?? newId();
      const settled = (options: ToastOptions) => {
        const { id: _id, ...rest } = toBase(options, close, id);
        return rest;
      };
      const start = () =>
        manager.promise(promise, {
          loading: { ...toBase({ ...messages.loading, id }, close, id), timeout: 0 },
          success: (value) =>
            settled(
              typeof messages.success === 'function' ? messages.success(value) : messages.success,
            ),
          error: (error) =>
            settled(typeof messages.error === 'function' ? messages.error(error) : messages.error),
        });
      if (ready) return start();
      queue.push(() => void start().catch(() => {}));
      return promise;
    },
  };
  const flush = () => {
    ready = true;
    queue.splice(0).forEach((task) => task());
  };
  return { api, flush };
}

const ToastApiContext = createContext<ToastApi | null>(null);

/**
 * Shows toasts from anywhere inside `DesignSystemProvider`. The returned object is stable: it is
 * safe in effect dependency lists and never re-renders its caller when toasts change.
 */
export function useToast(): ToastApi {
  const api = useContext(ToastApiContext);
  if (!api) throw new Error('useToast must be used inside DesignSystemProvider.');
  return api;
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
    const tone = (toast.data as { tone?: ToastTone } | undefined)?.tone ?? 'neutral';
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
  const [manager] = useState(() => BaseToast.createToastManager());
  const [{ api, flush }] = useState(() => createApi(manager));
  // Runs after Base UI's provider has subscribed to the manager (children's effects run first).
  useEffect(flush, [flush]);
  return (
    <ToastApiContext.Provider value={api}>
      <BaseToast.Provider limit={limit} toastManager={manager}>
        {children}
      </BaseToast.Provider>
    </ToastApiContext.Provider>
  );
}
