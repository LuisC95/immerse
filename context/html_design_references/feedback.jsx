/* global React, window, Icons */
(function () {
  const { useState, useEffect } = React;

  function StarRow({ count }) {
    return React.createElement('div', {
      style: { display: 'flex', gap: 8, justifyContent: 'center' }
    },
      [0, 1, 2].map(i =>
        React.createElement('div', {
          key: i,
          style: {
            animation: i < count ? `starSpin 0.5s ${i * 0.15}s cubic-bezier(0.34,1.56,0.64,1) both` : 'none',
          }
        },
          React.createElement(Icons.Star, { size: 38, filled: i < count, color: i < count ? '#FFD700' : 'rgba(255,255,255,0.15)' })
        )
      )
    );
  }

  function XPBubble({ xp, visible }) {
    return React.createElement('div', {
      style: {
        display: 'inline-flex', alignItems: 'center', gap: 6,
        background: 'rgba(255,111,97,0.15)',
        border: '1px solid rgba(255,111,97,0.35)',
        borderRadius: 100, padding: '8px 18px',
        animation: visible ? 'xpPop 0.6s 0.4s cubic-bezier(0.34,1.56,0.64,1) both' : 'none',
        opacity: visible ? 1 : 0,
      }
    },
      React.createElement(Icons.Zap, { size: 16, color: '#FFD700', filled: true }),
      React.createElement('span', {
        style: { color: '#FFD700', fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }
      }, '+' + xp + ' XP')
    );
  }

  function StatChip({ icon, label, value, color }) {
    return React.createElement('div', {
      style: {
        flex: 1, background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 14, padding: '12px 10px', textAlign: 'center',
      }
    },
      React.createElement('div', { style: { fontSize: 20, marginBottom: 4 } }, icon),
      React.createElement('div', { style: { color: color || '#fff', fontSize: 16, fontWeight: 700 } }, value),
      React.createElement('div', { style: { color: 'rgba(255,255,255,0.4)', fontSize: 11, marginTop: 2 } }, label)
    );
  }

  function FeedbackScreen({ result, onContinue, streak }) {
    const { correct, xpEarned, short } = result;
    const [show, setShow] = useState(false);

    useEffect(() => {
      const t = setTimeout(() => setShow(true), 100);
      return () => clearTimeout(t);
    }, []);

    const stars = correct ? 3 : 1;
    const streakCount = streak || 1;

    const headingText = correct ? '¡Genial! 🔥' : 'Sigue practicando 💪';
    const subText = correct
      ? 'Dominaste el vocabulario de este short. ¡Así se hace!'
      : 'No pasa nada — aprender también es equivocarse. ¡Vuelves más fuerte!';

    const headingColor = correct ? '#34D399' : '#FFB08A';

    return React.createElement('div', {
      className: 'anim-fadeIn',
      style: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden', overflowY: 'auto',
      }
    },
      /* Background glow */
      React.createElement('div', {
        style: {
          position: 'absolute', width: 280, height: 280,
          borderRadius: '50%', top: -60, left: '50%',
          transform: 'translateX(-50%)',
          background: correct
            ? 'radial-gradient(circle, rgba(52,211,153,0.18) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(255,176,138,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }
      }),

      /* Content */
      React.createElement('div', {
        style: {
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', padding: '80px 24px 24px',
        }
      },
        /* Icon */
        React.createElement('div', {
          className: 'anim-bounceIn',
          style: {
            width: 90, height: 90, borderRadius: 28,
            background: correct ? 'rgba(52,211,153,0.15)' : 'rgba(255,176,138,0.15)',
            border: `2px solid ${correct ? 'rgba(52,211,153,0.4)' : 'rgba(255,176,138,0.4)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 44, marginBottom: 20,
          }
        }, correct ? '🎯' : '📚'),

        /* Heading */
        React.createElement('h1', {
          style: {
            color: headingColor, fontSize: 30, fontWeight: 900,
            letterSpacing: -1, marginBottom: 8,
            animation: show ? 'slideDown 0.4s 0.1s ease both' : 'none',
          }
        }, headingText),

        /* Stars */
        React.createElement('div', { style: { marginBottom: 16 } },
          React.createElement(StarRow, { count: stars })
        ),

        /* XP */
        React.createElement(XPBubble, { xp: xpEarned, visible: show }),

        /* Sub text */
        React.createElement('p', {
          style: {
            color: 'rgba(255,255,255,0.55)', fontSize: 15, textAlign: 'center',
            lineHeight: 1.6, maxWidth: 280, marginTop: 16,
            animation: show ? 'slideUp 0.4s 0.3s ease both' : 'none',
          }
        }, subText),

        /* Streak */
        React.createElement('div', {
          style: {
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,176,0,0.1)', border: '1px solid rgba(255,176,0,0.25)',
            borderRadius: 100, padding: '8px 18px', marginTop: 20,
            animation: show ? 'scaleIn 0.4s 0.5s cubic-bezier(0.34,1.56,0.64,1) both' : 'none',
          }
        },
          React.createElement('span', { style: { fontSize: 20 } }, '🔥'),
          React.createElement('span', {
            style: { color: '#FFD700', fontSize: 15, fontWeight: 700 }
          }, streakCount + ' día' + (streakCount !== 1 ? 's' : '') + ' de racha')
        ),

        /* Stats row */
        React.createElement('div', {
          style: {
            display: 'flex', gap: 10, width: '100%', marginTop: 24,
            animation: show ? 'slideUp 0.4s 0.5s ease both' : 'none',
          }
        },
          React.createElement(StatChip, { icon: '🌍', label: 'Acento', value: short.accent, color: '#FF6F61' }),
          React.createElement(StatChip, { icon: '📖', label: 'Nivel', value: short.level, color: '#FBBF24' }),
          React.createElement(StatChip, { icon: '🎯', label: 'Tema', value: short.topic, color: '#60A5FA' })
        ),

        /* Vocabulary recap */
        React.createElement('div', {
          style: {
            width: '100%', marginTop: 16,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 16, padding: '14px 16px',
            animation: show ? 'slideUp 0.4s 0.6s ease both' : 'none',
          }
        },
          React.createElement('div', {
            style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }
          },
            React.createElement('span', { style: { fontSize: 16 } }, '💡'),
            React.createElement('span', { style: { color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: 600, letterSpacing: 0.5 } }, 'VOCABULARIO APRENDIDO')
          ),
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' } },
            React.createElement('div', null,
              React.createElement('span', {
                style: { color: '#FF6F61', fontSize: 17, fontWeight: 700, fontStyle: 'italic' }
              }, '"' + short.vocabulary + '"'),
              React.createElement('div', { style: { color: 'rgba(255,255,255,0.55)', fontSize: 13, marginTop: 3 } }, short.vocabDef)
            ),
            React.createElement('div', {
              style: {
                background: 'rgba(255,111,97,0.15)',
                border: '1px solid rgba(255,111,97,0.3)',
                borderRadius: 8, padding: '3px 10px',
                color: '#FF6F61', fontSize: 11, fontWeight: 700,
              }
            }, '+1 guardada')
          )
        ),

        /* Continue button */
        React.createElement('button', {
          className: 'btn-primary',
          onClick: onContinue,
          style: { width: '100%', padding: '16px', marginTop: 20, fontSize: 16 }
        }, correct ? 'Seguir aprendiendo →' : 'Intentar otro short →'),

        React.createElement('div', { style: { height: 40 } })
      )
    );
  }

  window.FeedbackScreen = FeedbackScreen;
})();
