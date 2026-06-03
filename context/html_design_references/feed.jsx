/* global React, window, Icons, SHORTS */
(function () {
  const { useState, useEffect, useRef, useCallback } = React;

  function WaveForm({ active }) {
    const heights = [0.3, 0.6, 1, 0.7, 0.45, 0.85, 0.55, 0.35, 0.9, 0.65, 0.4, 0.75];
    return React.createElement('div', {
      style: { display: 'flex', alignItems: 'flex-end', gap: 2.5, height: 28 }
    },
      heights.map((h, i) =>
        React.createElement('div', {
          key: i,
          className: active ? 'wave-bar' : '',
          style: {
            width: 3, borderRadius: 2,
            background: active ? '#FF6F61' : 'rgba(255,255,255,0.25)',
            height: active ? 28 * h : 28 * 0.28,
            transformOrigin: 'bottom',
            '--d': (0.6 + h * 0.4) + 's',
            '--delay': (i * 0.07) + 's',
            transition: 'height 0.3s ease',
          }
        })
      )
    );
  }

  function LikeFloat({ x, y, onDone }) {
    useEffect(() => {
      const t = setTimeout(onDone, 900);
      return () => clearTimeout(t);
    }, []);
    return React.createElement('div', {
      style: {
        position: 'absolute', left: x - 20, top: y - 20,
        pointerEvents: 'none', zIndex: 20,
        animation: 'floatUp 0.9s ease forwards',
        fontSize: 32,
      }
    }, '❤️');
  }

  function ShortCard({ short, onChallenge, liked, saved, onLike, onSave, active }) {
    const [floats, setFloats] = useState([]);
    const [playing, setPlaying] = useState(active);
    const cardRef = useRef(null);

    useEffect(() => { setPlaying(active); }, [active]);

    const handleDoubleTap = useCallback((e) => {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = Date.now();
      setFloats(prev => [...prev, { id, x, y }]);
      if (!liked) onLike();
    }, [liked, onLike]);

    return React.createElement('div', {
      ref: cardRef,
      onDoubleClick: handleDoubleTap,
      style: {
        position: 'absolute', inset: 0,
        background: `linear-gradient(160deg, ${short.gradient[0]} 0%, ${short.gradient[1]} 100%)`,
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }
    },
      /* Decorative blobs */
      React.createElement('div', {
        style: {
          position: 'absolute', width: 220, height: 220,
          borderRadius: '50%', top: -60, right: -80,
          background: `radial-gradient(circle, ${short.topicColor}18 0%, transparent 70%)`,
          pointerEvents: 'none',
        }
      }),
      React.createElement('div', {
        style: {
          position: 'absolute', width: 180, height: 180,
          borderRadius: '50%', bottom: 120, left: -60,
          background: 'radial-gradient(circle, rgba(255,111,97,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }
      }),

      /* Top info row */
      React.createElement('div', {
        style: {
          position: 'absolute', top: 60, left: 0, right: 0,
          padding: '0 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }
      },
        React.createElement('div', {
          style: {
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'rgba(0,0,0,0.35)',
            borderRadius: 100, padding: '6px 14px 6px 8px',
            backdropFilter: 'blur(12px)',
          }
        },
          React.createElement('div', {
            style: {
              width: 32, height: 32, borderRadius: '50%',
              background: 'linear-gradient(135deg, #FF6F61, #FFB08A)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, flexShrink: 0,
            }
          }, short.flag),
          React.createElement('div', null,
            React.createElement('div', { style: { color: '#fff', fontSize: 13, fontWeight: 700, lineHeight: 1 } }, short.speaker),
            React.createElement('div', { style: { color: 'rgba(255,255,255,0.55)', fontSize: 11 } }, short.accent + ' English')
          )
        ),
        React.createElement('div', {
          className: 'level-badge level-' + short.level,
        }, short.level)
      ),

      /* Main content — center */
      React.createElement('div', {
        style: {
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '0 28px',
        }
      },
        /* Topic pill */
        React.createElement('div', {
          style: {
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: `${short.topicColor}18`,
            border: `1px solid ${short.topicColor}40`,
            borderRadius: 100, padding: '4px 14px',
            marginBottom: 20,
          }
        },
          React.createElement('div', { style: { width: 6, height: 6, borderRadius: '50%', background: short.topicColor } }),
          React.createElement('span', { style: { color: short.topicColor, fontSize: 12, fontWeight: 700, letterSpacing: 0.5 } }, short.topic.toUpperCase())
        ),

        /* Quote */
        React.createElement('div', {
          style: {
            color: '#fff', fontSize: 20, fontWeight: 600,
            lineHeight: 1.55, textAlign: 'center',
            fontStyle: 'italic', marginBottom: 20,
          }
        }, short.quote),

        /* Waveform */
        React.createElement('div', {
          style: {
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'rgba(0,0,0,0.25)', borderRadius: 100,
            padding: '8px 16px', cursor: 'pointer',
          },
          onClick: () => setPlaying(p => !p),
        },
          React.createElement(WaveForm, { active: playing }),
          React.createElement('span', {
            style: { color: 'rgba(255,255,255,0.6)', fontSize: 11, fontWeight: 600, letterSpacing: 0.5 }
          }, playing ? 'PLAYING' : 'PAUSED')
        ),

        /* Vocab highlight */
        React.createElement('div', {
          style: {
            marginTop: 24,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 14, padding: '12px 16px',
            width: '100%', maxWidth: 280,
          }
        },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 } },
            React.createElement('span', { style: { fontSize: 13 } }, '📖'),
            React.createElement('span', {
              style: {
                color: '#FF6F61', fontSize: 15, fontWeight: 700,
                fontStyle: 'italic',
              }
            }, '"' + short.vocabulary + '"')
          ),
          React.createElement('div', { style: { color: 'rgba(255,255,255,0.65)', fontSize: 13 } }, short.vocabDef),
          React.createElement('div', {
            style: {
              color: 'rgba(255,255,255,0.4)', fontSize: 12,
              marginTop: 4, fontStyle: 'italic',
            }
          }, short.vocabExample)
        )
      ),

      /* Right sidebar actions */
      React.createElement('div', {
        style: {
          position: 'absolute', right: 14, bottom: 140,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
        }
      },
        /* Like */
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 } },
          React.createElement('button', {
            onClick: onLike,
            style: {
              width: 48, height: 48, background: liked ? 'rgba(255,111,97,0.2)' : 'rgba(0,0,0,0.35)',
              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(12px)', transition: 'all 0.2s ease',
              transform: liked ? 'scale(1.1)' : 'scale(1)',
            }
          },
            React.createElement(Icons.Heart, { size: 22, color: liked ? '#FF6F61' : '#fff', filled: liked })
          ),
          React.createElement('span', { style: { color: 'rgba(255,255,255,0.6)', fontSize: 11, fontWeight: 600 } }, liked ? '1' : '0')
        ),
        /* Save */
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 } },
          React.createElement('button', {
            onClick: onSave,
            style: {
              width: 48, height: 48, background: saved ? 'rgba(255,176,138,0.2)' : 'rgba(0,0,0,0.35)',
              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(12px)', transition: 'all 0.2s ease',
            }
          },
            React.createElement(Icons.Bookmark, { size: 22, color: saved ? '#FFB08A' : '#fff', filled: saved })
          ),
          React.createElement('span', { style: { color: 'rgba(255,255,255,0.6)', fontSize: 11, fontWeight: 600 } }, 'Guardar')
        )
      ),

      /* Bottom CTA */
      React.createElement('div', {
        style: {
          position: 'absolute', bottom: 50, left: 20, right: 20,
          display: 'flex', gap: 10,
        }
      },
        React.createElement('button', {
          className: 'btn-primary',
          onClick: onChallenge,
          style: {
            flex: 2, padding: '14px', fontSize: 15,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }
        },
          React.createElement(Icons.Target, { size: 18, color: '#fff' }),
          '¡Acepto el reto!'
        ),
        React.createElement('button', {
          className: 'btn-secondary',
          onClick: () => {},
          style: {
            flex: 1, padding: '14px', fontSize: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }
        }, 'Siguiente →')
      ),

      /* Like floats */
      floats.map(f =>
        React.createElement(LikeFloat, {
          key: f.id, x: f.x, y: f.y,
          onDone: () => setFloats(prev => prev.filter(ff => ff.id !== f.id))
        })
      )
    );
  }

  function FeedScreen({ onChallenge, likedShorts, savedShorts, onLike, onSave, user }) {
    const shorts = window.SHORTS || [];
    const [index, setIndex] = useState(0);
    const [transitioning, setTransitioning] = useState(false);

    const goNext = () => {
      if (transitioning) return;
      setTransitioning(true);
      setTimeout(() => {
        setIndex(i => (i + 1) % shorts.length);
        setTransitioning(false);
      }, 200);
    };

    const short = shorts[index];

    return React.createElement('div', {
      style: {
        position: 'absolute', inset: 0,
        background: '#0a0809',
        overflow: 'hidden',
      }
    },
      /* Card */
      React.createElement('div', {
        style: {
          position: 'absolute', inset: 0,
          opacity: transitioning ? 0 : 1,
          transform: transitioning ? 'scale(0.97)' : 'none',
          transition: 'all 0.2s ease',
        }
      },
        short && React.createElement(ShortCard, {
          short,
          active: true,
          liked: !!(likedShorts && likedShorts[short.id]),
          saved: !!(savedShorts && savedShorts[short.id]),
          onLike: () => onLike(short.id),
          onSave: () => onSave(short.id),
          onChallenge: () => onChallenge(short),
        })
      ),

      /* Progress bar (top) */
      React.createElement('div', {
        style: {
          position: 'absolute', top: 0, left: 0, right: 0,
          height: 2, background: 'rgba(255,255,255,0.1)',
          zIndex: 10,
        }
      },
        React.createElement('div', {
          style: {
            height: '100%',
            width: ((index + 1) / shorts.length * 100) + '%',
            background: 'linear-gradient(90deg, #FF6F61, #FFB08A)',
            transition: 'width 0.3s ease',
          }
        })
      ),

      /* Index dots */
      React.createElement('div', {
        style: {
          position: 'absolute', top: 56, left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', gap: 4, zIndex: 10,
        }
      },
        shorts.map((_, i) =>
          React.createElement('div', {
            key: i,
            style: {
              width: i === index ? 16 : 6, height: 4,
              borderRadius: 2,
              background: i === index ? '#FF6F61' : 'rgba(255,255,255,0.25)',
              transition: 'all 0.25s ease',
            }
          })
        )
      )
    );
  }

  window.FeedScreen = FeedScreen;
})();
