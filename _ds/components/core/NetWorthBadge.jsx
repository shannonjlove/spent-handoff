import React from 'react';
export function NetWorthBadge({amount,direction='flat',caption}){
  const colors={up:'var(--signal-gain)',down:'var(--signal-loss)',flat:'var(--text-secondary)'};
  const arrows={up:'▲',down:'▼',flat:'—'};
  return React.createElement('div',{style:{display:'inline-flex',flexDirection:'column',fontFamily:'var(--font-mono)'}},
    React.createElement('div',{style:{display:'flex',alignItems:'baseline',gap:'8px'}},
      React.createElement('span',{style:{fontSize:'var(--text-3xl)',fontWeight:600,color:'var(--text-primary)'}},amount),
      React.createElement('span',{style:{fontSize:'var(--text-lg)',color:colors[direction]}},arrows[direction])
    ),
    caption&&React.createElement('span',{style:{fontSize:'var(--text-xs)',color:'var(--text-muted)',letterSpacing:'var(--tracking-wide)',textTransform:'uppercase',marginTop:'4px'}},caption)
  );
}
