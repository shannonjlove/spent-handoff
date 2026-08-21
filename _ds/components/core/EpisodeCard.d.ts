import React from 'react';
/** @startingPoint section="Components" subtitle="Episode thumbnail card for grids and rails" viewport="360x360" */
export interface EpisodeCardProps{
  title:string;
  subject:string;
  tag?:string;
  netWorth?:string;
  direction?:'up'|'down'|'flat';
  thumbnailColor?:string;
}
