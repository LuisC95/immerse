/* global React, window */
(function () {
  /* Minimal developer tweaks panel — can be extended later */
  function TweaksPanel({ onScreenChange, currentScreen }) {
    const [open, setOpen] = React.useState(false);
    const screens = ['feed', 'worldmap', 'chat', 'profile'];

    if (!open) {
      return React.createElement('div', {
        onClick: () => setOpen(true),
        style: {
          position: 'fixed', bottom: 100, right: 8,
          width: 28, height: 28, background: 'rgba(255,111,97,0.85)',
          borderRadius: '50%', display: 'flex', alignItems: 'center',
          justifyContent: 'center', cursor: 'pointer', zIndex: 9999,
          fontSize: 14, boxShadow: '0 2px 10px rgba(0,0,0,0.4)',
        }
      }, '⚙');
    }

    return React.createElement('div', {
      style: {
        position: 'fixed', bottom: 80, right: 6,
        background: 'rgba(20,14,12,0.95)', border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 12, padding: 10, zIndex: 9999,
        backdropFilter: 'blur(12px)', minWidth: 140,
      }
    },
      React.createElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }
      },
        React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: 600 } }, 'DEV PANEL'),
        React.createElement('button', {
          onClick: () => setOpen(false),
          style: { color: 'rgba(255,255,255,0.4)', fontSize: 16, lineHeight: 1 }
        }, '×')
      ),
      screens.map(s =>
        React.createElement('button', {
          key: s,
          onClick: () => { onScreenChange(s); setOpen(false); },
          style: {
            display: 'block', width: '100%', textAlign: 'left',
            padding: '5px 8px', borderRadius: 7, marginBottom: 2,
            background: currentScreen === s ? 'rgba(255,111,97,0.2)' : 'transparent',
            color: currentScreen === s ? '#FF6F61' : 'rgba(255,255,255,0.6)',
            fontSize: 12, fontWeight: 600, cursor: 'pointer',
          }
        }, '→ ' + s)
      )
    );
  }

  window.TweaksPanel = TweaksPanel;
})();
