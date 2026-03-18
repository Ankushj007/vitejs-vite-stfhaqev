import { useState, useRef, useCallback } from 'react';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const rnd = (a) => a[Math.floor(Math.random() * a.length)];
const rndN = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
const rev = (s) => s.split('').reverse().join('');
function pick(arr, n) {
  const c = [...arr],
    o = [];
  for (let i = 0; i < n && c.length; i++) {
    const x = Math.floor(Math.random() * c.length);
    o.push(c.splice(x, 1)[0]);
  }
  return o;
}
const leet = { a: '4', e: '3', i: '1', o: '0', s: '5', t: '7', g: '9', b: '8' };
const leetify = (s) =>
  s
    .split('')
    .map((c) =>
      Math.random() > 0.5 && leet[c.toLowerCase()] ? leet[c.toLowerCase()] : c
    )
    .join('');

// Word banks
const GP = [
  'xX',
  'Dark',
  'Shadow',
  'Ghost',
  'Neon',
  'Hyper',
  'Ultra',
  'Void',
  'Blaze',
  'Storm',
  'Crispy',
  'Toxic',
  'Savage',
  'Prime',
  'Zero',
  'Alpha',
  'Omega',
  'Frost',
  'Cyber',
  'Nova',
  'Pixel',
  'Rapid',
  'Stealth',
];
const GS = [
  'xX',
  'YT',
  'GG',
  'Pro',
  'FPS',
  '360',
  '99',
  '777',
  'OP',
  'Boss',
  'King',
  'God',
  'XD',
  '_v2',
  'TTV',
  '_live',
  'exe',
];
const PP = [
  'HQ',
  'Labs',
  'Studio',
  'Works',
  'Co',
  'Dev',
  'Official',
  'Media',
  'Hub',
  'Tech',
  'Creative',
  'Digital',
];
const CE = [
  'uwu',
  'owo',
  'chan',
  'paw',
  'bun',
  'cake',
  'star',
  'moon',
  'berry',
  'cloud',
  'candy',
  'honey',
  'peach',
  'rose',
];
const DP = [
  'Void',
  'Abyss',
  'Cursed',
  'Fallen',
  'Sinister',
  'Wicked',
  'Dread',
  'Grim',
  'Phantom',
  'Raven',
  'Hex',
  'Omen',
  'Vex',
  'Obsidian',
  'Nocturnal',
  'Specter',
];
const DS = ['666', 'XIII', '404', '_dark', '_void', '_hex', '_ruin', '_dread'];
const FP = [
  'Legendary',
  'Epic',
  'Soggy',
  'Spicy',
  'Cursed',
  'Crunchy',
  'Sus',
  'Yeet',
  'Bruh',
  'Thicc',
  'Noodle',
  'Chunky',
  'Wacky',
  'Salty',
];
const FS = ['_notabot', 'lol', '_irl', 'xd', '_help', '_vibes', '_send_help'];
const EP = [
  'The',
  'Sir',
  'Lord',
  'Dame',
  'Saint',
  'Emperor',
  'Legend',
  'Eternal',
  'Supreme',
  'Apex',
  'Grand',
  'Arcane',
  'Mystic',
];
const ES = [
  'I',
  'II',
  'III',
  '_Prime',
  '_OG',
  '_Original',
  '_Classic',
  '_Legacy',
];

