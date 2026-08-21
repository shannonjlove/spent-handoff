import React from 'react';
export function EpisodeCard({title,subject,tag,netWorth,direction='flat',thumbnailColor='var(--ink-700)'}){
  return React.createElement('div',{style:{
    background:'var(--surface-card)',borderRadius:'var(--radius-lg)',overflow:'hidden',boxShadow:'var(--shadow-card)',
    border:'1px solid var(--border-subtle)',width:'280px',fontFamily:'var(--font-body)'
  }},
    React.createElement('div',{style:{height:'160px',background:thumbnailColor,backgroundImage:'linear-gradient(135deg,rgba(201,146,47,0.25),rgba(10,11,13,0.4))'}}),
    React.createElement('div',{style:{padding:'var(--space-4)',display:'flex',flexDirection:'column',gap:'var(--space-2)'}},
      tag&&React.createElement('span',{style:{fontFamily:'var(--font-mono)',fontSize:'var(--text-xs)',color:'var(--gold-300)',letterSpacing:'var(--tracking-wide)',textTransform:'uppercase'}},tag),
      React.createElement('h4',{style:{fontSize:'var(--text-xl)',color:'var(--text-primary)'}},title),
      React.createElement('p',{style:{fontSize:'var(--text-sm)',color:'var(--text-muted)'}},subject),
      netWorth&&React.createElement('div',{style:{marginTop:'var(--space-2)',fontFamily:'var(--font-mono)',fontSize:'var(--text-lg)',color:direction==='up'?'var(--signal-gain)':direction==='down'?'var(--signal-loss)':'var(--text-secondary)'}},netWorth)
    )
  );
}
