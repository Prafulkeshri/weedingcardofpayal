import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown, CalendarDays, Clock3, MapPin, Music2, Volume2, VolumeX,
  Heart, Sparkles, Flower2, Send, Navigation, CheckCircle2, Pause, Play
} from "lucide-react";

const RSVP_NUMBERS = [
  { name: "Savita Devi", phone: "7004246476" },
  { name: "Pappu Keshri", phone: "7739819034" },
  { name: "Praful Kumar", phone: "6376289909" },
];

const EVENTS = [
  {
    id: "haldi",
    title: "Haldi",
    subtitle: "A splash of sunshine",
    date: "Tuesday, 20 April 2027",
    start: "6:00 PM onwards",
    attire: "Yellow shades",
    venue: "Sapna Cinema, inside Wood Mill, in front of HDFC Bank, Ara",
    map: "https://www.google.com/maps/search/?api=1&query=Sapna+Cinema+Inside+Wood+Mill+Infront+of+HDFC+Bank+Ara",
    tone: "yellow",
    icon: "☼",
  },
  {
    id: "sangeet",
    title: "Golden Glow Night",
    subtitle: "Mehendi & Sangeet",
    date: "Wednesday, 21 April 2027",
    start: "8:00 PM onwards · Followed by dinner",
    attire: "Shades of green",
    venue: "Sapna Cinema, inside Wood Mill, in front of HDFC Bank, Ara",
    map: "https://www.google.com/maps/search/?api=1&query=Sapna+Cinema+Inside+Wood+Mill+Infront+of+HDFC+Bank+Ara",
    tone: "green",
    icon: "✧",
  },
  {
    id: "wedding",
    title: "Jaimala & Phere",
    subtitle: "The beginning of forever",
    date: "Thursday, 22 April 2027",
    start: "Jaimala · 9:30 PM",
    secondTime: "Phere · 1:00 AM (early Friday, 23 April)",
    attire: "Traditional",
    venue: "Shri Maina Sundar Bhawan, near NS Mall, in front of Axis Bank, Sheoganj Jail Road, Ara",
    map: "https://www.google.com/maps/search/?api=1&query=Shri+Maina+Sundar+Bhawan+Near+NS+Mall+Axis+Bank+Sheoganj+Jail+Road+Ara",
    tone: "red",
    icon: "♡",
  },
];

function OrnamentalDivider() {
  return <div className="ornament-divider" aria-hidden="true"><span>❧</span><i /></div>;
}

