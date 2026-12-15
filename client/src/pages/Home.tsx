// Prophet Joseph Atarah Studio: recording, rehearsals, and live music in Accra.
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  AudioLines,
  ChevronRight,
  CirclePlay,
  Headphones,
  Menu,
  MessageCircle,
  Mic2,
  Music2,
  Radio,
  Settings2,
  Sparkles,
  Timer,
  X,
} from "lucide-react";

const YOUTUBE = "https://www.youtube.com/@prophetatarahtv";
const WHATSAPP = "https://wa.me/233502528690";

const featuredClips = [
  { title: "Increase", year: "2025", videoId: "Wi-AOdaakk8" },
  { title: "Believe", year: "2024", videoId: "amRFWWUmGZY" },
];

const services = [
  { icon: Music2, number: "01", title: "Band Rehearsals", copy: "A dedicated space for musicians to prepare, play together, and refine their sound.", art: "/assets/service-rehearsal.svg" },
  { icon: Mic2, number: "02", title: "Live Recordings", copy: "Capture the energy of a live performance with a professional recording setup.", art: "/assets/service-live-recording.svg" },
  { icon: AudioLines, number: "03", title: "Music Sessions", copy: "Bring your music project to a studio built for focused creative work.", art: "/assets/service-music-session.svg" },
  { icon: Settings2, number: "04", title: "Gospel Music", copy: "A welcoming home for gospel artists, worship teams, and faith-led music.", art: "/assets/service-gospel.svg" },
  { icon: Radio, number: "05", title: "Artist Sessions", copy: "The studio is open to musicians and performers across every genre.", art: "/assets/service-artist.svg" },
  { icon: Headphones, number: "06", title: "Recording Space", copy: "Work in a purpose-built studio for rehearsals and live music recording.", art: "/assets/service-studio.svg" },
];

const tracks = [
  { title: "Increase", type: "Official music video", time: "2025", video: "https://www.youtube.com/watch?v=Wi-AOdaakk8", bars: [3, 7, 5, 9, 4, 8, 6, 10, 5, 7, 3, 8, 6, 9, 4, 7, 5, 8, 3, 6] },
  { title: "Believe", type: "Official music video", time: "2024", video: "https://www.youtube.com/watch?v=amRFWWUmGZY", bars: [6, 9, 4, 7, 10, 6, 8, 5, 9, 3, 7, 10, 5, 8, 4, 9, 6, 7, 3, 8] },
  { title: "Prophet Atarah TV", type: "Studio & music channel", time: "YouTube", video: YOUTUBE, bars: [4, 5, 8, 3, 6, 9, 5, 7, 4, 8, 6, 5, 9, 3, 7, 5, 8, 4, 6, 9] },
];

function SignalRule({ light = false }: { light?: boolean }) {
  return <div className={`signal-rule ${light ? "signal-rule-light" : ""}`}><span /><i /></div>;
}

