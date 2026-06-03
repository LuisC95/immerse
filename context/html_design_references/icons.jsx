/* global React */
(function () {
  const S = ({ size = 24, color = 'currentColor', strokeWidth = 1.6, children, viewBox = '0 0 24 24', fill = 'none' }) =>
    React.createElement('svg', { width: size, height: size, viewBox, fill, stroke: color, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' }, children);

  const p = (d, props = {}) => React.createElement('path', { d, ...props });
  const c = (cx, cy, r, props = {}) => React.createElement('circle', { cx, cy, r, ...props });
  const l = (x1, y1, x2, y2, props = {}) => React.createElement('line', { x1, y1, x2, y2, ...props });
  const poly = (points, props = {}) => React.createElement('polyline', { points, ...props });
  const rect = (x, y, width, height, rx, props = {}) => React.createElement('rect', { x, y, width, height, rx, ...props });

  window.Icons = {
    Play: (props) => React.createElement(S, props,
      p('M5 3l14 9-14 9V3z', { fill: props.color || 'currentColor', stroke: 'none' })
    ),
    Home: (props) => React.createElement(S, props,
      p('M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z'),
      p('M9 21V12h6v9', { strokeWidth: 1.6 })
    ),
    Map: (props) => React.createElement(S, props,
      p('M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z'),
      c(12, 9, 2.5)
    ),
    Chat: (props) => React.createElement(S, props,
      p('M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z')
    ),
    User: (props) => React.createElement(S, props,
      p('M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2'),
      c(12, 7, 4)
    ),
    Heart: (props) => React.createElement(S, { ...props, fill: props.filled ? (props.color || '#FF6F61') : 'none' },
      p('M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z',
        { stroke: props.color || '#FF6F61' })
    ),
    Bookmark: (props) => React.createElement(S, props,
      p('M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z',
        { fill: props.filled ? (props.color || '#FF6F61') : 'none', stroke: props.filled ? (props.color || '#FF6F61') : (props.color || 'currentColor') })
    ),
    Star: (props) => React.createElement(S, { ...props, fill: props.filled ? '#FFD700' : 'none', stroke: props.filled ? '#FFD700' : (props.color || 'currentColor') },
      p('M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z')
    ),
    Check: (props) => React.createElement(S, props,
      poly('20 6 9 17 4 12')
    ),
    X: (props) => React.createElement(S, props,
      l(18, 6, 6, 18), l(6, 6, 18, 18)
    ),
    ArrowLeft: (props) => React.createElement(S, props,
      l(19, 12, 5, 12), poly('12 19 5 12 12 5')
    ),
    ArrowRight: (props) => React.createElement(S, props,
      l(5, 12, 19, 12), poly('12 5 19 12 12 19')
    ),
    ChevronRight: (props) => React.createElement(S, props,
      poly('9 18 15 12 9 6')
    ),
    ChevronDown: (props) => React.createElement(S, props,
      poly('6 9 12 15 18 9')
    ),
    Fire: (props) => React.createElement(S, { ...props, strokeWidth: 1.4 },
      p('M12 2c0 0-6 4-6 9a6 6 0 0012 0c0-5-6-9-6-9z'),
      p('M12 2s2 4 2 7a2 2 0 01-4 0c0-3 2-7 2-7z', { fill: props.color || '#FF6F61', stroke: 'none' })
    ),
    Trophy: (props) => React.createElement(S, props,
      p('M6 9H3l1 6h2m12-6h3l-1 6h-2M6 9V4h12v5M6 9a6 6 0 0012 0'),
      l(12, 15, 12, 19),
      l(8, 19, 16, 19)
    ),
    Lock: (props) => React.createElement(S, props,
      rect(3, 11, 18, 11, 2),
      p('M7 11V7a5 5 0 0110 0v4')
    ),
    Zap: (props) => React.createElement(S, { ...props, fill: props.filled ? (props.color || '#FFD700') : 'none' },
      p('M13 2L3 14h9l-1 8 10-12h-9l1-8z', { stroke: props.color || 'currentColor' })
    ),
    Globe: (props) => React.createElement(S, props,
      c(12, 12, 10),
      l(2, 12, 22, 12),
      p('M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z')
    ),
    Mic: (props) => React.createElement(S, props,
      rect(9, 2, 6, 11, 3),
      p('M5 9v3a7 7 0 0014 0V9'),
      l(12, 19, 12, 23),
      l(8, 23, 16, 23)
    ),
    Send: (props) => React.createElement(S, props,
      p('M22 2L11 13'),
      p('M22 2l-7 20-4-9-9-4 20-7z')
    ),
    Target: (props) => React.createElement(S, props,
      c(12, 12, 10), c(12, 12, 6), c(12, 12, 2)
    ),
    Sparkle: (props) => React.createElement(S, { ...props, fill: 'none' },
      p('M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z',
        { fill: props.color || '#FFD700', stroke: props.color || '#FFD700', strokeWidth: 0.5 })
    ),
    Volume: (props) => React.createElement(S, props,
      p('M11 5L6 9H2v6h4l5 4V5z'),
      p('M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07')
    ),
    Progress: (props) => React.createElement(S, props,
      p('M22 12h-4l-3 9L9 3l-3 9H2')
    ),
  };
})();
