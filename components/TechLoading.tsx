import { LOADING_GADGETS } from '@/lib/animationSettings';

interface TechLoadingProps {
  message?: string;
  compact?: boolean;
}

export default function TechLoading({
  message = 'Loading your store...',
  compact = false,
}: TechLoadingProps) {
  return (
    <div
      className={`tech-loader-screen${compact ? ' tech-loader-screen--compact' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="tech-loader-panel">
        <div className="tech-loader-animation" aria-hidden="true">
          <div className="tech-loader-gadgets">
            {LOADING_GADGETS.map((gadget) => (
              <span
                key={gadget.id}
                className="tech-loader-gadget"
                data-gadget={gadget.id}
                title={gadget.label}
              >
                {gadget.icon}
              </span>
            ))}
          </div>
          <div className="tech-loader-progress">
            <span />
          </div>
        </div>
        <div className="tech-loader-static" aria-hidden="true">Loading…</div>
        <p className="tech-loader-message">{message}</p>
      </div>
    </div>
  );
}