const makeGaming = (n) => {
  const nc = cap(n),
    nl = n.toLowerCase(),
    nu = n.toUpperCase();
  return [
    { u: `${rnd(GP)}${nc}${rnd(GS)}`, s: 'gaming' },
    { u: `${rnd(GP)}_${nc}`, s: 'gaming' },
    { u: `${nc}${rnd(GS)}`, s: 'gaming' },
    { u: `${cap(leetify(n))}${rndN(1, 999)}`, s: 'gaming' },
    { u: `${rnd(GP)}x${nu}`, s: 'gaming' },
    { u: `x${nc}x${rndN(10, 99)}`, s: 'gaming' },
    { u: `${nl}_${rnd(GP).toLowerCase()}`, s: 'gaming' },
    { u: `${nc}Plays${rndN(1, 99)}`, s: 'gaming' },
    { u: `${rnd(GP)}${nc}Gaming`, s: 'gaming' },
    { u: `N0t${nc}Tho`, s: 'gaming' },
    { u: `${nc}__${rnd(GP).toLowerCase()}`, s: 'gaming' },
    { u: `${rnd(GP)}0${nc}`, s: 'gaming' },
  ];
};
const makePro = (n) => {
  const nc = cap(n),
    nl = n.toLowerCase();
  return [
    { u: `${nc}${rnd(PP)}`, s: 'pro' },
    { u: `${nl}.${rnd(['dev', 'io', 'co', 'me', 'pro'])}`, s: 'pro' },
    { u: `${nc}${rndN(1, 99)}`, s: 'pro' },
    { u: `${nl}_official`, s: 'pro' },
    { u: `real${nc}`, s: 'pro' },
    { u: `the${nc}`, s: 'pro' },
    { u: `${nc}${rndN(2024, 2026)}`, s: 'pro' },
    { u: `i_am_${nl}`, s: 'pro' },
    { u: `${nc}Online`, s: 'pro' },
    { u: `meet${nc}`, s: 'pro' },
    { u: `${nl}.${nl.slice(0, 2)}`, s: 'pro' },
    { u: `${nc}${rnd(PP).toLowerCase()}`, s: 'pro' },
  ];
};
const makeCute = (n) => {
  const nc = cap(n),
    nl = n.toLowerCase();
  return [
    { u: `${nl}_${rnd(CE)}`, s: 'cute' },
    { u: `${rnd(CE)}_${nl}`, s: 'cute' },
    { u: `${nc}Chan`, s: 'cute' },
    { u: `little_${nl}`, s: 'cute' },
    { u: `${nl}uwu`, s: 'cute' },
    { u: `soft_${nl}`, s: 'cute' },
    { u: `${nl}_xoxo`, s: 'cute' },
    {
      u: `${rnd(['sweet', 'baby', 'tiny', 'fluffy', 'dreamy'])}_${nl}`,
      s: 'cute',
    },
    {
      u: `${nl}${rnd(['bunny', 'kitty', 'cloud', 'angel', 'petal'])}`,
      s: 'cute',
    },
    { u: `${nl}_${rnd(['star', 'moon', 'sky', 'rose', 'lily'])}`, s: 'cute' },
    { u: `${nl}owo`, s: 'cute' },
    { u: `sparkly_${nl}`, s: 'cute' },
  ];
};
const makeDark = (n) => {
  const nc = cap(n),
    nl = n.toLowerCase();
  return [
    { u: `${rnd(DP)}${nc}`, s: 'dark' },
    { u: `${nc}${rnd(DS)}`, s: 'dark' },
    { u: `${rnd(DP)}_${nl}`, s: 'dark' },
    {
      u: `${nl}_${rnd(['reaper', 'slayer', 'demon', 'wraith', 'shade'])}`,
      s: 'dark',
    },
    { u: `dark_${nc}`, s: 'dark' },
    { u: `${nc}666`, s: 'dark' },
    { u: `${rev(nl)}_${rnd(DP).toLowerCase()}`, s: 'dark' },
    { u: `the_${nl}_void`, s: 'dark' },
    { u: `${nl}_404`, s: 'dark' },
    { u: `void_${nl}`, s: 'dark' },
    { u: `${rnd(DP).toLowerCase()}.${nl}`, s: 'dark' },
    { u: `${nc}Nocturnal`, s: 'dark' },
  ];
};
const makeFunny = (n) => {
  const nc = cap(n),
    nl = n.toLowerCase();
  return [
    { u: `${rnd(FP)}${nc}`, s: 'funny' },
    { u: `${nc}${rnd(FS)}`, s: 'funny' },
    { u: `not_${nl}_btw`, s: 'funny' },
    { u: `${nl}_but_worse`, s: 'funny' },
    { u: `actual_${nl}`, s: 'funny' },
    { u: `${nc}_is_typing`, s: 'funny' },
    { u: `${nl}_left_the_chat`, s: 'funny' },
    { u: `${nc}HasNoIdea`, s: 'funny' },
    { u: `why_is_${nl}_here`, s: 'funny' },
    { u: `${nl}_unplugged`, s: 'funny' },
    { u: `${rnd(FP)}_${nl}_xd`, s: 'funny' },
    { u: `${nc}DoesNotExist`, s: 'funny' },
  ];
};
const makeElite = (n) => {
  const nc = cap(n),
    nl = n.toLowerCase(),
    nu = n.toUpperCase();
  return [
    { u: `${rnd(EP)}_${nc}`, s: 'elite' },
    { u: `${nc}${rnd(ES)}`, s: 'elite' },
    { u: `${nu}_OFFICIAL`, s: 'elite' },
    { u: `${nc}TheFirst`, s: 'elite' },
    { u: `One_${nc}`, s: 'elite' },
    { u: `${nc}Supreme`, s: 'elite' },
    { u: `The_${nc}_OG`, s: 'elite' },
    { u: `${nc}Legacy`, s: 'elite' },
    { u: `Original${nc}`, s: 'elite' },
    { u: `${nc}Reborn`, s: 'elite' },
    { u: `Eternal_${nc}`, s: 'elite' },
    { u: `${rnd(EP)}_${nu}`, s: 'elite' },
  ];
};

