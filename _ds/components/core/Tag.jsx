import React from 'react';
export function Tag({tone='neutral',children}){
  const tones={
    neutral:{background:'var(--surface-elevated)',color:'var(--text-secondary)'},
    gold:{background:'rgba(201,146,47,0.15)',color:'var(--gold-300)'},
    gain:{background:'rgba(62,143,99,0.18)',color:'var(--gain-400)'},
    loss:{background:'rgba(193,73,63,0.18)',color:'var(--loss-400)'}
  };
  return React.createElement('span',{style:{
    display:'inline-flex',alignItems:'center',padding:'4px 12px',borderRadius:'var(--radius-pill)',
    fontFamily:'var(--font-mono)',fontSize:'var(--text-xs)',letterSpacing:'var(--tracking-wide)',textTransform:'uppercase',
    ...tones[tone]
  }},children);
}