function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [rsvp, setRsvp] = useState("Yes, I’ll be there");
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState("2");
  const [message, setMessage] = useState("");
  const audioRef = useRef(null);

  const weddingDate = useMemo(() => new Date("2027-04-22T21:30:00+05:30"), []);
  const [countdown, setCountdown] = useState({ days: "--", hours: "--", minutes: "--", seconds: "--" });

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, weddingDate.getTime() - Date.now());
      setCountdown({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [weddingDate]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      try {
        await audio.play();
        setMusicOn(true);
      } catch {
        setMessage("Please add your MP3 file at public/music/wedding-instrumental.mp3 first.");
      }
    }
  };

  const sendRsvp = (event) => {
    event.preventDefault();
    const text = `Wedding RSVP – Payal & Sanjay%0AName: ${encodeURIComponent(guestName)}%0AAttendance: ${encodeURIComponent(rsvp)}%0ANumber of guests: ${encodeURIComponent(guestCount)}%0AMessage: ${encodeURIComponent(message || "No additional message")}`;
    const phone = RSVP_NUMBERS[2].phone;
    window.open(`https://wa.me/91${phone}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const shareInvite = async () => {
    const data = { title: "Payal & Sanjay Wedding", text: "You are warmly invited to celebrate the wedding of Payal and Sanjay Keshri.", url: window.location.href };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* user cancelled */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      alert("Invitation link copied.");
    }
  };

  return (
    <div className="site-shell">
      <audio ref={audioRef} src="/music/wedding-instrumental.mp3" loop preload="none" />
      <button className="music-toggle" onClick={toggleMusic} aria-label={musicOn ? "Pause music" : "Play music"}>
        {musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        <span>{musicOn ? "Music on" : "Play music"}</span>
      </button>

      {!opened && (
        <section className="intro-screen">
          <div className="intro-flower flower-left">✿</div>
          <div className="intro-flower flower-right">✿</div>
          <div className="envelope-wrap">
            <div className="top-kicker">With the blessings of our families</div>
            <div className="envelope">
              <div className="envelope-paper">
                <div className="monogram">P <span>&</span> S</div>
                <div className="envelope-names">Payal <small>&</small> Sanjay</div>
                <div className="envelope-caption">Wedding Invitation</div>
              </div>
              <div className="envelope-flap" />
              <div className="wax-seal">P<span>✦</span>S</div>
            </div>
            <p className="intro-instruction">A celebration of love, family & forever</p>
            <button className="gold-button open-button" onClick={() => setOpened(true)}>
              <Heart size={16} fill="currentColor" /> Open Invitation
            </button>
          </div>
          <div className="intro-bottom">Scroll into a celebration of togetherness</div>
        </section>
      )}

      <main className={opened ? "invitation invitation-visible" : "invitation invitation-hidden"}>
        <section className="hero section-frame" id="home">
          <div className="hero-lantern lantern-one">✧</div>
          <div className="hero-lantern lantern-two">✧</div>
          <div className="hero-content">
            <div className="small-caps">॥ श्री गणेशाय नमः ॥</div>
            <div className="ganesha-symbol">ॐ</div>
            <p className="invited-line">Together with their families</p>
            <p className="family-invite">Smt. Savita Devi & Shri Pappu Keshri<br />request the pleasure of your company<br />and blessings on the auspicious occasion of the wedding of their daughter</p>
            <h1>Payal <span>&</span> Sanjay</h1>
            <p className="couple-subtitle">Keshri</p>
            <OrnamentalDivider />
            <p className="hero-date">22 <span>•</span> 04 <span>•</span> 2027</p>
            <p className="hero-note">Two hearts, one beautiful journey</p>
            <a className="scroll-cue" href="#couple"><ArrowDown size={18} /> Discover the celebration</a>
          </div>
        </section>

        <section className="couple-section content-section" id="couple">
          <div className="section-heading">
            <span className="eyebrow">The blessed couple</span>
            <h2>A story of <em>togetherness</em></h2>
            <OrnamentalDivider />
          </div>
          <div className="couple-card">
            <div className="photo-frame">
              <img src="/images/couple.webp" alt="Payal and Sanjay together" />
              <span className="photo-corner top-left">✿</span><span className="photo-corner bottom-right">✿</span>
            </div>
            <div className="couple-copy">
              <p className="script-label">The bride</p>
              <h3>Payal</h3>
              <p>Daughter of<br /><strong>Smt. Savita Devi & Shri Pappu Keshri</strong></p>
              <p className="grandparents">Granddaughter of Late Shri Bhola Nath Keshri & Late Smt. Moti Devi</p>
              <div className="heart-separator">♡</div>
              <p className="script-label">The groom</p>
              <h3>Sanjay Keshri</h3>
              <p>Son of<br /><strong>Shri Askant Prasad Keshri & Smt. Ranju Devi</strong></p>
              <p className="grandparents">Grandson of Shri Bhuvaneshwar Prasad Keshri & Smt. Shiv Dhulari Devi</p>
            </div>
          </div>
        </section>

        <section className="countdown-section">
          <div className="countdown-inner">
            <span className="eyebrow light">Counting down to forever</span>
            <h2>The celebration begins in</h2>
            <div className="countdown-grid">
              {Object.entries(countdown).map(([unit, value]) => (
                <div className="countdown-cell" key={unit}><strong>{String(value).padStart(2, "0")}</strong><span>{unit}</span></div>
              ))}
            </div>
            <p>Thursday, 22 April 2027 · Jaimala at 9:30 PM</p>
          </div>
        </section>

        <section className="events-section content-section" id="events">
          <div className="section-heading">
            <span className="eyebrow">The wedding festivities</span>
            <h2>Days filled with <em>joy</em></h2>
            <OrnamentalDivider />
            <p className="section-intro">Your presence will make every moment more special. Join us for these celebrations.</p>
          </div>
          <div className="event-list">
            {EVENTS.map((event, index) => (
              <article className={`event-card ${event.tone}`} key={event.id}>
                <div className="event-number">0{index + 1}</div>
                <div className="event-icon">{event.icon}</div>
                <div className="event-main">
                  <span className="event-subtitle">{event.subtitle}</span>
                  <h3>{event.title}</h3>
                  <div className="event-meta"><CalendarDays size={16} />{event.date}</div>
                  <div className="event-meta"><Clock3 size={16} />{event.start}</div>
                  {event.secondTime && <div className="event-meta"><Clock3 size={16} />{event.secondTime}</div>}
                  <div className="event-meta"><Sparkles size={16} />Attire: {event.attire}</div>
                  <div className="event-venue"><MapPin size={17} /><span>{event.venue}</span></div>
                  <a className="map-link" href={event.map} target="_blank" rel="noreferrer"><Navigation size={15} /> Get directions</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery-section content-section">
          <div className="section-heading">
            <span className="eyebrow">A little glimpse</span>
            <h2>Love in every <em>detail</em></h2>
            <OrnamentalDivider />
          </div>
          <div className="reference-gallery">
            <img src="/images/card-main.webp" alt="Traditional wedding invitation reference" />
            <img src="/images/card-floral.webp" alt="Floral wedding invitation design reference" />
            <img src="/images/card-ganesha.webp" alt="Ganesha wedding invitation design reference" />
          </div>
        </section>

        <section className="rsvp-section" id="rsvp">
          <div className="rsvp-panel">
            <span className="eyebrow light">Your blessings mean the world</span>
            <h2>Will you join us?</h2>
            <p>Please let us know. We cannot wait to celebrate together.</p>
            <form onSubmit={sendRsvp} className="rsvp-form">
              <label>Your name<input value={guestName} onChange={e => setGuestName(e.target.value)} required placeholder="Enter your name" /></label>
              <label>Will you attend?
                <select value={rsvp} onChange={e => setRsvp(e.target.value)}>
                  <option>Yes, I’ll be there</option>
                  <option>Sorry, I can’t make it</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label>Number of guests
                <select value={guestCount} onChange={e => setGuestCount(e.target.value)}>
                  {["1","2","3","4","5","6","7","8","9","10"].map(n => <option key={n}>{n}</option>)}
                </select>
              </label>
              <label>Message (optional)<textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Send your wishes..." rows="3" /></label>
              <button className="gold-button submit-button" type="submit"><Send size={16} /> Send RSVP on WhatsApp</button>
              <small>RSVP opens WhatsApp and sends your response to Praful Kumar.</small>
            </form>
          </div>
        </section>

        <section className="family-section content-section">
          <div className="section-heading">
            <span className="eyebrow">With warm regards</span>
            <h2>Our <em>families</em></h2>
            <OrnamentalDivider />
          </div>
          <div className="family-grid">
            <div><Flower2 /><h3>Keshri Family</h3><p>With best compliments from<br /><strong>Praful Kumar & Keshri Family</strong></p></div>
            <div><Flower2 /><h3>Nanihaal Pakah</h3><p><strong>Santosh Keshri & Keshri Family</strong></p></div>
          </div>
          <div className="contact-strip">
            {RSVP_NUMBERS.map(person => <a key={person.phone} href={`tel:+91${person.phone}`}><span>{person.name}</span><strong>{person.phone}</strong></a>)}
          </div>
        </section>

        <footer className="footer">
          <div className="footer-monogram">P <span>♡</span> S</div>
          <p>We look forward to celebrating with you.</p>
          <button className="share-button" onClick={shareInvite}>Share this invitation <Send size={15} /></button>
          <small>Made with love for Payal & Sanjay · April 2027</small>
        </footer>
      </main>
    </div>
  );
}

export default App;