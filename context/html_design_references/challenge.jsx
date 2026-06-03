/* global React, window, Icons */
(function () {
  const { useState, useEffect, useRef } = React;

  const TIMER_SECS = 15;

  function OptionLetter({ index }) {
    const letters = ['A', 'B', 'C', 'D'];
    return React.createElement('div', {
      style: {
        width: 26, height: 26, borderRadius: 8,
        background: 'rgba(255,255,255,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.6)',
        flexShrink: 0,
      }
    }, letters[index]);
  }

  function ChallengeScreen({ short, onComplete, onBack }) {
    const [selected, setSelected] = useState(null);
    const [revealed, setRevealed] = useState(false);
    const [timeLeft, setTimeLeft] = useState(TIMER_SECS);
    const [timedOut, setTimedOut] = useState(false);
    const timerRef = useRef(null);

    const challenge = short.challenge;

    useEffect(() => {
      if (revealed) return;
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            setTimedOut(true);
            setRevealed(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(timerRef.current);
    }, [revealed]);

    const handleSelect = (idx) => {
      if (revealed) return;
      clearInterval(timerRef.current);
      setSelected(idx);
      setRevealed(true);
    };

    const isCorrect = selected === challenge.correct;
    const xpEarned = timedOut ? 0 : isCorrect ? challenge.xp : Math.floor(challenge.xp * 0.2);

    const getOptionClass = (idx) => {
      if (!revealed) return 'option-btn';
      if (idx === challenge.correct) return 'option-btn correct';
      if (idx === selected && !isCorrect) return 'option-btn wrong';
      return 'option-btn dimmed';
    };

    const timerPct = (timeLeft / TIMER_SECS) * 100;
    const timerColor = timerPct > 60 ? '#34D399' : timerPct > 30 ? '#FBBF24' : '#F87171';

    return React.createElement('div', {
      className: 'anim-fadeIn',
      style: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }
    },
      /* Header */
      React.createElement('div', {
        style: { padding: '56px 20px 0', display: 'flex', alignItems: 'center', gap: 12 }
      },
        React.createElement('button', {
          onClick: onBack,
          style: {
            width: 38, height: 38, borderRadius: '50%',
            background: 'rgba(255,255,255,0.07)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }
        }, React.createElement(Icons.ArrowLeft, { size: 18, color: '#fff' })),
        React.createElement('div', null,
          React.createElement('div', {
            style: { color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: 600, letterSpacing: 0.5 }
          }, 'MICRO-RETO · ' + short.title.toUpperCase()),
          React.createElement('div', {
            style: { color: '#fff', fontSize: 16, fontWeight: 700, marginTop: 1 }
          }, '¿Cuánto aprendiste?')
        )
      ),

      /* Timer bar */
      React.createElement('div', {
        style: { margin: '16px 20px 0', height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }
      },
        React.createElement('div', {
          style: {
            height: '100%', width: timerPct + '%',
            background: timerColor,
            borderRadius: 2,
            transition: 'width 1s linear, background 0.3s ease',
          }
        })
      ),

      /* Timer display */
      React.createElement('div', {
        style: { textAlign: 'right', padding: '6px 22px 0' }
      },
        React.createElement('span', {
          style: {
            color: timerColor, fontSize: 13, fontWeight: 700,
            transition: 'color 0.3s',
            opacity: revealed ? 0.4 : 1,
          }
        }, revealed ? '—' : timeLeft + 's')
      ),

      /* Context from short */
      React.createElement('div', {
        style: {
          margin: '16px 20px 0',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 14, padding: '12px 14px',
          display: 'flex', alignItems: 'flex-start', gap: 10,
        }
      },
        React.createElement('span', { style: { fontSize: 18, flexShrink: 0 } }, short.flag),
        React.createElement('div', null,
          React.createElement('div', {
            style: { color: 'rgba(255,255,255,0.45)', fontSize: 11, marginBottom: 4, fontWeight: 600, letterSpacing: 0.4 }
          }, short.speaker.toUpperCase() + ' · ' + short.accent.toUpperCase()),
          React.createElement('div', {
            style: { color: 'rgba(255,255,255,0.75)', fontSize: 14, lineHeight: 1.5, fontStyle: 'italic' }
          }, short.quote)
        )
      ),

      /* Question */
      React.createElement('div', {
        style: { padding: '20px 20px 12px' }
      },
        React.createElement('div', {
          style: { color: 'rgba(255,255,255,0.45)', fontSize: 12, fontWeight: 600, letterSpacing: 0.5, marginBottom: 8 }
        }, 'PREGUNTA'),
        React.createElement('h2', {
          style: { color: '#fff', fontSize: 19, fontWeight: 700, lineHeight: 1.4, letterSpacing: -0.3 }
        }, challenge.question)
      ),

      /* Options */
      React.createElement('div', {
        style: { padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 9, flex: 1 }
      },
        challenge.options.map((opt, i) =>
          React.createElement('button', {
            key: i,
            className: getOptionClass(i),
            onClick: () => handleSelect(i),
            disabled: revealed,
          },
            React.createElement(OptionLetter, { index: i }),
            React.createElement('span', { style: { flex: 1, lineHeight: 1.4 } }, opt),
            revealed && i === challenge.correct && React.createElement('div', {
              style: {
                width: 22, height: 22, background: '#34D399', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }
            }, React.createElement(Icons.Check, { size: 13, color: '#fff' })),
            revealed && i === selected && !isCorrect && React.createElement('div', {
              style: {
                width: 22, height: 22, background: '#F87171', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }
            }, React.createElement(Icons.X, { size: 13, color: '#fff' }))
          )
        )
      ),

      /* Explanation (revealed) */
      revealed && React.createElement('div', {
        className: 'anim-slideUp',
        style: {
          margin: '12px 20px 20px',
          background: isCorrect ? 'rgba(52,211,153,0.1)' : timedOut ? 'rgba(251,191,36,0.1)' : 'rgba(248,113,113,0.1)',
          border: `1px solid ${isCorrect ? 'rgba(52,211,153,0.3)' : timedOut ? 'rgba(251,191,36,0.3)' : 'rgba(248,113,113,0.3)'}`,
          borderRadius: 14, padding: '12px 14px',
        }
      },
        React.createElement('div', {
          style: {
            color: isCorrect ? '#34D399' : timedOut ? '#FBBF24' : '#F87171',
            fontSize: 14, fontWeight: 700, marginBottom: 4,
          }
        }, timedOut ? '⏱ ¡Se acabó el tiempo!' : isCorrect ? '✓ ¡Correcto!' : '✗ Casi…'),
        React.createElement('div', {
          style: { color: 'rgba(255,255,255,0.65)', fontSize: 13, lineHeight: 1.5 }
        }, challenge.explanation),
        React.createElement('button', {
          className: 'btn-primary',
          onClick: () => onComplete({ correct: isCorrect && !timedOut, xpEarned, short }),
          style: { width: '100%', padding: '13px', marginTop: 12, fontSize: 15 }
        }, 'Ver resultados  +' + xpEarned + ' XP')
      )
    );
  }

  window.ChallengeScreen = ChallengeScreen;
})();
