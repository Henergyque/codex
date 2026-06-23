import React from 'react';

let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const s = document.createElement('style');
  s.textContent =
    '@keyframes codex-thread-quiver{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-1px) scaleY(1.04)}}' +
    '@keyframes codex-thread-glow{0%,100%{opacity:.85}50%{opacity:1}}';
  document.head.appendChild(s);
}

/**
 * RedThread — the fine red thread of fate that runs through the codex. Renders a
 * thin gradient line that can quiver softly. Drop it into a relatively/absolutely
 * positioned container and place with `style`.
 */
export function RedThread({
  orientation = 'horizontal',
  thickness = 2,
  shimmer = true,
  style,
  ...rest
}) {
  inject();
  const horizontal = orientation === 'horizontal';
  const grad = `linear-gradient(${horizontal ? '90deg' : '180deg'},
    transparent 0%,
    var(--accent-thread) 12%,
    var(--accent-thread-lit) 50%,
    var(--accent-thread) 88%,
    transparent 100%)`;

  return (
    <span
      aria-hidden="true"
      style={{
        display: 'block',
        width: horizontal ? '100%' : `${thickness}px`,
        height: horizontal ? `${thickness}px` : '100%',
        background: grad,
        borderRadius: thickness,
        boxShadow: '0 0 4px rgba(168,35,27,0.55)',
        transformOrigin: 'center',
        animation: shimmer
          ? 'codex-thread-quiver var(--dur-thread) var(--ease-soft) infinite, codex-thread-glow var(--dur-thread) ease-in-out infinite'
          : 'none',
        ...style,
      }}
      {...rest}
    />
  );
}
