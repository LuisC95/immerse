/* global React, window, Icons */
(function () {
  const { useState } = React;

  function StarMini({ filled }) {
    return React.createElement('svg', {
      width: 12, height: 12, viewBox: '0 0 24 24',
      fill: filled ? '#FFD700' : 'none',
      stroke: filled ? '#FFD700' : 'rgba(255,255,255,0.25)',
      strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
    },
      React.createElement('path', { d: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' })
    );
  }

  function RegionDetail({ region, onClose }) {
    return React.createElement('div', {
      className: 'anim-slideUp',
      style: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: 'linear-gradient(180deg, #1C1614 0%, #141010 100%)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '24px 24px 0 0',
        padding: '20px 24px 32px',
        zIndex: 20,
        boxShadow: '0 -8px 40px rgba(0,0,0,0.5)',
      }
    },
      React.createElement('div', {
        style: {
          width: 36, height: 4, background: 'rgba(255,255,255,0.15)',
          borderRadius: 2, margin: '0 auto 20px',
        }
      }),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 } },
        React.createElement('div', {
          style: {
            width: 52, height: 52, borderRadius: 18,
            background: region.unlocked ? 'rgba(255,111,97,0.15)' : 'rgba(255,255,255,0.06)',
            border: `2px solid ${region.unlocked ? '#FF6F61' : 'rgba(255,255,255,0.1)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
          }
        }, region.locked ? '🔒' : region.flag),
        React.createElement('div', null,
          React.createElement('h3', { style: { color: '#fff', fontSize: 20, fontWeight: 800, letterSpacing: -0.3 } },
            region.name + ' English'),
          React.createElement('div', { style: { color: 'rgba(255,255,255,0.45)', fontSize: 13 } }, region.country)
        ),
        !region.unlocked && React.createElement('div', {
          style: {
            marginLeft: 'auto',
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 100, padding: '4px 12px',
            color: 'rgba(255,255,255,0.45)', fontSize: 11, fontWeight: 700,
          }
        }, 'BLOQUEADO')
      ),

      region.unlocked && React.createElement('div', null,
        /* Stars */
        React.createElement('div', { style: { display: 'flex', gap: 6, marginBottom: 16 } },
          [0, 1, 2].map(i =>
            React.createElement(StarMini, { key: i, filled: i < region.stars })
          )
        ),
        /* Stats */
        React.createElement('div', { style: { display: 'flex', gap: 10, marginBottom: 18 } },
          React.createElement('div', {
            style: {
              flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: 12,
              padding: '10px', textAlign: 'center',
            }
          },
            React.createElement('div', { style: { color: '#FF6F61', fontSize: 18, fontWeight: 800 } }, region.xp),
            React.createElement('div', { style: { color: 'rgba(255,255,255,0.4)', fontSize: 11 } }, 'XP Total')
          ),
          React.createElement('div', {
            style: {
              flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: 12,
              padding: '10px', textAlign: 'center',
            }
          },
            React.createElement('div', { style: { color: '#FFB08A', fontSize: 18, fontWeight: 800 } }, region.lessons),
            React.createElement('div', { style: { color: 'rgba(255,255,255,0.4)', fontSize: 11 } }, 'Lecciones')
          ),
          React.createElement('div', {
            style: {
              flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: 12,
              padding: '10px', textAlign: 'center',
            }
          },
            React.createElement('div', { style: { color: '#FBBF24', fontSize: 18, fontWeight: 800 } },
              '⭐'.repeat(region.stars) || '—'),
            React.createElement('div', { style: { color: 'rgba(255,255,255,0.4)', fontSize: 11 } }, 'Estrellas')
          )
        ),
        React.createElement('button', {
          className: 'btn-primary',
          style: { width: '100%', padding: '14px', fontSize: 15 }
        }, region.stars === 3 ? 'Repasar ↩' : 'Continuar →')
      ),

      !region.unlocked && React.createElement('div', null,
        React.createElement('p', {
          style: { color: 'rgba(255,255,255,0.45)', fontSize: 14, lineHeight: 1.6, marginBottom: 16 }
        }, 'Completa más retos en los dialectos desbloqueados para acceder a ' + region.name + ' English.'),
        React.createElement('button', {
          className: 'btn-secondary',
          style: { width: '100%', padding: '14px', fontSize: 15 }
        }, 'Ver requisitos')
      ),

      React.createElement('button', {
        onClick: onClose,
        style: {
          position: 'absolute', top: 16, right: 16,
          width: 32, height: 32, background: 'rgba(255,255,255,0.08)',
          borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }
      }, React.createElement(Icons.X, { size: 16, color: 'rgba(255,255,255,0.6)' }))
    );
  }

  function ConnectionLine({ from, to }) {
    const x1 = from.x + 26, y1 = from.y + 26;
    const x2 = to.x + 26,   y2 = to.y + 26;
    return React.createElement('line', {
      x1: x1 + '%', y1: y1 + '%',
      x2: x2 + '%', y2: y2 + '%',
      stroke: 'rgba(255,111,97,0.15)',
      strokeWidth: 1, strokeDasharray: '4 4',
    });
  }

  function WorldMapScreen({ user }) {
    const regions = window.WORLD_REGIONS || [];
    const [selected, setSelected] = useState(null);

    const totalXP = regions.reduce((sum, r) => sum + r.xp, 0);
    const unlockedCount = regions.filter(r => r.unlocked).length;

    /* connections between adjacent unlocked regions */
    const connections = [
      [0, 1], [0, 3], [1, 4], [2, 7]
    ];

    return React.createElement('div', {
      style: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }
    },
      /* Header */
      React.createElement('div', {
        style: { padding: '56px 24px 0' }
      },
        React.createElement('h1', {
          style: { color: '#fff', fontSize: 26, fontWeight: 900, letterSpacing: -0.8 }
        }, '🗺️ Tu viaje inglés'),
        React.createElement('p', {
          style: { color: 'rgba(255,255,255,0.45)', fontSize: 14, marginTop: 4 }
        }, unlockedCount + ' de ' + regions.length + ' dialectos desbloqueados')
      ),

      /* XP bar */
      React.createElement('div', { style: { padding: '16px 24px 0' } },
        React.createElement('div', {
          style: {
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 14, padding: '12px 16px',
            display: 'flex', alignItems: 'center', gap: 14,
          }
        },
          React.createElement('div', {
            style: {
              width: 40, height: 40, borderRadius: 14,
              background: 'rgba(255,111,97,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20,
            }
          }, '⚡'),
          React.createElement('div', { style: { flex: 1 } },
            React.createElement('div', {
              style: { display: 'flex', justifyContent: 'space-between', marginBottom: 6 }
            },
              React.createElement('span', { style: { color: '#fff', fontSize: 14, fontWeight: 700 } }, 'XP Total'),
              React.createElement('span', { style: { color: '#FF6F61', fontSize: 14, fontWeight: 800 } }, (user ? user.xp + totalXP : totalXP) + ' XP')
            ),
            React.createElement('div', {
              style: { height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3 }
            },
              React.createElement('div', {
                style: {
                  height: '100%', borderRadius: 3,
                  width: Math.min(((user ? user.xp + totalXP : totalXP) / 1000) * 100, 100) + '%',
                  background: 'linear-gradient(90deg, #FF6F61, #FFB08A)',
                  transition: 'width 0.5s ease',
                }
              })
            )
          )
        )
      ),

      /* Map area */
      React.createElement('div', {
        style: {
          flex: 1, position: 'relative',
          margin: '16px 16px 0', marginBottom: selected ? 260 : 0,
          transition: 'margin-bottom 0.3s ease',
        }
      },
        /* SVG connections */
        React.createElement('svg', {
          style: { position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }
        },
          connections.map(([a, b], i) =>
            regions[a] && regions[b]
              ? React.createElement(ConnectionLine, { key: i, from: regions[a], to: regions[b] })
              : null
          )
        ),

        /* Region nodes */
        regions.map(region =>
          React.createElement('div', {
            key: region.id,
            className: 'map-node',
            style: {
              left: region.x + '%',
              top: region.y + '%',
            },
            onClick: () => setSelected(selected && selected.id === region.id ? null : region),
          },
            React.createElement('div', {
              className: 'map-node-circle ' + (region.unlocked ? (region.stars === 3 ? 'unlocked' : 'in-progress') : 'locked'),
              style: {
                transform: selected && selected.id === region.id ? 'scale(1.15)' : 'scale(1)',
                transition: 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)',
              }
            },
              region.unlocked
                ? React.createElement('span', null, region.flag)
                : React.createElement(Icons.Lock, { size: 20, color: 'rgba(255,255,255,0.3)' })
            ),
            /* Stars below node */
            region.unlocked && region.stars > 0 && React.createElement('div', {
              style: { display: 'flex', gap: 2 }
            },
              [0, 1, 2].map(i =>
                React.createElement(StarMini, { key: i, filled: i < region.stars })
              )
            ),
            /* Country label */
            React.createElement('span', {
              style: {
                color: region.unlocked ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)',
                fontSize: 10, fontWeight: 700, letterSpacing: 0.3,
                whiteSpace: 'nowrap',
              }
            }, region.country)
          )
        )
      ),

      /* Detail sheet */
      selected && React.createElement(RegionDetail, {
        region: selected,
        onClose: () => setSelected(null),
      })
    );
  }

  window.WorldMapScreen = WorldMapScreen;
})();
