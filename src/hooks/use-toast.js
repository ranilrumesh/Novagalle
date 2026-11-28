import * as React from "react";

const TOAST_LIMIT = 1;

const toastState = {
  state: { toasts: [] },
  listeners: [],

  getState: () => toastState.state,

  setState: (update) => {
    if (typeof update === "function") {
      toastState.state = update(toastState.state);
    } else {
      toastState.state = { ...toastState.state, ...update };
    }
    toastState.listeners.forEach((listener) => listener(toastState.state));
  },

  subscribe: (listener) => {
    toastState.listeners.push(listener);
    return () => {
      toastState.listeners = toastState.listeners.filter((l) => l !== listener);
    };
  },
};

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

function toast({ ...props }) {
  const id = genId();

  const update = (nextProps) =>
    toastState.setState((state) => ({
      ...state,
      toasts: state.toasts.map((t) =>
        t.id === id ? { ...t, ...nextProps } : t,
      ),
    }));

  const dismiss = () =>
    toastState.setState((state) => ({
      ...state,
      toasts: state.toasts.filter((t) => t.id !== id),
    }));

  toastState.setState((state) => ({
    ...state,
    toasts: [{ ...props, id, dismiss }, ...state.toasts].slice(0, TOAST_LIMIT),
  }));

  return { id, dismiss, update };
}

function useToast() {
  const [state, setState] = React.useState(toastState.getState);

  React.useEffect(() => toastState.subscribe(setState), []);

  React.useEffect(() => {
    const timeouts = [];

    state.toasts.forEach((t) => {
      if (t.duration === Infinity) return;

      const timeout = setTimeout(() => t.dismiss(), t.duration || 5000);
      timeouts.push(timeout);
    });

    return () => {
      timeouts.forEach((timeout) => clearTimeout(timeout));
    };
  }, [state.toasts]);

  return {
    toast,
    toasts: state.toasts,
  };
}

export { useToast, toast };
