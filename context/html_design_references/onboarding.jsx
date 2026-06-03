/* global React, window, ONBOARDING, LEVELS, GOALS */
(function () {
  const { useState, useEffect, useRef } = React;

  function Slide({ data, visible }) {
    return React.createElement('div', {
      style: {
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '0 32px',
        background: data.bg,
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateX(30px)',
        transition: 'all 0.42s cubic-bezier(0.34,1.2,0.64,1)',
        pointerEvents: visible ? 'auto' : 'none',
      }
    },
      React.createElement('div', {
        style: {
          width: 110, height: 110, background: 'rgba(255,255,255,0.06)',
          borderRadius: 32, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 52, marginBottom: 36,
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
        }
      }, data.emoji),
      React.createElement('h1', {
        style: {
          color: '#fff', fontSize: 28, fontWeight: 800,
          letterSpacing: -0.8, marginBottom: 14, textAlign: 'center', lineHeight: 1.2,
        }
      }, data.title),
      React.createElement('p', {
        style: {
          color: 'rgba(255,255,255,0.58)', fontSize: 16,
          lineHeight: 1.6, textAlign: 'center', maxWidth: 300,
        }
      }, data.subtitle)
    );
  }

  function LevelStep({ onNext }) {
    const [selected, setSelected] = useState(null);
    const levels = window.LEVELS || [];

    return React.createElement('div', {
      className: 'anim-slideUp',
      style: { display: 'flex', flexDirection: 'column', height: '100%', padding: '80px 24px 32px' }
    },
      React.createElement('h2', {
        style: { color: '#fff', fontSize: 24, fontWeight: 800, marginBottom: 6, letterSpacing: -0.5 }
      }, '¿Cuál es tu nivel?'),
      React.createElement('p', {
        style: { color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 28 }
      }, 'Sé honesto — así personalizamos mejor tu experiencia.'),
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10, flex: 1 } },
        levels.map(lv =>
          React.createElement('button', {
            key: lv.id, onClick: () => setSelected(lv.id),
            style: {
              padding: '14px 18px', borderRadius: 16,
              background: selected === lv.id ? 'rgba(255,111,97,0.18)' : 'rgba(255,255,255,0.05)',
              border: `1.5px solid ${selected === lv.id ? '#FF6F61' : 'rgba(255,255,255,0.1)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              transition: 'all 0.18s ease', cursor: 'pointer',
            }
          },
            React.createElement('div', { style: { textAlign: 'left' } },
              React.createElement('div', { style: { color: '#fff', fontSize: 15, fontWeight: 600 } }, lv.label),
              React.createElement('div', { style: { color: 'rgba(255,255,255,0.45)', fontSize: 12, marginTop: 1 } }, lv.desc)
            ),
            selected === lv.id && React.createElement('div', {
              style: {
                width: 22, height: 22, background: '#FF6F61',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }
            }, React.createElement('svg', { width: 12, height: 12, viewBox: '0 0 24 24', fill: 'none', stroke: '#fff', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' },
              React.createElement('polyline', { points: '20 6 9 17 4 12' })
            ))
          )
        )
      ),
      React.createElement('button', {
        className: 'btn-primary',
        onClick: () => selected && onNext(selected),
        style: {
          padding: '16px', width: '100%', marginTop: 20,
          opacity: selected ? 1 : 0.45, transition: 'opacity 0.2s',
        }
      }, 'Continuar →')
    );
  }

  function GoalStep({ onNext }) {
    const [selected, setSelected] = useState(null);
    const goals = window.GOALS || [];

    return React.createElement('div', {
      className: 'anim-slideUp',
      style: { display: 'flex', flexDirection: 'column', height: '100%', padding: '80px 24px 32px' }
    },
      React.createElement('h2', {
        style: { color: '#fff', fontSize: 24, fontWeight: 800, marginBottom: 6, letterSpacing: -0.5 }
      }, '¿Cuál es tu meta?'),
      React.createElement('p', {
        style: { color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 28 }
      }, 'Personalizamos el contenido según lo que quieres lograr.'),
      React.createElement('div', {
        style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, flex: 1, alignContent: 'start' }
      },
        goals.map(goal =>
          React.createElement('button', {
            key: goal.id, onClick: () => setSelected(goal.id),
            style: {
              padding: '20px 14px', borderRadius: 18,
              background: selected === goal.id ? 'rgba(255,111,97,0.18)' : 'rgba(255,255,255,0.05)',
              border: `1.5px solid ${selected === goal.id ? '#FF6F61' : 'rgba(255,255,255,0.1)'}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              transition: 'all 0.18s ease', cursor: 'pointer',
            }
          },
            React.createElement('span', { style: { fontSize: 30 } }, goal.emoji),
            React.createElement('span', { style: { color: '#fff', fontSize: 14, fontWeight: 700 } }, goal.label),
            React.createElement('span', { style: { color: 'rgba(255,255,255,0.45)', fontSize: 11, textAlign: 'center', lineHeight: 1.3 } }, goal.desc)
          )
        )
      ),
      React.createElement('button', {
        className: 'btn-primary',
        onClick: () => selected && onNext(selected),
        style: {
          padding: '16px', width: '100%', marginTop: 20,
          opacity: selected ? 1 : 0.45, transition: 'opacity 0.2s',
        }
      }, '¡Empezar! 🚀')
    );
  }

  function OnboardingScreen({ onComplete }) {
    const [step, setStep] = useState(0);
    const [level, setLevel] = useState(null);
    const slides = window.ONBOARDING || [];
    const totalSlides = slides.length;

    // Steps: 0..3 slides, 4 = level, 5 = goal
    const isSlide = step < totalSlides;
    const isLevel = step === totalSlides;
    const isGoal = step === totalSlides + 1;

    const handleSlideNext = () => setStep(s => s + 1);

    const handleLevelNext = (lv) => {
      setLevel(lv);
      setStep(totalSlides + 1);
    };

    const handleGoalNext = (goal) => {
      onComplete({ level, goal });
    };

    const totalSteps = totalSlides + 2;

    return React.createElement('div', {
      style: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }
    },
      /* Slides area */
      isSlide && React.createElement('div', { style: { position: 'relative', flex: 1 } },
        slides.map((slide, i) =>
          React.createElement(Slide, { key: i, data: slide, visible: step === i })
        )
      ),

      /* Level step */
      isLevel && React.createElement(LevelStep, { onNext: handleLevelNext }),

      /* Goal step */
      isGoal && React.createElement(GoalStep, { onNext: handleGoalNext }),

      /* Bottom bar (only on slides) */
      isSlide && React.createElement('div', {
        style: {
          padding: '20px 28px 40px', display: 'flex',
          alignItems: 'center', justifyContent: 'space-between',
        }
      },
        /* Dots */
        React.createElement('div', { style: { display: 'flex', gap: 6, alignItems: 'center' } },
          Array.from({ length: totalSteps }).map((_, i) =>
            React.createElement('div', {
              key: i,
              className: 'dot' + (i === step ? ' active' : ''),
            })
          )
        ),

        /* Next / Skip */
        React.createElement('div', { style: { display: 'flex', gap: 12 } },
          step < totalSlides - 1 && React.createElement('button', {
            onClick: () => setStep(totalSlides - 1),
            style: { color: 'rgba(255,255,255,0.38)', fontSize: 14, fontWeight: 500 }
          }, 'Saltar'),
          React.createElement('button', {
            className: 'btn-primary',
            onClick: handleSlideNext,
            style: { padding: '12px 24px', fontSize: 15 }
          }, step === totalSlides - 1 ? 'Comenzar' : 'Siguiente')
        )
      )
    );
  }

  window.OnboardingScreen = OnboardingScreen;
})();
