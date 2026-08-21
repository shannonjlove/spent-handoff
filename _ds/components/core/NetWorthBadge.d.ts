import React from 'react';
/** @startingPoint section="Components" subtitle="The dollar-figure reveal used to close every episode" viewport="700x160" */
export interface NetWorthBadgeProps{
  amount:string;
  direction?:'up'|'down'|'flat';
  caption?:string;
}
