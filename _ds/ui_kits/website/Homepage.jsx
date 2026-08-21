const episodes=[
{title:'Nicolas Cage',subject:'A $150M fortune, a $6.3M tax bill, and a Bahamas island sold to pay it off.',tag:'S1 · E01',netWorth:'$25 Million',direction:'up',thumbnailColor:'var(--ink-700)'},
{title:'Kim Basinger',subject:'A Georgia town bought for $20M, a bankruptcy, and one Oscar-caliber comeback.',tag:'S1 · E02',netWorth:'$15 Million',direction:'flat',thumbnailColor:'var(--ink-800)'},
{title:'Bill Cosby',subject:'Decades as America\u2019s favorite TV dad, and a fortune that outlasted the fall.',tag:'S1 · E03',netWorth:'$400 Million',direction:'up',thumbnailColor:'var(--ink-850)'},
{title:'Toni Braxton',subject:'Fifteen million records sold, thirty-three cents a copy, two bankruptcies.',tag:'S1 · E04',netWorth:'$10 Million',direction:'up',thumbnailColor:'var(--ink-700)'},
{title:'Elon Musk',subject:'A $44B purchase that halved in value \u2014 and a fortune that barely noticed.',tag:'S1 · E05',netWorth:'$171.5 Billion',direction:'up',thumbnailColor:'var(--ink-800)'},
{title:'Blockbuster',subject:'3,600 stores. One missed acquisition. Zero stores left.',tag:'S1 · E06',netWorth:'Bankrupt',direction:'down',thumbnailColor:'var(--ink-850)'}
];
function Homepage({onOpenEpisode}){
  const {Button,Tag,EpisodeCard}=window.SpentDesignSystem_8454db;
  return (
    <div style={{minHeight:'100vh',background:'var(--surface-page)'}}>
      <header style={{position:'sticky',top:0,zIndex:10,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'20px 48px',background:'rgba(10,11,13,0.7)',backdropFilter:'blur(var(--blur-glass))',borderBottom:'1px solid var(--border-subtle)'}}>
        <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:'var(--text-xl)',color:'var(--paper-100)',letterSpacing:'var(--tracking-tight)'}}>$PENT</div>
        <nav style={{display:'flex',gap:'32px',fontSize:'var(--text-sm)',color:'var(--text-secondary)'}}>
          <span>Episodes</span><span>About</span><span>Watch on YouTube</span>
        </nav>
        <Button variant="secondary" size="sm">Subscribe</Button>
      </header>

      <section style={{position:'relative',height:'640px',overflow:'hidden',display:'flex',alignItems:'center'}}>
        <video autoPlay loop muted playsInline src="../../assets/video/hero-ice-mountains-sunset.mp4" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'brightness(0.55) saturate(1.1)'}}/>
        <div style={{position:'relative',padding:'0 48px',maxWidth:'760px'}}>
          <Tag tone="gold">A Documentary Series</Tag>
          <h1 style={{fontFamily:'var(--font-display)',fontSize:'80px',color:'var(--paper-100)',margin:'16px 0',lineHeight:'var(--leading-tight)',textAlign:'justify'}}>NUMBER$<br/>DON'T LIE</h1>
          <p style={{fontSize:'var(--text-lg)',color:'var(--paper-200)',maxWidth:'560px',marginBottom:'28px',textAlign:'center',fontFamily:'Poppins',textTransform:'uppercase'}}>SPENT traces the money behind the world's most famous rises and falls — and the number that's left when the cameras stop rolling.</p>
          <div style={{display:'flex',gap:'14px'}}>
            <Button variant="primary" size="lg" style={{textTransform:'uppercase',fontSize:'18px'}}>Watch the Trailer</Button>
            <Button variant="ghost" size="lg" style={{textTransform:'uppercase'}}>$EE ALL EPI$ODE$</Button>
          </div>
        </div>
      </section>

      <section style={{padding:'72px 48px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:'28px'}}>
          <h2 style={{fontSize:'var(--text-3xl)',color:'var(--paper-100)'}}>Latest Episodes</h2>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'var(--text-xs)',color:'var(--text-muted)',letterSpacing:'var(--tracking-wide)'}}>SEASON 1</span>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'24px'}}>
          {episodes.map(ep=>(
            <div key={ep.title} onClick={()=>onOpenEpisode(ep)} style={{cursor:'pointer'}}>
              <EpisodeCard {...ep}/>
            </div>
          ))}
        </div>
      </section>

      <footer style={{padding:'40px 48px',borderTop:'1px solid var(--border-subtle)',display:'flex',justifyContent:'space-between',color:'var(--text-muted)',fontSize:'var(--text-sm)'}}>
        <span>\u00A9 2026 SPENT</span>
        <span>SpentTV.com</span>
      </footer>
    </div>
  );
}
window.Homepage=Homepage;
