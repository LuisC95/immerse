/* global React, window, Icons, INITIAL_CHAT, CHAT_SUGGESTIONS */
(function () {
  const { useState, useEffect, useRef } = React;

  const AI_RESPONSES = {
    "What's the difference between 'make' and 'do'?":
      'Great question! 🎓\n\n**"Make"** = create or produce something:\n"Make a cake", "make a decision", "make a mistake"\n\n**"Do"** = perform an action or activity:\n"Do homework", "do exercise", "do a favor"\n\nA good rule: if there\'s a physical result → **make**. For activities and tasks → **do**. There are exceptions, so exposure is key!',
    'Can we practice a job interview?':
      "Absolutely! Let's go 💼\n\nI'll be the interviewer. Here's your first question:\n\n*\"Tell me about yourself and why you're interested in this position.\"*\n\nTake your time — answer in English and I'll give you feedback on both content and language!",
    'Explain the idiom "break a leg"':
      "\"Break a leg\" 🦵 is used to wish someone **good luck**, especially before a performance.\n\nOrigin: In theatre, it was considered bad luck to say \"good luck\" directly. So actors started saying the opposite!\n\n**Example:**\n*\"Your presentation is in 10 minutes — break a leg!\"*\n\nOther theatre idioms: **\"steal the show\"**, **\"in the spotlight\"**, **\"bring the house down\"**.",
    'How do I sound more natural in English?':
      "Love this question! Here are 3 key habits 🗣️\n\n**1. Use contractions** → \"I'm\" not \"I am\", \"don't\" not \"do not\"\n\n**2. Add filler words** → \"Well...\", \"You know...\", \"I mean...\"\n\n**3. Reduce your vowels** → \"gonna\" (going to), \"wanna\" (want to), \"kinda\" (kind of)\n\nMost importantly: consume native content daily — like you're doing with Immerse! 🎬",
  };

  function TypingIndicator() {
    return React.createElement('div', {
      style: { display: 'flex', alignItems: 'center', gap: 4, padding: '8px 12px' }
    },
      [0, 1, 2].map(i =>
        React.createElement('div', {
          key: i,
          style: {
            width: 7, height: 7, borderRadius: '50%',
            background: 'rgba(255,255,255,0.4)',
            animation: `pulse 1.2s ${i * 0.2}s ease-in-out infinite`,
          }
        })
      )
    );
  }

  function formatMessage(text) {
    /* Very simple markdown: **bold** and newlines */
    const parts = text.split('\n');
    return parts.map((line, i) => {
      const segments = line.split(/(\*\*[^*]+\*\*)/g);
      return React.createElement('span', { key: i },
        segments.map((seg, j) => {
          if (seg.startsWith('**') && seg.endsWith('**')) {
            return React.createElement('strong', { key: j, style: { color: '#fff' } }, seg.slice(2, -2));
          }
          return seg;
        }),
        i < parts.length - 1 ? React.createElement('br') : null
      );
    });
  }

  function ChatScreen({ user }) {
    const [messages, setMessages] = useState(window.INITIAL_CHAT || []);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const [suggestions, setSuggestions] = useState(window.CHAT_SUGGESTIONS || []);
    const scrollRef = useRef(null);

    useEffect(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, [messages, typing]);

    const sendMessage = (text) => {
      if (!text.trim()) return;
      const userMsg = { id: Date.now(), role: 'user', text: text.trim(), time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) };
      setMessages(prev => [...prev, userMsg]);
      setInput('');
      setSuggestions([]);
      setTyping(true);

      setTimeout(() => {
        const response = AI_RESPONSES[text.trim()] ||
          "That's a great point! 💬 To answer properly, let me think...\n\nIn natural English, the best way to express that would depend on context. Could you give me a bit more detail? I want to make sure my answer is really useful for you! 😊";
        const aiMsg = {
          id: Date.now() + 1, role: 'ai', text: response,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        };
        setMessages(prev => [...prev, aiMsg]);
        setTyping(false);
      }, 1400 + Math.random() * 600);
    };

    return React.createElement('div', {
      style: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)',
        display: 'flex', flexDirection: 'column',
      }
    },
      /* Header */
      React.createElement('div', {
        style: { padding: '56px 20px 12px' }
      },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
          React.createElement('div', {
            style: {
              width: 44, height: 44, borderRadius: 16,
              background: 'linear-gradient(135deg, #FF6F61, #FFB08A)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22, flexShrink: 0,
            }
          }, '🤖'),
          React.createElement('div', null,
            React.createElement('div', { style: { color: '#fff', fontSize: 17, fontWeight: 800 } }, 'Alex'),
            React.createElement('div', {
              style: { display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,0.45)', fontSize: 12 }
            },
              React.createElement('div', {
                style: { width: 6, height: 6, borderRadius: '50%', background: '#34D399', flexShrink: 0 }
              }),
              'Tu coach de inglés · IA'
            )
          )
        )
      ),

      /* Messages */
      React.createElement('div', {
        ref: scrollRef,
        style: {
          flex: 1, overflowY: 'auto',
          padding: '8px 16px',
          display: 'flex', flexDirection: 'column', gap: 10,
        }
      },
        messages.map(msg =>
          React.createElement('div', {
            key: msg.id,
            className: 'anim-fadeIn',
            style: {
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            }
          },
            React.createElement('div', {
              className: msg.role === 'user' ? 'bubble-user' : 'bubble-ai',
            }, formatMessage(msg.text))
          )
        ),

        /* Typing indicator */
        typing && React.createElement('div', {
          className: 'anim-fadeIn',
          style: {
            display: 'inline-flex', alignSelf: 'flex-start',
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px 20px 20px 4px',
            padding: '4px 4px',
          }
        }, React.createElement(TypingIndicator))
      ),

      /* Suggestions */
      suggestions.length > 0 && React.createElement('div', {
        style: { padding: '6px 12px', overflowX: 'auto' }
      },
        React.createElement('div', {
          style: { display: 'flex', gap: 8, paddingBottom: 4 }
        },
          suggestions.map((s, i) =>
            React.createElement('button', {
              key: i,
              onClick: () => sendMessage(s),
              style: {
                flexShrink: 0,
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 100, padding: '7px 14px',
                color: 'rgba(255,255,255,0.75)', fontSize: 13, fontWeight: 500,
                whiteSpace: 'nowrap',
              }
            }, s)
          )
        )
      ),

      /* Input bar */
      React.createElement('div', {
        style: {
          padding: '8px 12px 28px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'flex-end', gap: 8,
        }
      },
        React.createElement('div', {
          style: {
            flex: 1,
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 20, padding: '10px 16px',
            display: 'flex', alignItems: 'center',
          }
        },
          React.createElement('input', {
            value: input,
            onChange: (e) => setInput(e.target.value),
            onKeyDown: (e) => e.key === 'Enter' && !e.shiftKey && sendMessage(input),
            placeholder: 'Ask Alex anything…',
            style: {
              flex: 1, background: 'transparent',
              color: '#fff', fontSize: 15,
              '::placeholder': { color: 'rgba(255,255,255,0.3)' },
            }
          })
        ),
        React.createElement('button', {
          onClick: () => sendMessage(input),
          disabled: !input.trim() || typing,
          style: {
            width: 42, height: 42, borderRadius: '50%', flexShrink: 0,
            background: input.trim() && !typing
              ? 'linear-gradient(135deg, #FF6F61, #FF8E6B)'
              : 'rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s ease',
            opacity: typing ? 0.5 : 1,
          }
        },
          React.createElement(Icons.Send, {
            size: 18,
            color: input.trim() && !typing ? '#fff' : 'rgba(255,255,255,0.35)'
          })
        )
      )
    );
  }

  window.ChatScreen = ChatScreen;
})();
