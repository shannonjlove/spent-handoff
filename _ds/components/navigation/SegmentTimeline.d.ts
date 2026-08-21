import React from 'react';
/** @startingPoint section="Components" subtitle="Five-act episode structure nav, clickable" viewport="700x90" */
export interface SegmentTimelineProps{
  active?:number;
  onSelect?:(index:number)=>void;
}
