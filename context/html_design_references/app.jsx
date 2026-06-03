/* global React, window, Icons */
/* global OnboardingScreen, FeedScreen, ChallengeScreen, FeedbackScreen, WorldMapScreen, ChatScreen, TweaksPanel */
(function () {
  const { useState, useCallback } = React;

  const TABS = [
    { id: 'feed',     label: 'Feed',   icon: 'Play'  },
    { id: 'worldmap', label: 'Mundo',  icon: 'Globe' },
    { id: 'chat',     label: 'Chat',   icon: 'Chat'  },
    { id: 'profile',  label: 'Perfil', icon: 'User'  },
  ];

  function BottomNav({ activeTab, onTab }) {
    return React.createElement('div', {
      style: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: 72,
        background: 'rgba(14,10,10,0.92)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        zIndex: 50,
        paddingBottom: 8,
      }
    },
      TABS.map(tab =>
        React.createElement('button', {
          key: tab.id,
          className: 'tab-item' + (activeTab === tab.id ? ' active' : ''),
          onClick: () => onTab(tab.id),
        },
          React.createElement(Icons[tab.icon], { size: 22, color: 'currentColor' }),
          React.createElement('span', null, tab.label)
        )
      )
    );
  }

  function ProfileScreen({ user, onReset }) {
    const BADGES = [
      { emoji: '🔥', label: 'Primera racha', earned: true },
      { emoji: '🎯', label: 'Primer reto', earned: true },
      { emoji: '🌍', label: '3 dialectos', earned: false },
      { emoji: '💬', label: '10 chats', earned: false },
      { emoji: '⚡', label: '500 XP', earned: user && user.xp >= 500 },
      { emoji: '🏆', label: 'Perfecto', earned: false },
    ];

    const levelLabel = (user && user.level) ? window.LEVELS.find(l => l.id === user.level) : null;
    const goalLabel  = (user && user.goal)  ? window.GOALS.find(g => g.id  === user.goal)  : null;

    return React.createElement('div', {
      style: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)',
        overflowY: 'auto',
      }
    },
      /* Hero */
      React.createElement('div', {
        style: {
          padding: '60px 24px 24px',
          textAlign: 'center',
          position: 'relative',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }
      },
        /* Avatar */
        React.createElement('div', {
          style: {
            width: 80, height: 80, borderRadius: 28,
            background: 'linear-gradient(135deg, #FF6F61, #FFB08A)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 38, margin: '0 auto 12px',
            boxShadow: '0 8px 30px rgba(255,111,97,0.35)',
          }
        }, user && user.name ? user.name[0].toUpperCase() : '👤'),
        React.createElement('h2', {
          style: { color: '#fff', fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }
        }, user ? user.name || 'Estudiante' : 'Estudiante'),
        React.createElement('div', {
          style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 6 }
        },
          levelLabel && React.createElement('div', {
            className: 'level-badge level-' + (user.level || 'B1')
          }, user.level || 'B1'),
          goalLabel && React.createElement('div', {
            style: {
              background: 'rgba(255,255,255,0.07)',
              borderRadius: 100, padding: '3px 10px',
              color: 'rgba(255,255,255,0.6)', fontSize: 12,
              display: 'flex', alignItems: 'center', gap: 4,
            }
          },
            React.createElement('span', null, goalLabel.emoji),
            React.createElement('span', null, goalLabel.label)
          )
        )
      ),

      /* Stats */
      React.createElement('div', {
        style: { padding: '16px 20px', display: 'flex', gap: 10 }
      },
        React.createElement('div', { className: 'stat-card' },
          React.createElement('div', { style: { fontSize: 22, marginBottom: 4 } }, '⚡'),
          React.createElement('div', { style: { color: '#FF6F61', fontSize: 20, fontWeight: 800 } }, user ? user.xp : 0),
          React.createElement('div', { style: { color: 'rgba(255,255,255,0.4)', fontSize: 11, marginTop: 2 } }, 'XP Total')
        ),
        React.createElement('div', { className: 'stat-card' },
          React.createElement('div', { style: { fontSize: 22, marginBottom: 4 } }, '🔥'),
          React.createElement('div', { style: { color: '#FFB08A', fontSize: 20, fontWeight: 800 } }, user ? user.streak : 0),
          React.createElement('div', { style: { color: 'rgba(255,255,255,0.4)', fontSize: 11, marginTop: 2 } }, 'Racha (días)')
        ),
        React.createElement('div', { className: 'stat-card' },
          React.createElement('div', { style: { fontSize: 22, marginBottom: 4 } }, '🎯'),
          React.createElement('div', { style: { color: '#FBBF24', fontSize: 20, fontWeight: 800 } }, user ? user.challengesDone : 0),
          React.createElement('div', { style: { color: 'rgba(255,255,255,0.4)', fontSize: 11, marginTop: 2 } }, 'Retos')
        )
      ),

      /* Badges */
      React.createElement('div', { style: { padding: '4px 20px 12px' } },
        React.createElement('div', {
          style: { color: 'rgba(255,255,255,0.45)', fontSize: 12, fontWeight: 600, letterSpacing: 0.5, marginBottom: 12 }
        }, 'LOGROS'),
        React.createElement('div', {
          style: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }
        },
          BADGES.map((b, i) =>
            React.createElement('div', {
              key: i,
              style: {
                background: b.earned ? 'rgba(255,111,97,0.1)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${b.earned ? 'rgba(255,111,97,0.3)' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: 14, padding: '14px 10px', textAlign: 'center',
                opacity: b.earned ? 1 : 0.45,
              }
            },
              React.createElement('div', { style: { fontSize: 26, marginBottom: 6 } }, b.emoji),
              React.createElement('div', {
                style: { color: b.earned ? '#fff' : 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600, lineHeight: 1.3 }
              }, b.label)
            )
          )
        )
      ),

      /* Reset onboarding */
      React.createElement('div', { style: { padding: '8px 20px 80px' } },
        React.createElement('button', {
          onClick: onReset,
          style: {
            width: '100%', padding: '13px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 14, color: 'rgba(255,255,255,0.45)',
            fontSize: 14, fontWeight: 500,
          }
        }, '↩ Reiniciar onboarding')
      )
    );
  }

  function App() {
    const [screen, setScreen] = useState('onboarding');
    const [tab, setTab] = useState('feed');
    const [user, setUser] = useState(null);
    const [activeShort, setActiveShort] = useState(null);
    const [lastResult, setLastResult] = useState(null);
    const [likedShorts, setLikedShorts] = useState({});
    const [savedShorts, setSavedShorts] = useState({});

    const handleOnboardingComplete = useCallback((userData) => {
      setUser({ name: '', level: userData.level, goal: userData.goal, xp: 0, streak: 1, challengesDone: 0 });
      setScreen('main');
    }, []);

    const handleChallenge = useCallback((short) => {
      setActiveShort(short);
      setScreen('challenge');
    }, []);

    const handleChallengeComplete = useCallback((result) => {
      setLastResult(result);
      setUser(prev => ({
        ...prev,
        xp: prev.xp + result.xpEarned,
        challengesDone: prev.challengesDone + 1,
      }));
      setScreen('feedback');
    }, []);

    const handleFeedbackContinue = useCallback(() => {
      setScreen('main');
      setTab('feed');
    }, []);

    const handleLike = useCallback((id) => {
      setLikedShorts(prev => ({ ...prev, [id]: !prev[id] }));
    }, []);

    const handleSave = useCallback((id) => {
      setSavedShorts(prev => ({ ...prev, [id]: !prev[id] }));
    }, []);

    const handleTabChange = useCallback((t) => {
      setTab(t);
    }, []);

    const showBottomNav = screen === 'main';

    const renderContent = () => {
      if (screen === 'onboarding') {
        return React.createElement(OnboardingScreen, { onComplete: handleOnboardingComplete });
      }
      if (screen === 'challenge') {
        return React.createElement(ChallengeScreen, {
          short: activeShort,
          onComplete: handleChallengeComplete,
          onBack: () => setScreen('main'),
        });
      }
      if (screen === 'feedback') {
        return React.createElement(FeedbackScreen, {
          result: lastResult,
          streak: user ? user.streak : 1,
          onContinue: handleFeedbackContinue,
        });
      }
      /* Main tabs */
      return React.createElement('div', {
        style: { position: 'absolute', inset: 0 }
      },
        React.createElement('div', {
          style: {
            position: 'absolute', inset: 0,
            paddingBottom: 72,
            display: tab === 'feed' ? 'block' : 'none',
          }
        },
          React.createElement(FeedScreen, {
            onChallenge: handleChallenge,
            likedShorts, savedShorts,
            onLike: handleLike, onSave: handleSave,
            user,
          })
        ),
        React.createElement('div', {
          style: {
            position: 'absolute', inset: 0, paddingBottom: 72,
            display: tab === 'worldmap' ? 'block' : 'none',
          }
        }, React.createElement(WorldMapScreen, { user })),
        React.createElement('div', {
          style: {
            position: 'absolute', inset: 0, paddingBottom: 72,
            display: tab === 'chat' ? 'block' : 'none',
          }
        }, React.createElement(ChatScreen, { user })),
        React.createElement('div', {
          style: {
            position: 'absolute', inset: 0, paddingBottom: 72,
            display: tab === 'profile' ? 'block' : 'none',
          }
        }, React.createElement(ProfileScreen, {
          user,
          onReset: () => { setUser(null); setScreen('onboarding'); }
        })),
        React.createElement(BottomNav, { activeTab: tab, onTab: handleTabChange }),
        /* Dev tweaks panel */
        React.createElement(TweaksPanel, {
          currentScreen: tab,
          onScreenChange: handleTabChange,
        })
      );
    };

    return React.createElement('div', {
      style: { position: 'absolute', inset: 0, overflow: 'hidden' }
    }, renderContent());
  }

  window.App = App;
})();
