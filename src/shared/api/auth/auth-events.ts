type UnauthorizedListener = () => void;

const listeners = new Set<UnauthorizedListener>();

export function emitUnauthorized() {
  for (const listener of listeners) {
    listener();
  }
}

export function onUnauthorized(listener: UnauthorizedListener) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}
