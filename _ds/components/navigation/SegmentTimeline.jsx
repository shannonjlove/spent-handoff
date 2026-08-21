import React from 'react';
const SEGMENTS=[
  {label:'Cold Open',color:'var(--warmgray-500)'},
  {label:'The Beginning',color:'var(--ice-400)'},
  {label:'Fame & Fortune',color:'var(--gain-500)'},
  {label:'Downfall & Disaster',color:'var(--loss-500)'},
  {label:'Where They Are Today',color:'var(--gold-500)'}
];
export function SegmentTimeline({active=0,onSelect}){
  return React.createElement('div',{style:{display:'flex',gap:'6px',fontFamily:'var(--font-mono)'}},
    SEGMENTS.map((s,i)=>React.createElement('button',{
      key:s.label,onClick:()=>onSelect&&onSelect(i),
      style:{
        flex:1,padding:'10px 8px',textAlign:'left',cursor:'pointer',
        background:i===active?'var(--surface-elevated)':'var(--surface-card)',
        border:'none',borderTop:`2px solid ${s.color}`,
        color:i===active?'var(--paper-100)':'var(--text-muted)',
        fontSize:'var(--text-xs)',letterSpacing:'var(--tracking-wide)'
      }
    },s.label))
  );
}