function generateLocal(name, style) {
  const n = name.replace(/[^a-zA-Z]/g, '') || 'User';
  const fns = {
    gaming: makeGaming,
    pro: makePro,
    cute: makeCute,
    dark: makeDark,
    funny: makeFunny,
    elite: makeElite,
  };
  let all = [];
  if (style === 'all') {
    all = [
      ...pick(makeGaming(n), 2),
      ...pick(makePro(n), 2),
      ...pick(makeCute(n), 2),
      ...pick(makeDark(n), 2),
      ...pick(makeFunny(n), 2),
      ...pick(makeElite(n), 2),
    ];
  } else {
    all = pick(fns[style](n), 12);
  }
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}

// ─── Style Config ─────────────────────────────────────────────────────────────
const USTYLES = {
  gaming: 'Gaming',
  pro: 'Pro',
  cute: 'Cute',
  dark: 'Dark',
  funny: 'Funny',
  elite: 'Elite',
};
const UCOLORS = {
  gaming: '#ff4d6d',
  pro: '#00f5d4',
  cute: '#ffd60a',
  dark: '#c084fc',
  funny: '#fb923c',
  elite: '#e8e8f0',
};
const UBGS = {
  gaming: 'rgba(255,77,109,.13)',
  pro: 'rgba(0,245,212,.1)',
  cute: 'rgba(255,214,10,.1)',
  dark: 'rgba(180,100,255,.1)',
  funny: 'rgba(251,146,60,.1)',
  elite: 'rgba(255,255,255,.07)',
};
const UBDR = {
  gaming: 'rgba(255,77,109,.3)',
  pro: 'rgba(0,245,212,.25)',
  cute: 'rgba(255,214,10,.25)',
  dark: 'rgba(180,100,255,.25)',
  funny: 'rgba(251,146,60,.25)',
  elite: 'rgba(255,255,255,.12)',
};

const CTONES = {
  funny: '😂 Funny',
  inspiring: '✨ Inspiring',
  aesthetic: '🎨 Aesthetic',
  savage: '🔥 Savage',
  viral: '📱 Viral',
  pro: '💼 Pro',
};
const CCOLORS = {
  funny: '#fb923c',
  inspiring: '#00f5d4',
  aesthetic: '#c084fc',
  savage: '#ff4d6d',
  viral: '#ffd60a',
  pro: '#e8e8f0',
};
const CBGS = {
  funny: 'rgba(251,146,60,.1)',
  inspiring: 'rgba(0,245,212,.08)',
  aesthetic: 'rgba(180,100,255,.1)',
  savage: 'rgba(255,77,109,.13)',
  viral: 'rgba(255,214,10,.1)',
  pro: 'rgba(255,255,255,.06)',
};
const CBDR = {
  funny: 'rgba(251,146,60,.25)',
  inspiring: 'rgba(0,245,212,.2)',
  aesthetic: 'rgba(180,100,255,.25)',
  savage: 'rgba(255,77,109,.3)',
  viral: 'rgba(255,214,10,.25)',
  pro: 'rgba(255,255,255,.12)',
};

