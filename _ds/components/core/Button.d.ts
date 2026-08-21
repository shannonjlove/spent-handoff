import React from 'react';
/** @startingPoint section="Components" subtitle="Primary CTA button in gold, secondary and ghost variants" viewport="700x160" */
export interface ButtonProps{
  variant?:'primary'|'secondary'|'ghost';
  size?:'sm'|'md'|'lg';
  disabled?:boolean;
  children:React.ReactNode;
  onClick?:()=>void;
  style?:React.CSSProperties;
}
