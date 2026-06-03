/* global React, window */
(function () {
  const { useState, useEffect } = React;

  function StatusBar({ light = true }) {
    const [time, setTime] = useState('');

    useEffect(() => {
      const update = () => {
        const now = new Date();
        setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
      };
      update();
      const id = setInterval(update, 10000);
      return () => clearInterval(id);
    }, []);

    const color = light ? '#fff' : '#000';
    return React.createElement('div', {
      style: {
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 50, display: 'flex', alignItems: 'flex-end',
        justifyContent: 'space-between', padding: '0 30px 6px',
        zIndex: 100, pointerEvents: 'none',
      }
    },
      React.createElement('span', { style: { color, fontSize: 15, fontWeight: 700, letterSpacing: -0.3 } }, time),
      /* Dynamic Island spacer */
      React.createElement('div', { style: { width: 120 } }),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 6 } },
        /* Signal bars */
        React.createElement('svg', { width: 17, height: 12, viewBox: '0 0 17 12', fill: color },
          React.createElement('rect', { x: 0, y: 6, width: 3, height: 6, rx: 1 }),
          React.createElement('rect', { x: 4.5, y: 3.5, width: 3, height: 8.5, rx: 1 }),
          React.createElement('rect', { x: 9, y: 1, width: 3, height: 11, rx: 1 }),
          React.createElement('rect', { x: 13.5, y: 0, width: 3, height: 12, rx: 1, opacity: 0.3 })
        ),
        /* WiFi */
        React.createElement('svg', { width: 16, height: 12, viewBox: '0 0 16 12', fill: 'none', stroke: color, strokeWidth: 1.5, strokeLinecap: 'round' },
          React.createElement('path', { d: 'M1 4.5A9.5 9.5 0 0115 4.5', opacity: 0.35 }),
          React.createElement('path', { d: 'M3.5 7A6 6 0 0112.5 7' }),
          React.createElement('path', { d: 'M6 9.5A2.5 2.5 0 0110 9.5' }),
          React.createElement('circle', { cx: 8, cy: 11.5, r: 1, fill: color, stroke: 'none' })
        ),
        /* Battery */
        React.createElement('svg', { width: 26, height: 13, viewBox: '0 0 26 13', fill: 'none' },
          React.createElement('rect', { x: 0.5, y: 0.5, width: 22, height: 12, rx: 3.5, stroke: color, strokeOpacity: 0.38 }),
          React.createElement('rect', { x: 2, y: 2, width: 17, height: 9, rx: 2, fill: color }),
          React.createElement('path', { d: 'M23.5 4.5v4a2 2 0 000-4z', fill: color, fillOpacity: 0.4 })
        )
      )
    );
  }

  function DynamicIsland() {
    return React.createElement('div', {
      style: {
        position: 'absolute', top: 10, left: '50%',
        transform: 'translateX(-50%)',
        width: 120, height: 34, background: '#000',
        borderRadius: 20, zIndex: 101,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }
    },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
        React.createElement('div', { style: { width: 10, height: 10, borderRadius: '50%', background: '#1a1a1a', border: '1px solid #333' } }),
        React.createElement('div', { style: { width: 6, height: 6, borderRadius: '50%', background: '#1a1a1a', border: '0.5px solid #333' } })
      )
    );
  }

  function HomeIndicator() {
    return React.createElement('div', {
      style: {
        position: 'absolute', bottom: 8, left: '50%',
        transform: 'translateX(-50%)',
        width: 134, height: 5, background: 'rgba(255,255,255,0.3)',
        borderRadius: 3, zIndex: 100,
      }
    });
  }

  function IOSDevice({ dark = true, width = 402, height = 874, children }) {
    const bg = dark ? '#101010' : '#E8E8E8';
    const bezel = dark ? '#1a1a1a' : '#D0D0D0';
    const screenBg = dark ? '#0a0809' : '#ffffff';

    return React.createElement('div', {
      style: {
        width, height, background: bg,
        borderRadius: 54, position: 'relative',
        overflow: 'hidden', userSelect: 'none',
        boxShadow: dark
          ? '0 0 0 1px #333, 0 30px 80px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255,255,255,0.06)'
          : '0 0 0 1px #bbb, 0 30px 80px rgba(0,0,0,0.25)',
      }
    },
      /* Side button */
      React.createElement('div', {
        style: {
          position: 'absolute', right: -3, top: 160,
          width: 4, height: 76, background: bezel,
          borderRadius: '0 3px 3px 0',
        }
      }),
      /* Volume buttons */
      React.createElement('div', {
        style: {
          position: 'absolute', left: -3, top: 120,
          width: 4, height: 38, background: bezel,
          borderRadius: '3px 0 0 3px',
        }
      }),
      React.createElement('div', {
        style: {
          position: 'absolute', left: -3, top: 168,
          width: 4, height: 38, background: bezel,
          borderRadius: '3px 0 0 3px',
        }
      }),

      /* Screen */
      React.createElement('div', {
        style: {
          position: 'absolute', inset: 0,
          background: screenBg,
          borderRadius: 54,
          overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
        }
      },
        React.createElement(DynamicIsland),
        React.createElement(StatusBar, { light: dark }),
        React.createElement('div', {
          id: 'app-screen',
          style: { position: 'absolute', inset: 0, overflow: 'hidden' }
        }, children),
        React.createElement(HomeIndicator)
      )
    );
  }

  window.IOSDevice = IOSDevice;
  window.StatusBar = StatusBar;
})();
