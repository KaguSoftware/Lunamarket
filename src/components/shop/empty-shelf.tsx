import { cn } from '@/components/ui'

/**
 * The 404 / error illustration: the hero's navy shelf, now with one jar knocked over and a gap
 * where a product should be. Pure SVG with token colours, no hooks, so it also works in global-error.
 * `tone="error"` swaps the gap for a small red alert dot.
 */
export function EmptyShelf({ className, tone = 'missing' }: { className?: string; tone?: 'missing' | 'error' }) {
  return (
    <svg viewBox="0 0 320 200" aria-hidden className={cn('h-auto w-full', className)}>
      {/* Standing honey jar */}
      <rect x="44" y="70" width="56" height="16" rx="5" fill="var(--color-brand)" />
      <rect x="36" y="84" width="72" height="84" rx="16" fill="#fff0c7" />
      <rect x="40" y="104" width="64" height="60" rx="13" fill="#e9a92f" />
      <rect x="52" y="116" width="40" height="28" rx="5" fill="var(--color-surface)" />
      {/* Can */}
      <rect x="128" y="104" width="54" height="64" rx="8" fill="var(--color-line-strong)" opacity=".35" />
      <rect x="128" y="118" width="54" height="34" fill="var(--color-action)" opacity=".85" />
      <ellipse cx="155" cy="104" rx="27" ry="6" fill="var(--color-line-strong)" opacity=".55" />
      {/* The gap: a dashed outline where a product used to stand */}
      {tone === 'missing' ? (
        <g>
          <rect x="192" y="96" width="44" height="72" rx="10" fill="none" stroke="var(--color-line-strong)" strokeWidth="2.5" strokeDasharray="6 6" />
          <text x="214" y="140" textAnchor="middle" fontSize="26" fontWeight="800" fill="var(--color-line-strong)" fontFamily="var(--font-display)">?</text>
        </g>
      ) : (
        <g>
          <circle cx="214" cy="132" r="22" fill="var(--color-danger-soft)" />
          <rect x="211.5" y="119" width="5" height="17" rx="2.5" fill="var(--color-danger)" />
          <circle cx="214" cy="143" r="3" fill="var(--color-danger)" />
        </g>
      )}
      {/* Fallen detergent bottle */}
      <rect x="256" y="136" width="58" height="32" rx="11" fill="var(--color-brand-soft)" stroke="var(--color-brand)" strokeWidth="2.5" />
      <rect x="244" y="145" width="14" height="14" rx="3" fill="var(--color-brand)" />
      {/* The shelf plank */}
      <rect x="8" y="168" width="304" height="12" rx="6" fill="var(--color-brand)" />
      <ellipse cx="160" cy="192" rx="130" ry="5" fill="var(--color-ink)" opacity=".08" />
    </svg>
  )
}
