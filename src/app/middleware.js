// Custom middleware: action logging / simple analytics.
export const actionLogger = () => (next) => (action) => {
  const result = next(action);
  if (typeof window !== 'undefined') {
    window.__actionLog = window.__actionLog || [];
    window.__actionLog.push({ type: action.type, at: new Date().toISOString() });
    if (window.__actionLog.length > 200) window.__actionLog.shift();
  }
  if (import.meta.env?.DEV) console.debug('[action]', action.type);
  return result;
};