// ─── Sub-components ───────────────────────────────────────────────────────────
function Toast({ msg, show }) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 30,
        left: '50%',
        transform: show
          ? 'translateX(-50%) translateY(0)'
          : 'translateX(-50%) translateY(20px)',
        background: '#00f5d4',
        color: '#0a0a0f',
        padding: '10px 24px',
        borderRadius: 100,
        fontFamily: "'Space Mono',monospace",
        fontSize: 13,
        fontWeight: 700,
        opacity: show ? 1 : 0,
        transition: 'all .3s',
        pointerEvents: 'none',
        zIndex: 999,
      }}
    >
      {msg}
    </div>
  );
}

function Chip({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '7px 15px',
        borderRadius: 100,
        border: active ? '1px solid #ff4d6d' : '1px solid #1e1e2e',
        background: active ? 'rgba(255,77,109,.12)' : '#0a0a0f',
        color: active ? '#ff4d6d' : '#6b6b8a',
        fontFamily: "'Space Mono',monospace",
        fontSize: 11,
        cursor: 'pointer',
        transition: 'all .18s',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </button>
  );
}

// ─── USERNAME TAB ──────────────────────────────────────────────────────────────
function UsernameTab({ onCopy }) {
  const [name, setName] = useState('');
  const [style, setStyle] = useState('all');
  const [results, setResults] = useState([]);
  const [shaking, setShaking] = useState(false);

  const generate = () => {
    if (!name.trim()) {
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
      return;
    }
    setResults(generateLocal(name.trim(), style));
  };

  const uStyles = [
    ['all', '✦ All'],
    ['gaming', '🎮 Gaming'],
    ['pro', '💼 Pro'],
    ['cute', '🌸 Cute'],
    ['dark', '🔮 Dark'],
    ['funny', '😂 Funny'],
    ['elite', '👑 Elite'],
  ];

  return (
    <div>
      {/* Input card */}
      <div
        style={{
          background: '#12121a',
          border: '1px solid #1e1e2e',
          borderRadius: 20,
          padding: 28,
          marginBottom: 24,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: 'linear-gradient(90deg,#ff4d6d,#00f5d4,#ffd60a)',
          }}
        />
        <div
          style={{
            fontSize: 11,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: '#6b6b8a',
            fontFamily: "'Space Mono',monospace",
            marginBottom: 12,
          }}
        >
          Your Name
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && generate()}
            placeholder="e.g. Anki, Rahul, Priya..."
            maxLength={30}
            style={{
              flex: 1,
              background: '#0a0a0f',
              border: shaking ? '1px solid #ff4d6d' : '1px solid #1e1e2e',
              borderRadius: 12,
              padding: '14px 18px',
              fontFamily: "'Syne',sans-serif",
              fontSize: '1rem',
              color: '#e8e8f0',
              outline: 'none',
              animation: shaking ? 'shake .4s ease' : 'none',
            }}
          />
          <button
            onClick={generate}
            style={{
              background: '#ff4d6d',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              padding: '14px 24px',
              fontFamily: "'Syne',sans-serif",
              fontSize: '1rem',
              fontWeight: 700,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: '0 0 0 rgba(255,77,109,0)',
              transition: 'box-shadow .2s, transform .15s',
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = '0 0 24px rgba(255,77,109,.45)';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = 'none';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Generate ✦
          </button>
        </div>
        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 16 }}
        >
          {uStyles.map(([v, l]) => (
            <Chip
              key={v}
              label={l}
              active={style === v}
              onClick={() => setStyle(v)}
            />
          ))}
        </div>
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '50px 20px',
            color: '#6b6b8a',
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: 14, opacity: 0.35 }}>
            ⚡
          </div>
          <p style={{ fontSize: '.9rem', lineHeight: 1.7 }}>
            Enter your name and hit{' '}
            <strong style={{ color: '#e8e8f0' }}>Generate</strong>
            <br />
            to forge unique usernames instantly.
          </p>
        </div>
      ) : (
        <>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontSize: 11,
                letterSpacing: 2,
                textTransform: 'uppercase',
                fontFamily: "'Space Mono',monospace",
                color: '#6b6b8a',
              }}
            >
              Generated Usernames
            </span>
            <span
              style={{
                fontSize: 11,
                fontFamily: "'Space Mono',monospace",
                color: '#ff4d6d',
              }}
            >
              {results.length} results · click to copy
            </span>
          </div>
          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}
          >
            {results.map((item, i) => {
              const s = item.s || 'elite';
              return (
                <div
                  key={i}
                  onClick={() => onCopy(item.u || item.username)}
                  style={{
                    background: '#16161f',
                    border: `1px solid #1e1e2e`,
                    borderRadius: 14,
                    padding: '14px 18px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    transition: 'all .2s',
                    animation: `popIn .35s ${i * 0.04}s ease both`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = UCOLORS[s];
                    e.currentTarget.style.transform = 'translateX(4px)';
                    e.currentTarget.style.background = UBGS[s];
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#1e1e2e';
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.background = '#16161f';
                  }}
                >
                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: '.95rem',
                      letterSpacing: '-.2px',
                      wordBreak: 'break-all',
                    }}
                  >
                    {item.u}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: "'Space Mono',monospace",
                      padding: '3px 10px',
                      borderRadius: 100,
                      marginLeft: 10,
                      flexShrink: 0,
                      background: UBGS[s],
                      color: UCOLORS[s],
                      border: `1px solid ${UBDR[s]}`,
                    }}
                  >
                    {USTYLES[s]}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ─── CAPTION TAB ──────────────────────────────────────────────────────────────
