import React from 'react';
const sizeMap={sm:{padding:'8px 16px',fontSize:'var(--text-sm)'},md:{padding:'12px 22px',fontSize:'var(--text-base)'},lg:{padding:'16px 30px',fontSize:'var(--text-lg)'}};
export function Button({variant='primary',size='md',disabled=false,children,onClick,style}){
  const base={fontFamily:'var(--font-body)',fontWeight:600,borderRadius:'var(--radius-md)',border:'1px solid transparent',cursor:disabled?'not-allowed':'pointer',opacity:disabled?0.45:1,transition:'background var(--duration-base) var(--ease-standard),color var(--duration-base) var(--ease-standard),border-color var(--duration-base) var(--ease-standard)',letterSpacing:'var(--tracking-normal)',...sizeMap[size]};
  const variants={
    primary:{background:'var(--accent-primary)',color:'var(--text-inverse)'},
    secondary:{background:'transparent',color:'var(--accent-primary)',borderColor:'var(--border-gold)'},
    ghost:{background:'transparent',color:'var(--text-primary)',borderColor:'transparent'}
  };
  const [hover,setHover]=React.useState(false);
  const hoverStyles={
    primary:{background:'var(--accent-primary-hover)'},
    secondary:{background:'rgba(201,146,47,0.1)'},
    ghost:{background:'var(--surface-card)'}
  };
  return React.createElement('button',{
    disabled,onClick,
    onMouseEnter:()=>setHover(true),onMouseLeave:()=>setHover(false),
    style:{...base,...variants[variant],...(hover&&!disabled?hoverStyles[variant]:{}),...style}
  },children);
}