function TrackCard({ track }: { track: (typeof tracks)[number] }) {
  return (
    <article className="track-card">
      <a className="track-play" href={track.video} target="_blank" rel="noreferrer" aria-label={`Watch ${track.title} on YouTube`}><CirclePlay size={25} strokeWidth={1.5} /></a>
      <div className="track-main"><div className="track-topline"><span>{track.type}</span><span>{track.time}</span></div><h3>{track.title}</h3><div className="waveform" aria-hidden="true">{track.bars.map((bar, i) => <span key={i} style={{ height: `${bar * 7}%` }} />)}</div></div>
      <a className="track-arrow" href={track.video} target="_blank" rel="noreferrer" aria-label={`Open ${track.title}`}><ArrowUpRight size={18} /></a>
    </article>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const visualAssets = [
      "/assets/so-high-hero.jpg",
      "/assets/so-high-rehearsal.jpg",
      "/assets/so-high-console.jpg",
      "/assets/so-high-voicebooth.jpg",
      "/assets/pja-studio-logo.jpg",
    ];
    let active = true;
    Promise.all(visualAssets.map((src) => new Promise<void>((resolve) => {
      const image = new Image();
      image.onload = () => resolve();
      image.onerror = () => resolve();
      image.src = src;
    }))).then(() => {
      if (active) window.setTimeout(() => setIsLoading(false), 220);
    });
    return () => { active = false; };
  }, []);

  const navTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  if (isLoading) {
    return <div className="site-loader" role="status" aria-live="polite"><div className="loader-mark"><img src="/assets/pja-studio-logo.jpg" alt="" /><span /></div><p>Prophet Joseph Atarah Studio</p><small>Recording · Rehearsals · Live music</small></div>;
  }

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <button className="brand-lockup" onClick={() => navTo("#home")} aria-label="Back to top">
          <img src="/assets/pja-studio-logo.jpg" alt="Prophet Joseph Atarah Studio" />
          <span><b>PROPHET JOSEPH ATARAH</b><small>STUDIO</small></span>
        </button>
        <div className="header-actions">
          <a className="quick-contact whatsapp" href={YOUTUBE} target="_blank" rel="noreferrer" aria-label="Visit Prophet Atarah TV on YouTube"><CirclePlay size={16} /></a>
          <button className="menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
        {menuOpen && <nav className="menu-panel">
          <span className="menu-kicker">PJA STUDIO / 00</span>
          {[['#home','Home'],['#services','Services'],['#our-work','Music'],['#about','The Studio'],['#rates','Sessions'],['#rehearsal','Rehearsal Space'],['#contact','Contact']].map(([id,label]) => <button key={id} onClick={() => navTo(id)}>{label}<ChevronRight size={18} /></button>)}
          <a className="menu-book" href={YOUTUBE} target="_blank" rel="noreferrer">Visit our YouTube channel <ArrowUpRight size={18} /></a>
        </nav>}
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <div className="hero-content container">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-gold"><span>PJA STUDIO / 01</span> RECORD. REHEARSE. PERFORM.</p>
              <h1>Make music.<br /><em>Make it live.</em></h1>
              <p className="hero-subtitle">A recording and rehearsal studio by Prophet Joseph Atarah.</p>
              <div className="hero-ctas"><a className="btn btn-green" href={YOUTUBE} target="_blank" rel="noreferrer">Discover Prophet Atarah TV <ArrowUpRight size={18} /></a><button className="text-link" onClick={() => navTo("#services")}>Explore the studio <ArrowDown size={16} /></button></div>
            </div>
            <div className="hero-side-note"><span className="vertical-label">PROPHET JOSEPH ATARAH / GHANA</span><span className="hero-line" /></div>
          </div>
          <div className="hero-bottom container"><span>Rehearsals / live recordings / all music genres</span><span>ACCRA · GHANA</span></div>
        </section>

        <section className="clips-section section-light" aria-labelledby="clips-title">
          <div className="container">
            <div className="section-intro clips-intro">
              <div><p className="eyebrow eyebrow-red">WATCH / 02</p><h2 id="clips-title">Music in<br /><span>motion.</span></h2></div>
              <p className="intro-copy">Watch music videos from Prophet Joseph Atarah, playing here automatically with sound muted.</p>
            </div>
            <div className="clips-grid" role="region" aria-label="Featured YouTube clips">
              {featuredClips.map((clip) => (
                <article className="clip-card" key={clip.videoId}>
                  <div className="clip-frame">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${clip.videoId}?autoplay=1&mute=1&loop=1&playlist=${clip.videoId}&playsinline=1&rel=0`}
                      title={`${clip.title} — Prophet Joseph Atarah`}
                      allow="autoplay; encrypted-media; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <div className="clip-caption"><span>OFFICIAL MUSIC VIDEO / {clip.year}</span><h3>{clip.title}</h3></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="services-section section-light">
          <div className="container services-wrap">
            <div className="section-intro split-intro"><div><p className="eyebrow eyebrow-red">THE STUDIO / 03</p><h2>Where music<br /><span>comes alive.</span></h2></div><p className="intro-copy">Created by Prophet Joseph Atarah, the studio welcomes musicians of every genre for rehearsals and live recordings.</p></div>
            <div className="service-grid">{services.map((service) => { const Icon = service.icon; return <article className="service-card" key={service.number}><img className="service-card-art" src={service.art} alt="" aria-hidden="true" loading="lazy" /><div className="service-card-head"><span className="service-number">{service.number}</span><Icon size={27} strokeWidth={1.5} /></div><h3>{service.title}</h3><p>{service.copy}</p><span className="service-link">Learn more <ArrowUpRight size={15} /></span></article>; })}</div>
            <div id="rates" className="pricing-block"><div className="pricing-heading"><p className="eyebrow eyebrow-red">SESSIONS / 03B</p><h3>Make room<br /><span>for music.</span></h3><p>The studio welcomes musicians of every genre for rehearsals and live recordings. Visit Prophet Atarah TV for music and studio updates.</p></div><div className="pricing-cards"><article className="price-card"><span className="price-index">01 / MUSIC</span><strong>Live recording</strong><p>Capture live music in a dedicated recording studio.</p><a href={YOUTUBE} target="_blank" rel="noreferrer">Visit YouTube <ArrowUpRight size={15} /></a></article><article className="price-card price-card-featured"><span className="price-index">02 / REHEARSAL</span><strong>Band rehearsal</strong><p>Prepare and play together in a room made for music.</p><a href={YOUTUBE} target="_blank" rel="noreferrer">Visit YouTube <ArrowUpRight size={15} /></a></article><article className="price-card"><span className="price-index">03 / ARTISTS</span><strong>All genres</strong><p>A welcoming space for musicians across every genre.</p><a href={YOUTUBE} target="_blank" rel="noreferrer">Connect with us <ArrowUpRight size={15} /></a></article></div></div>
          </div>
        </section>

        <section id="our-work" className="work-section section-dark">
          <div className="container work-wrap"><div className="section-intro work-intro"><div><p className="eyebrow eyebrow-red">MUSIC / 04</p><h2>From the<br /><span>studio.</span></h2></div><p className="intro-copy">Watch official music videos and discover more from Prophet Joseph Atarah on YouTube.</p></div><SignalRule light /><div className="tracks-list">{tracks.map((track) => <TrackCard key={track.title} track={track} />)}</div><div className="work-footer"><span>REHEARSALS / LIVE RECORDINGS / ALL GENRES</span><a className="meter-dots" href={YOUTUBE} target="_blank" rel="noreferrer">● ● ●</a></div></div>
        </section>

        <section id="rehearsal" className="rehearsal-section section-navy"><div className="rehearsal-image" /><div className="rehearsal-content container"><div className="rehearsal-copy"><p className="eyebrow eyebrow-gold">THE ROOM / 05</p><h2>Bring your band.<br /><em>Play live.</em></h2><p>Prepare your music in a dedicated studio for rehearsals and live recordings. The room welcomes musicians across every genre.</p><div className="equipment-row"><span><Music2 size={17} /> Rehearsals</span><span><AudioLines size={17} /> Live recording</span><span><Headphones size={17} /> All genres</span></div><a className="btn btn-red" href={YOUTUBE} target="_blank" rel="noreferrer">Connect with the studio <ArrowUpRight size={18} /></a></div><div className="rate-card"><span className="rate-label">PJA STUDIO / ACCRA</span><strong>Session details</strong><small>For availability and session information, visit Prophet Atarah TV.</small><a href={YOUTUBE} target="_blank" rel="noreferrer">Visit YouTube <ArrowUpRight size={15} /></a></div></div></section>

        <section id="about" className="about-section"><div className="about-image" /><div className="about-content container"><div className="about-stamp"><img src="/assets/pja-studio-logo.jpg" alt="Prophet Joseph Atarah Studio" /></div><div className="about-copy"><p className="eyebrow eyebrow-red">ABOUT / 06</p><h2>Music for<br /><em>every voice.</em></h2><p>Prophet Joseph Atarah Studio is a space for rehearsals and live recordings. Launched by Ghanaian prophet and musician Joseph Atarah, it welcomes musicians across every genre.</p><a className="btn btn-green" href={YOUTUBE} target="_blank" rel="noreferrer">Discover Prophet Atarah TV <ArrowUpRight size={18} /></a></div></div></section>

        <section className="proof-section section-light"><div className="container proof-wrap"><div className="proof-header"><p className="eyebrow eyebrow-red">OUR APPROACH / 07</p><h2>Made for<br /><span>music makers.</span></h2></div><div className="proof-grid"><div className="proof-card"><Timer size={25} /><strong>A space to rehearse</strong><p>Bring musicians together and prepare for a performance.</p></div><div className="proof-card"><Sparkles size={25} /><strong>Live recording</strong><p>Record live music in a purpose-built studio setting.</p></div><div className="proof-card"><Headphones size={25} /><strong>Open to all genres</strong><p>A studio launched for Prophet Atarah and open to every musician.</p></div></div><div className="proof-note"><span>Prophet Joseph Atarah Studio</span><p>Based in Accra, Ghana. Explore the music and studio channel on YouTube.</p></div></div></section>

        <section className="gallery-section"><div className="container"><div className="section-intro gallery-intro"><div><p className="eyebrow eyebrow-gold">PJA STUDIO / 08</p><h2>Music in<br /><span>the making.</span></h2></div><p className="intro-copy">Discover Prophet Joseph Atarah’s music, performances, and studio stories on the official YouTube channel.</p></div><div className="gallery-grid"><figure className="gallery-large"><img src="/assets/so-high-console.jpg" alt="Recording console in a music studio" /><figcaption>01 / Recording room</figcaption></figure><figure><img src="/assets/so-high-rehearsal.jpg" alt="Musicians rehearsing together" /><figcaption>02 / Rehearsal room</figcaption></figure><figure><img src="/assets/so-high-voicebooth.jpg" alt="Microphone ready for a recording session" /><figcaption>03 / Live music</figcaption></figure><figure className="gallery-sign"><img src="/assets/pja-studio-logo.jpg" alt="Prophet Joseph Atarah Studio" /><figcaption>04 / PJA Studio</figcaption></figure></div></div></section>

        <section id="contact" className="final-cta section-red"><div className="container final-cta-inner"><div><p className="eyebrow eyebrow-gold">CONNECT / 09</p><h2>Let’s make<br /><em>music.</em></h2></div><div className="final-actions"><p>For studio updates, music, and more information, connect with Prophet Atarah TV on YouTube.</p><a className="btn btn-dark" href={YOUTUBE} target="_blank" rel="noreferrer">Discover Prophet Atarah TV <ArrowUpRight size={18} /></a><a className="btn btn-outline-light" href="https://www.youtube.com/@prophetatarahtv?sub_confirmation=1" target="_blank" rel="noreferrer">Subscribe <CirclePlay size={18} /></a></div></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-top"><div className="footer-brand"><img src="/assets/pja-studio-logo.jpg" alt="Prophet Joseph Atarah Studio" /><div><b>PROPHET JOSEPH ATARAH</b><span>STUDIO</span></div></div><div className="footer-columns"><div><span className="footer-label">CONTACT</span><a href={YOUTUBE} target="_blank" rel="noreferrer">Prophet Atarah TV</a><a href={YOUTUBE} target="_blank" rel="noreferrer">YouTube channel</a></div><div><span className="footer-label">LOCATION</span><span>Accra, Ghana</span></div><div><span className="footer-label">FOLLOW</span><div className="socials"><a href={YOUTUBE} target="_blank" rel="noreferrer" aria-label="YouTube"><CirclePlay size={17} /></a></div></div></div></div><div className="container footer-bottom"><span>© 2026 Prophet Joseph Atarah Studio. All rights reserved.</span><span>REHEARSALS / LIVE RECORDINGS / ALL GENRES</span><button onClick={() => navTo("#home")} aria-label="Back to top"><ArrowUp size={17} /></button></div></footer>
      <a className="floating-book" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat with the studio on WhatsApp"><span className="chat-pulse" /><MessageCircle size={18} /><span><b>Chat on WhatsApp</b><small>Contact the studio</small></span><ArrowUpRight size={17} /></a>
    </div>
  );
}