function CaptionTab({ onCopy }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isVideo, setIsVideo] = useState(false);
  const [tone, setTone] = useState('all');
  const [platform, setPlatform] = useState('instagram');
  const [loading, setLoading] = useState(false);
  const [captions, setCaptions] = useState([]);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  const TONES = [
    ['all', '✦ All Tones'],
    ['funny', '😂 Funny'],
    ['inspiring', '✨ Inspiring'],
    ['aesthetic', '🎨 Aesthetic'],
    ['savage', '🔥 Savage'],
    ['viral', '📱 Viral'],
    ['pro', '💼 Pro'],
  ];
  const PLATFORMS = [
    ['instagram', '📸 Instagram'],
    ['twitter', '🐦 Twitter/X'],
    ['youtube', '▶️ YouTube'],
    ['linkedin', '💼 LinkedIn'],
  ];

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setError('');
    setCaptions([]);
    const url = URL.createObjectURL(f);
    setPreview(url);
    setIsVideo(f.type.startsWith('video/'));
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f && (f.type.startsWith('image/') || f.type.startsWith('video/')))
      handleFile(f);
  }, []);

  const generateCaptions = async () => {
    if (!file) {
      setError('Please upload an image or video first.');
      return;
    }
    setLoading(true);
    setError('');
    setCaptions([]);

    try {
      // Convert to base64
      const b64 = await new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = () => res(r.result.split(',')[1]);
        r.onerror = rej;
        r.readAsDataURL(file);
      });

      const toneMap = {
        all: 'a creative mix of funny, inspiring, aesthetic, savage, and viral tones',
        funny: 'witty, humorous, laugh-out-loud funny',
        inspiring: 'motivational, uplifting, deeply inspiring',
        aesthetic: 'poetic, dreamy, artistic, visually evocative',
        savage: 'bold, edgy, sarcastic, unapologetically savage',
        viral: 'trending, catchy, highly shareable and relatable',
        pro: 'professional, polished, brand-friendly',
      };
      const platformMap = {
        instagram: 'Instagram (include hashtags)',
        twitter: 'Twitter/X (punchy, under 200 chars each)',
        youtube: 'YouTube (engaging titles/descriptions)',
        linkedin: 'LinkedIn (professional yet engaging)',
      };

      const prompt = isVideo
        ? `Generate 10 creative caption ideas for a video for ${platformMap[platform]}.
Tone: ${toneMap[tone]}.
For each caption provide: caption text, tone label (funny/inspiring/aesthetic/savage/viral/pro), and 3 hashtags.
Respond ONLY with raw JSON array: [{"caption":"text","tone":"funny","hashtags":["#a","#b","#c"]}]`
        : `Analyze this image and generate 10 creative, interesting caption ideas for ${platformMap[platform]}.
Tone: ${toneMap[tone]}.
For each caption provide: caption text, tone label (funny/inspiring/aesthetic/savage/viral/pro), and 3 hashtags.
Respond ONLY with raw JSON array: [{"caption":"text","tone":"funny","hashtags":["#a","#b","#c"]}]`;

      const messages = isVideo
        ? [{ role: 'user', content: prompt }]
        : [
            {
              role: 'user',
              content: [
                {
                  type: 'image',
                  source: { type: 'base64', media_type: file.type, data: b64 },
                },
                { type: 'text', text: prompt },
              ],
            },
          ];

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1500,
          messages,
        }),
      });

      const data = await res.json();
      const raw = data.content?.map((i) => i.text || '').join('') || '';
      const clean = raw.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(clean);
      setCaptions(parsed);
    } catch (e) {
      setError('Generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Upload zone */}
      <div
        style={{
          background: '#12121a',
          border: '1px solid #1e1e2e',
          borderRadius: 20,
          padding: 28,
          marginBottom: 24,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: 'linear-gradient(90deg,#c084fc,#00f5d4,#ffd60a)',
          }}
        />

        <div
          onClick={() => fileRef.current.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          style={{
            border: dragging ? '2px dashed #c084fc' : '2px dashed #1e1e2e',
            borderRadius: 14,
            padding: preview ? '0' : '36px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all .2s',
            background: dragging ? 'rgba(192,132,252,.05)' : 'transparent',
            overflow: 'hidden',
            minHeight: preview ? 200 : 'auto',
          }}
        >
          {preview ? (
            isVideo ? (
              <video
                src={preview}
                style={{
                  width: '100%',
                  maxHeight: 240,
                  objectFit: 'cover',
                  borderRadius: 12,
                  display: 'block',
                }}
                controls
              />
            ) : (
              <img
                src={preview}
                alt="preview"
                style={{
                  width: '100%',
                  maxHeight: 240,
                  objectFit: 'cover',
                  borderRadius: 12,
                  display: 'block',
                }}
              />
            )
          ) : (
            <>
              <div
                style={{ fontSize: '2.8rem', marginBottom: 12, opacity: 0.4 }}
              >
                🖼️
              </div>
              <div
                style={{ color: '#6b6b8a', fontSize: '.9rem', lineHeight: 1.7 }}
              >
                <span style={{ color: '#c084fc', fontWeight: 700 }}>
                  Click to upload
                </span>{' '}
                or drag & drop
                <br />
                <span style={{ fontSize: 11, opacity: 0.7 }}>
                  Images (JPG, PNG, WEBP) or Videos (MP4, MOV)
                </span>
              </div>
            </>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*,video/*"
          style={{ display: 'none' }}
          onChange={(e) => handleFile(e.target.files[0])}
        />

        {preview && (
          <button
            onClick={() => {
              setFile(null);
              setPreview(null);
              setCaptions([]);
              setError('');
            }}
            style={{
              marginTop: 10,
              background: 'transparent',
              border: '1px solid #1e1e2e',
              borderRadius: 8,
              padding: '5px 14px',
              color: '#6b6b8a',
              fontSize: 12,
              fontFamily: "'Space Mono',monospace",
              cursor: 'pointer',
            }}
          >
            ✕ Remove
          </button>
        )}

        {/* Tone & Platform */}
        <div style={{ marginTop: 20 }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#6b6b8a',
              fontFamily: "'Space Mono',monospace",
              marginBottom: 10,
            }}
          >
            Tone
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 7,
              marginBottom: 16,
            }}
          >
            {TONES.map(([v, l]) => (
              <button
                key={v}
                onClick={() => setTone(v)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 100,
                  border:
                    tone === v ? '1px solid #c084fc' : '1px solid #1e1e2e',
                  background: tone === v ? 'rgba(192,132,252,.12)' : '#0a0a0f',
                  color: tone === v ? '#c084fc' : '#6b6b8a',
                  fontFamily: "'Space Mono',monospace",
                  fontSize: 11,
                  cursor: 'pointer',
                  transition: 'all .18s',
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <div
            style={{
              fontSize: 11,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#6b6b8a',
              fontFamily: "'Space Mono',monospace",
              marginBottom: 10,
            }}
          >
            Platform
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 7,
              marginBottom: 18,
            }}
          >
            {PLATFORMS.map(([v, l]) => (
              <button
                key={v}
                onClick={() => setPlatform(v)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 100,
                  border:
                    platform === v ? '1px solid #00f5d4' : '1px solid #1e1e2e',
                  background: platform === v ? 'rgba(0,245,212,.1)' : '#0a0a0f',
                  color: platform === v ? '#00f5d4' : '#6b6b8a',
                  fontFamily: "'Space Mono',monospace",
                  fontSize: 11,
                  cursor: 'pointer',
                  transition: 'all .18s',
                }}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            onClick={generateCaptions}
            disabled={loading}
            style={{
              width: '100%',
              background: loading
                ? '#1e1e2e'
                : 'linear-gradient(135deg,#c084fc,#ff4d6d)',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              padding: '14px 24px',
              fontFamily: "'Syne',sans-serif",
              fontSize: '1rem',
              fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all .2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            {loading ? (
              <>
                <span
                  style={{
                    display: 'inline-block',
                    width: 16,
                    height: 16,
                    border: '2px solid #6b6b8a',
                    borderTopColor: '#c084fc',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                  }}
                />
                Analyzing with AI...
              </>
            ) : (
              '✨ Generate Captions with AI'
            )}
          </button>
          {error && (
            <div
              style={{
                marginTop: 10,
                color: '#ff4d6d',
                fontSize: 12,
                fontFamily: "'Space Mono',monospace",
                textAlign: 'center',
              }}
            >
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Caption results */}
      {captions.length > 0 && (
        <>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontSize: 11,
                letterSpacing: 2,
                textTransform: 'uppercase',
                fontFamily: "'Space Mono',monospace",
                color: '#6b6b8a',
              }}
            >
              Caption Ideas
            </span>
            <span
              style={{
                fontSize: 11,
                fontFamily: "'Space Mono',monospace",
                color: '#c084fc',
              }}
            >
              {captions.length} captions · click to copy
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {captions.map((item, i) => {
              const t = (item.tone || 'pro').toLowerCase();
              const tc = CCOLORS[t] || '#e8e8f0';
              const tbg = CBGS[t] || 'rgba(255,255,255,.06)';
              const tbdr = CBDR[t] || 'rgba(255,255,255,.12)';
              return (
                <div
                  key={i}
                  onClick={() => onCopy(item.caption)}
                  style={{
                    background: '#16161f',
                    border: '1px solid #1e1e2e',
                    borderRadius: 14,
                    padding: '16px 20px',
                    cursor: 'pointer',
                    transition: 'all .2s',
                    animation: `popIn .35s ${i * 0.05}s ease both`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = tc;
                    e.currentTarget.style.background = tbg;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#1e1e2e';
                    e.currentTarget.style.background = '#16161f';
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: 10,
                      gap: 12,
                    }}
                  >
                    <p
                      style={{
                        fontSize: '.93rem',
                        lineHeight: 1.6,
                        color: '#e8e8f0',
                        margin: 0,
                      }}
                    >
                      {item.caption}
                    </p>
                    <span
                      style={{
                        fontSize: 10,
                        fontFamily: "'Space Mono',monospace",
                        padding: '3px 10px',
                        borderRadius: 100,
                        flexShrink: 0,
                        background: tbg,
                        color: tc,
                        border: `1px solid ${tbdr}`,
                      }}
                    >
                      {CTONES[t] || t}
                    </span>
                  </div>
                  {item.hashtags && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {item.hashtags.map((h, j) => (
                        <span
                          key={j}
                          style={{
                            fontSize: 11,
                            fontFamily: "'Space Mono',monospace",
                            color: '#6b6b8a',
                            background: 'rgba(255,255,255,.04)',
                            border: '1px solid #1e1e2e',
                            borderRadius: 6,
                            padding: '2px 8px',
                          }}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {captions.length === 0 && !loading && (
        <div
          style={{
            textAlign: 'center',
            padding: '40px 20px',
            color: '#6b6b8a',
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: 14, opacity: 0.35 }}>
            ✨
          </div>
          <p style={{ fontSize: '.9rem', lineHeight: 1.7 }}>
            Upload an image or video, choose your tone
            <br />
            and let AI write the perfect captions.
          </p>
        </div>
      )}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState('username');
  const [toast, setToast] = useState({ show: false, msg: '' });
  const toastTimer = useRef(null);

  const handleCopy = (text) => {
    const copy = (t) => {
      if (navigator.clipboard?.writeText)
        navigator.clipboard.writeText(t).catch(() => fallback(t));
      else fallback(t);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      setToast({ show: true, msg: `Copied!` });
      toastTimer.current = setTimeout(
        () => setToast({ show: false, msg: '' }),
        2200
      );
    };
    const fallback = (t) => {
      const ta = document.createElement('textarea');
      ta.value = t;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e) {}
      document.body.removeChild(ta);
    };
    copy(text);
  };

  return (
    <div
      style={{
        fontFamily: "'Syne',sans-serif",
        background: '#0a0a0f',
        minHeight: '100vh',
        color: '#e8e8f0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        input::placeholder { color:#6b6b8a; }
        input:focus { border-color:#ff4d6d !important; box-shadow:0 0 0 3px rgba(255,77,109,.12) !important; }
        @keyframes fadeDown { from{opacity:0;transform:translateY(-16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeUp   { from{opacity:0;transform:translateY(16px)}  to{opacity:1;transform:translateY(0)} }
        @keyframes popIn    { from{opacity:0;transform:scale(.93)}        to{opacity:1;transform:scale(1)} }
        @keyframes spin     { to{transform:rotate(360deg)} }
        @keyframes shake    { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)} }
        ::-webkit-scrollbar{width:6px} ::-webkit-scrollbar-track{background:#0a0a0f} ::-webkit-scrollbar-thumb{background:#1e1e2e;border-radius:3px}
      `}</style>

      {/* BG decorations */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,77,109,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,77,109,.04) 1px,transparent 1px)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'fixed',
          width: 600,
          height: 600,
          background:
            'radial-gradient(circle,rgba(255,77,109,.06) 0%,transparent 70%)',
          top: -200,
          right: -200,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'fixed',
          width: 500,
          height: 500,
          background:
            'radial-gradient(circle,rgba(192,132,252,.05) 0%,transparent 70%)',
          bottom: -150,
          left: -150,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 820,
          margin: '0 auto',
          padding: '52px 20px 80px',
        }}
      >
        {/* Header */}
        <header
          style={{
            textAlign: 'center',
            marginBottom: 44,
            animation: 'fadeDown .6s ease both',
          }}
        >
          <div
            style={{
              display: 'inline-block',
              fontFamily: "'Space Mono',monospace",
              fontSize: 11,
              letterSpacing: 4,
              color: '#ff4d6d',
              textTransform: 'uppercase',
              border: '1px solid rgba(255,77,109,.3)',
              padding: '4px 14px',
              borderRadius: 100,
              marginBottom: 18,
              background: 'rgba(255,77,109,.05)',
            }}
          >
            ⚡ NameForge
          </div>
          <h1
            style={{
              fontSize: 'clamp(2rem,5.5vw,3.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-1.5px',
              background: 'linear-gradient(135deg,#fff 30%,#ff4d6d 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Forge Usernames &<br />
            AI-Powered Captions
          </h1>
          <p style={{ marginTop: 12, color: '#6b6b8a', fontSize: '.95rem' }}>
            Generate unique usernames · Get AI captions from your photos &
            videos
          </p>
        </header>

        {/* Tab switcher */}
        <div
          style={{
            display: 'flex',
            gap: 0,
            background: '#12121a',
            border: '1px solid #1e1e2e',
            borderRadius: 14,
            padding: 4,
            marginBottom: 28,
            animation: 'fadeUp .5s .1s ease both',
          }}
        >
          {[
            ['username', '⚡ Username Generator'],
            ['caption', '✨ Caption Generator'],
          ].map(([v, l]) => (
            <button
              key={v}
              onClick={() => setTab(v)}
              style={{
                flex: 1,
                padding: '12px 16px',
                background:
                  tab === v
                    ? v === 'username'
                      ? '#ff4d6d'
                      : 'linear-gradient(135deg,#c084fc,#ff4d6d)'
                    : 'transparent',
                color: tab === v ? 'white' : '#6b6b8a',
                border: 'none',
                borderRadius: 11,
                fontFamily: "'Syne',sans-serif",
                fontSize: '.9rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all .2s',
              }}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ animation: 'fadeUp .4s ease both' }}>
          {tab === 'username' && <UsernameTab onCopy={handleCopy} />}
          {tab === 'caption' && <CaptionTab onCopy={handleCopy} />}
        </div>
      </div>

      <Toast msg={toast.msg} show={toast.show} />
    </div>
  );
}
