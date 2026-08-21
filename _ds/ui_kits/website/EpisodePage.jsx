function EpisodePage({episode,onBack}){
  const {Button,Tag,NetWorthBadge,SegmentTimeline}=window.SpentDesignSystem_8454db;
  const [active,setActive]=React.useState(0);
  const segments=[
    {title:'Cold Open',body:'What\u2019s at stake, foreshadowed \u2014 the lowest moment, before we know how we got there.'},
    {title:'The Beginning',body:'Where it started: the setting, the players, and the dreams that set everything in motion.'},
    {title:'Fame & Fortune',body:'The deals, the decisions, and the historical events that propelled the climb.'},
    {title:'Downfall & Disaster',body:'A deep dive into the setbacks and adversity \u2014 the choices that led to the fall.'},
    {title:'Where They Are Today',body:'A candid look at the present \u2014 and the number that tells the rest of the story.'}
  ];
  return (
    <div style={{minHeight:'100vh',background:'var(--surface-page)'}}>
      <header style={{display:'flex',alignItems:'center',gap:'20px',padding:'20px 48px',borderBottom:'1px solid var(--border-subtle)'}}>
        <Button variant="ghost" size="sm" onClick={onBack}>\u2190 Back</Button>
        <div style={{fontFamily:'var(--font-display)',fontWeight:700,color:'var(--paper-100)'}}>SPENT</div>
      </header>

      <section style={{padding:'56px 48px',display:'flex',gap:'48px'}}>
        <div style={{flex:'0 0 320px',height:'320px',borderRadius:'var(--radius-lg)',background:episode.thumbnailColor||'var(--ink-700)',backgroundImage:'linear-gradient(135deg,rgba(201,146,47,0.25),rgba(10,11,13,0.5))',boxShadow:'var(--shadow-elevated)'}}/>
        <div style={{flex:1}}>
          <Tag tone="gold">{episode.tag}</Tag>
          <h1 style={{fontFamily:'var(--font-display)',fontSize:'var(--text-5xl)',color:'var(--paper-100)',margin:'14px 0'}}>{episode.title}</h1>
          <p style={{fontSize:'var(--text-lg)',color:'var(--text-secondary)',maxWidth:'560px',marginBottom:'24px'}}>{episode.subject}</p>
          <NetWorthBadge amount={episode.netWorth} direction={episode.direction} caption="Current Net Worth"/>
        </div>
      </section>

      <section style={{padding:'0 48px 64px'}}>
        <SegmentTimeline active={active} onSelect={setActive}/>
        <div style={{marginTop:'24px',padding:'32px',background:'var(--surface-card)',borderRadius:'var(--radius-lg)',border:'1px solid var(--border-subtle)'}}>
          <h3 style={{fontSize:'var(--text-2xl)',color:'var(--paper-100)',marginBottom:'12px'}}>{segments[active].title}</h3>
          <p style={{fontSize:'var(--text-base)',color:'var(--text-secondary)',maxWidth:'640px'}}>{segments[active].body}</p>
        </div>
      </section>
    </div>
  );
}
window.EpisodePage=EpisodePage;
