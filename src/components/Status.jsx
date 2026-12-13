export const Loader = ({ text = 'Loading…' }) => <p className="notice" role="status">⏳ {text}</p>;

export const ErrorBox = ({ message, onRetry }) => (
  <div className="notice error" role="alert">
    <p>⚠️ {message}</p>
    {onRetry && <button onClick={onRetry}>Retry</button>}
  </div>
);

export const Empty = ({ text }) => <p className="notice">{text}</p>;
