/* @ds-bundle: {"format":4,"namespace":"SpentDesignSystem_8454db","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"EpisodeCard","sourcePath":"components/core/EpisodeCard.jsx"},{"name":"NetWorthBadge","sourcePath":"components/core/NetWorthBadge.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"SegmentTimeline","sourcePath":"components/navigation/SegmentTimeline.jsx"}],"sourceHashes":{"components/core/Button.jsx":"d65c4aeef619","components/core/EpisodeCard.jsx":"883638791f1f","components/core/NetWorthBadge.jsx":"9c5d05d9dfbb","components/core/Tag.jsx":"c5dcca3dbb4c","components/navigation/SegmentTimeline.jsx":"4cc1978bce0a","ui_kits/website/EpisodePage.jsx":"eaa50687ee33","ui_kits/website/Homepage.jsx":"a5edf532c240"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SpentDesignSystem_8454db = window.SpentDesignSystem_8454db || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
const sizeMap = {
  sm: {
    padding: '8px 16px',
    fontSize: 'var(--text-sm)'
  },
  md: {
    padding: '12px 22px',
    fontSize: 'var(--text-base)'
  },
  lg: {
    padding: '16px 30px',
    fontSize: 'var(--text-lg)'
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  onClick,
  style
}) {
  const base = {
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    borderRadius: 'var(--radius-md)',
    border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'background var(--duration-base) var(--ease-standard),color var(--duration-base) var(--ease-standard),border-color var(--duration-base) var(--ease-standard)',
    letterSpacing: 'var(--tracking-normal)',
    ...sizeMap[size]
  };
  const variants = {
    primary: {
      background: 'var(--accent-primary)',
      color: 'var(--text-inverse)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--accent-primary)',
      borderColor: 'var(--border-gold)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-primary)',
      borderColor: 'transparent'
    }
  };
  const [hover, setHover] = React.useState(false);
  const hoverStyles = {
    primary: {
      background: 'var(--accent-primary-hover)'
    },
    secondary: {
      background: 'rgba(201,146,47,0.1)'
    },
    ghost: {
      background: 'var(--surface-card)'
    }
  };
  return React.createElement('button', {
    disabled,
    onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      ...base,
      ...variants[variant],
      ...(hover && !disabled ? hoverStyles[variant] : {}),
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/EpisodeCard.jsx
try { (() => {
function EpisodeCard({
  title,
  subject,
  tag,
  netWorth,
  direction = 'flat',
  thumbnailColor = 'var(--ink-700)'
}) {
  return React.createElement('div', {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-card)',
      border: '1px solid var(--border-subtle)',
      width: '280px',
      fontFamily: 'var(--font-body)'
    }
  }, React.createElement('div', {
    style: {
      height: '160px',
      background: thumbnailColor,
      backgroundImage: 'linear-gradient(135deg,rgba(201,146,47,0.25),rgba(10,11,13,0.4))'
    }
  }), React.createElement('div', {
    style: {
      padding: 'var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)'
    }
  }, tag && React.createElement('span', {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-xs)',
      color: 'var(--gold-300)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase'
    }
  }, tag), React.createElement('h4', {
    style: {
      fontSize: 'var(--text-xl)',
      color: 'var(--text-primary)'
    }
  }, title), React.createElement('p', {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)'
    }
  }, subject), netWorth && React.createElement('div', {
    style: {
      marginTop: 'var(--space-2)',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-lg)',
      color: direction === 'up' ? 'var(--signal-gain)' : direction === 'down' ? 'var(--signal-loss)' : 'var(--text-secondary)'
    }
  }, netWorth)));
}
Object.assign(__ds_scope, { EpisodeCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/EpisodeCard.jsx", error: String((e && e.message) || e) }); }

// components/core/NetWorthBadge.jsx
try { (() => {
function NetWorthBadge({
  amount,
  direction = 'flat',
  caption
}) {
  const colors = {
    up: 'var(--signal-gain)',
    down: 'var(--signal-loss)',
    flat: 'var(--text-secondary)'
  };
  const arrows = {
    up: '▲',
    down: '▼',
    flat: '—'
  };
  return React.createElement('div', {
    style: {
      display: 'inline-flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-mono)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '8px'
    }
  }, React.createElement('span', {
    style: {
      fontSize: 'var(--text-3xl)',
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, amount), React.createElement('span', {
    style: {
      fontSize: 'var(--text-lg)',
      color: colors[direction]
    }
  }, arrows[direction])), caption && React.createElement('span', {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      marginTop: '4px'
    }
  }, caption));
}
Object.assign(__ds_scope, { NetWorthBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/NetWorthBadge.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  tone = 'neutral',
  children
}) {
  const tones = {
    neutral: {
      background: 'var(--surface-elevated)',
      color: 'var(--text-secondary)'
    },
    gold: {
      background: 'rgba(201,146,47,0.15)',
      color: 'var(--gold-300)'
    },
    gain: {
      background: 'rgba(62,143,99,0.18)',
      color: 'var(--gain-400)'
    },
    loss: {
      background: 'rgba(193,73,63,0.18)',
      color: 'var(--loss-400)'
    }
  };
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '4px 12px',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      ...tones[tone]
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SegmentTimeline.jsx
try { (() => {
const SEGMENTS = [{
  label: 'Cold Open',
  color: 'var(--warmgray-500)'
}, {
  label: 'The Beginning',
  color: 'var(--ice-400)'
}, {
  label: 'Fame & Fortune',
  color: 'var(--gain-500)'
}, {
  label: 'Downfall & Disaster',
  color: 'var(--loss-500)'
}, {
  label: 'Where They Are Today',
  color: 'var(--gold-500)'
}];
function SegmentTimeline({
  active = 0,
  onSelect
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: '6px',
      fontFamily: 'var(--font-mono)'
    }
  }, SEGMENTS.map((s, i) => React.createElement('button', {
    key: s.label,
    onClick: () => onSelect && onSelect(i),
    style: {
      flex: 1,
      padding: '10px 8px',
      textAlign: 'left',
      cursor: 'pointer',
      background: i === active ? 'var(--surface-elevated)' : 'var(--surface-card)',
      border: 'none',
      borderTop: `2px solid ${s.color}`,
      color: i === active ? 'var(--paper-100)' : 'var(--text-muted)',
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-wide)'
    }
  }, s.label)));
}
Object.assign(__ds_scope, { SegmentTimeline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SegmentTimeline.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/EpisodePage.jsx
try { (() => {
function EpisodePage({
  episode,
  onBack
}) {
  const {
    Button,
    Tag,
    NetWorthBadge,
    SegmentTimeline
  } = window.SpentDesignSystem_8454db;
  const [active, setActive] = React.useState(0);
  const segments = [{
    title: 'Cold Open',
    body: 'What\u2019s at stake, foreshadowed \u2014 the lowest moment, before we know how we got there.'
  }, {
    title: 'The Beginning',
    body: 'Where it started: the setting, the players, and the dreams that set everything in motion.'
  }, {
    title: 'Fame & Fortune',
    body: 'The deals, the decisions, and the historical events that propelled the climb.'
  }, {
    title: 'Downfall & Disaster',
    body: 'A deep dive into the setbacks and adversity \u2014 the choices that led to the fall.'
  }, {
    title: 'Where They Are Today',
    body: 'A candid look at the present \u2014 and the number that tells the rest of the story.'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      background: 'var(--surface-page)'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      padding: '20px 48px',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: onBack
  }, "\\u2190 Back"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      color: 'var(--paper-100)'
    }
  }, "SPENT")), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '56px 48px',
      display: 'flex',
      gap: '48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 320px',
      height: '320px',
      borderRadius: 'var(--radius-lg)',
      background: episode.thumbnailColor || 'var(--ink-700)',
      backgroundImage: 'linear-gradient(135deg,rgba(201,146,47,0.25),rgba(10,11,13,0.5))',
      boxShadow: 'var(--shadow-elevated)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "gold"
  }, episode.tag), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-5xl)',
      color: 'var(--paper-100)',
      margin: '14px 0'
    }
  }, episode.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-lg)',
      color: 'var(--text-secondary)',
      maxWidth: '560px',
      marginBottom: '24px'
    }
  }, episode.subject), /*#__PURE__*/React.createElement(NetWorthBadge, {
    amount: episode.netWorth,
    direction: episode.direction,
    caption: "Current Net Worth"
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 48px 64px'
    }
  }, /*#__PURE__*/React.createElement(SegmentTimeline, {
    active: active,
    onSelect: setActive
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '24px',
      padding: '32px',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--text-2xl)',
      color: 'var(--paper-100)',
      marginBottom: '12px'
    }
  }, segments[active].title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-base)',
      color: 'var(--text-secondary)',
      maxWidth: '640px'
    }
  }, segments[active].body))));
}
window.EpisodePage = EpisodePage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/EpisodePage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Homepage.jsx
try { (() => {
const episodes = [{
  title: 'Nicolas Cage',
  subject: 'A $150M fortune, a $6.3M tax bill, and a Bahamas island sold to pay it off.',
  tag: 'S1 · E01',
  netWorth: '$25 Million',
  direction: 'up',
  thumbnailColor: 'var(--ink-700)'
}, {
  title: 'Kim Basinger',
  subject: 'A Georgia town bought for $20M, a bankruptcy, and one Oscar-caliber comeback.',
  tag: 'S1 · E02',
  netWorth: '$15 Million',
  direction: 'flat',
  thumbnailColor: 'var(--ink-800)'
}, {
  title: 'Bill Cosby',
  subject: 'Decades as America\u2019s favorite TV dad, and a fortune that outlasted the fall.',
  tag: 'S1 · E03',
  netWorth: '$400 Million',
  direction: 'up',
  thumbnailColor: 'var(--ink-850)'
}, {
  title: 'Toni Braxton',
  subject: 'Fifteen million records sold, thirty-three cents a copy, two bankruptcies.',
  tag: 'S1 · E04',
  netWorth: '$10 Million',
  direction: 'up',
  thumbnailColor: 'var(--ink-700)'
}, {
  title: 'Elon Musk',
  subject: 'A $44B purchase that halved in value \u2014 and a fortune that barely noticed.',
  tag: 'S1 · E05',
  netWorth: '$171.5 Billion',
  direction: 'up',
  thumbnailColor: 'var(--ink-800)'
}, {
  title: 'Blockbuster',
  subject: '3,600 stores. One missed acquisition. Zero stores left.',
  tag: 'S1 · E06',
  netWorth: 'Bankrupt',
  direction: 'down',
  thumbnailColor: 'var(--ink-850)'
}];
function Homepage({
  onOpenEpisode
}) {
  const {
    Button,
    Tag,
    EpisodeCard
  } = window.SpentDesignSystem_8454db;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      background: 'var(--surface-page)'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 48px',
      background: 'rgba(10,11,13,0.7)',
      backdropFilter: 'blur(var(--blur-glass))',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'var(--text-xl)',
      color: 'var(--paper-100)',
      letterSpacing: 'var(--tracking-tight)'
    }
  }, "$PENT"), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: '32px',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Episodes"), /*#__PURE__*/React.createElement("span", null, "About"), /*#__PURE__*/React.createElement("span", null, "Watch on YouTube")), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm"
  }, "Subscribe")), /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      height: '640px',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("video", {
    autoPlay: true,
    loop: true,
    muted: true,
    playsInline: true,
    src: "../../assets/video/hero-ice-mountains-sunset.mp4",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'brightness(0.55) saturate(1.1)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '0 48px',
      maxWidth: '760px'
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "gold"
  }, "A Documentary Series"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '80px',
      color: 'var(--paper-100)',
      margin: '16px 0',
      lineHeight: 'var(--leading-tight)',
      textAlign: 'justify'
    }
  }, "NUMBER$", /*#__PURE__*/React.createElement("br", null), "DON'T LIE"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-lg)',
      color: 'var(--paper-200)',
      maxWidth: '560px',
      marginBottom: '28px',
      textAlign: 'center',
      fontFamily: 'Poppins',
      textTransform: 'uppercase'
    }
  }, "SPENT traces the money behind the world's most famous rises and falls \u2014 and the number that's left when the cameras stop rolling."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '14px'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    style: {
      textTransform: 'uppercase',
      fontSize: '18px'
    }
  }, "Watch the Trailer"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "lg",
    style: {
      textTransform: 'uppercase'
    }
  }, "$EE ALL EPI$ODE$")))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '72px 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: '28px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--text-3xl)',
      color: 'var(--paper-100)'
    }
  }, "Latest Episodes"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)',
      letterSpacing: 'var(--tracking-wide)'
    }
  }, "SEASON 1")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: '24px'
    }
  }, episodes.map(ep => /*#__PURE__*/React.createElement("div", {
    key: ep.title,
    onClick: () => onOpenEpisode(ep),
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(EpisodeCard, ep))))), /*#__PURE__*/React.createElement("footer", {
    style: {
      padding: '40px 48px',
      borderTop: '1px solid var(--border-subtle)',
      display: 'flex',
      justifyContent: 'space-between',
      color: 'var(--text-muted)',
      fontSize: 'var(--text-sm)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\\u00A9 2026 SPENT"), /*#__PURE__*/React.createElement("span", null, "SpentTV.com")));
}
window.Homepage = Homepage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Homepage.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.EpisodeCard = __ds_scope.EpisodeCard;

__ds_ns.NetWorthBadge = __ds_scope.NetWorthBadge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.SegmentTimeline = __ds_scope.SegmentTimeline;

})();
