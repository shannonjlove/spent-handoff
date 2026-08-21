import React from 'react';
/** @startingPoint section="Components" subtitle="Small pill label for segments, categories and states" viewport="700x120" */
export interface TagProps{
  tone?:'neutral'|'gold'|'gain'|'loss';
  children:React.ReactNode;
}
