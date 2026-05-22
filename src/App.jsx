import React, { useState, useEffect } from 'react';

// Images - Direct paths (no imports needed)
const museumImg = '/assets/museum.png';
const wingsImg = '/assets/wings.png';
const modernImg = '/assets/modern.png';
const uniqueImg = '/assets/unique.png';
const britishImg = '/assets/british.png';
const eventImg = '/assets/event.png';
const animalsImg = '/assets/animals.png';
const sikhImg = '/assets/sikh.png';
const islamicImg = '/assets/islamic.png';
const horseImg = '/assets/horse.png';
const mortiImg = '/assets/morti.png';

// Styles
const styles = {
  app: { fontFamily: 'Arial, sans-serif', backgroundColor: '#0a0a0a', color: '#fff', minHeight: '100vh' },
  navbar: { backgroundColor: '#1a1a1a', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', borderBottom: '2px solid #d4af37' },
  brand: { fontSize: '20px', fontWeight: 'bold', color: '#d4af37', cursor: 'pointer' },
  navBtn: { background: 'none', border: 'none', color: '#ccc', fontSize: '14px', cursor: 'pointer', padding: '8px 16px', borderRadius: '5px', transition: 'all 0.3s' },
  heroSection: { position: 'relative', height: '500px', backgroundImage: `url(${museumImg})`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' },
  heroOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)' },
  heroContent: { position: 'relative', zIndex: 1, textAlign: 'center' },
  heroTitle: { fontSize: '48px', color: '#d4af37', margin: 0 },
  heroSubtitle: { fontSize: '18px', color: '#fff' },
  btn: { backgroundColor: '#d4af37', color: '#000', border: 'none', padding: '12px 30px', fontSize: '16px', cursor: 'pointer', margin: '10px', borderRadius: '5px', fontWeight: 'bold' },
  btnOutline: { backgroundColor: 'transparent', color: '#d4af37', border: '2px solid #d4af37', padding: '12px 30px', fontSize: '16px', cursor: 'pointer', margin: '10px', borderRadius: '5px' },
  container: { maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' },
  card: { backgroundColor: '#1a1a1a', borderRadius: '10px', overflow: 'hidden', border: '1px solid #333', transition: 'transform 0.3s' },
  cardImage: { width: '100%', height: '200px', objectFit: 'cover' },
  cardContent: { padding: '20px' },
  cardTitle: { fontSize: '18px', margin: '0 0 10px 0', color: '#d4af37' },
  infoBar: { backgroundColor: '#1a1a1a', padding: '10px 20px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', borderBottom: '1px solid #333' },
  sectionTitle: { fontSize: '28px', textAlign: 'center', marginBottom: '30px', color: '#d4af37' }
};

// Navbar Component
function Navbar({ page, setPage, savedCount }) {
  const pages = ['home', 'halls', 'events', 'artifacts', 'tickets', 'vault'];
  return (
    <div style={styles.navbar}>
      <div style={styles.brand} onClick={() => setPage('home')}>🏛️ GRAND IMPERIAL MUSEUM</div>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {pages.map(p => (
          <button key={p} onClick={() => setPage(p)} style={{...styles.navBtn, ...(page === p ? { color: '#d4af37', borderBottom: '2px solid #d4af37' } : {})}}>
            {p === 'home' ? 'HOME' : p.toUpperCase()}
          </button>
        ))}
        <button style={styles.navBtn}>VAULT ({savedCount})</button>
      </div>
    </div>
  );
}

// Home Page
function Home({ setPage }) {
  const [time, setTime] = useState(new Date());
  const [visitors] = useState(2847);
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const halls = [
    { name: 'Prehistoric Tools', wing: 'Wing A', floor: 'Floor 1', img: wingsImg },
    { name: 'Mesopotamian Codices', wing: 'Wing B', floor: 'Floor 1', img: modernImg },
    { name: 'Hellenistic Sculpture', wing: 'Zenith Gallery', floor: 'Floor 2', img: uniqueImg }
  ];

  return (
    <div>
      <div style={styles.heroSection}>
        <div style={styles.heroOverlay}></div>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>THE GRAND IMPERIAL</h1>
          <p style={styles.heroSubtitle}>National Museum & Historical Sanctuary</p>
          <button onClick={() => setPage('halls')} style={styles.btn}>EXPLORE HALLS →</button>
          <button onClick={() => setPage('tickets')} style={styles.btnOutline}>BOOK TICKETS</button>
        </div>
      </div>
      
      <div style={styles.infoBar}>
        <span>🕐 {time.toLocaleTimeString()}</span>
        <span>👥 {visitors} visitors today</span>
        <span>🌤️ 22°C • London</span>
        <span>✅ OPEN NOW • 10AM–6PM</span>
      </div>
      
      <div style={styles.container}>
        <h2 style={styles.sectionTitle}>Current Exhibitions</h2>
        <div style={styles.grid}>
          {halls.map((hall, i) => (
            <div key={i} style={styles.card}>
              <img src={hall.img} alt={hall.name} style={styles.cardImage} />
              <div style={styles.cardContent}>
                <h3 style={styles.cardTitle}>{hall.name}</h3>
                <p>{hall.wing} • {hall.floor}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Halls Page
function MuseumHalls({ setPage }) {
  const halls = [
    { name: 'Hall 01: Prehistoric Tools', wing: 'Acre Wing A', floor: 'Floor 1', relics: 14, img: wingsImg },
    { name: 'Hall 02: Mesopotamian Codices', wing: 'Acre Wing B', floor: 'Floor 1', relics: 9, img: modernImg },
    { name: 'Hall 03: Hellenistic Sculpture', wing: 'Zenith Gallery', floor: 'Floor 2', relics: 12, img: uniqueImg },
    { name: 'Hall 04: Medieval Metallurgy', wing: 'Zenith Gallery', floor: 'Floor 3', relics: 20, img: britishImg }
  ];
  return (
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>Exhibition Chambers</h2>
      <div style={styles.grid}>
        {halls.map((hall, i) => (
          <div key={i} style={styles.card}>
            <img src={hall.img} alt={hall.name} style={styles.cardImage} />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>{hall.name}</h3>
              <p>{hall.wing} • {hall.floor}</p>
              <p>{hall.relics} Artifacts</p>
              <button onClick={() => setPage('artifacts')} style={styles.btnOutline}>View Artifacts →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Events Page
function MuseumEvents() {
  const events = [
    { title: 'Restoration Lab Workshop', date: 'May 28', time: '2:00 PM', host: 'Dr. Evelyn Vance', img: eventImg, status: 'Active' },
    { title: 'Cuneiform Decoding Seminar', date: 'June 4', time: '6:30 PM', host: 'Prof. Marcus Brody', img: animalsImg, status: 'Filling' },
    { title: 'Medieval Metallurgy Panels', date: 'June 11', time: '11:00 AM', host: 'Conservator Alistair', img: sikhImg, status: 'Reserved' },
    { title: 'Horse Culture Exhibition', date: 'June 18', time: '3:00 PM', host: 'Dr. Amara Singh', img: horseImg, status: 'Active' },
    { title: 'Mortuary Artifacts Talk', date: 'June 25', time: '12:00 PM', host: 'Prof. James Carter', img: mortiImg, status: 'Filling' }
  ];
  return (
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>Upcoming Events</h2>
      <div style={styles.grid}>
        {events.map((event, i) => (
          <div key={i} style={styles.card}>
            <img src={event.img} alt={event.title} style={styles.cardImage} />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>{event.title}</h3>
              <p>📅 {event.date} at {event.time}</p>
              <p>👨‍🏫 {event.host}</p>
              <span style={{ color: event.status === 'Active' ? '#4caf50' : '#ff9800' }}>● {event.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Artifacts Page
function ArtifactList({ savedVault, toggleSave }) {
  const artifacts = [
    { id: 1, name: 'Ancient Greek Sculpture', culture: 'Greek', period: 'Classical', image: uniqueImg },
    { id: 2, name: 'Egyptian Sarcophagus', culture: 'Egyptian', period: 'New Kingdom', image: mortiImg },
    { id: 3, name: 'Persian Ceremonial Vase', culture: 'Persian', period: 'Achaemenid', image: islamicImg },
    { id: 4, name: 'Roman Legionary Sword', culture: 'Roman', period: 'Imperial', image: britishImg },
    { id: 5, name: 'Sikh Manuscript', culture: 'Sikh', period: '18th Century', image: sikhImg },
    { id: 6, name: 'Mongol Horse Armor', culture: 'Mongol', period: '13th Century', image: horseImg }
  ];
  return (
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>Artifact Collection</h2>
      <div style={styles.grid}>
        {artifacts.map(artifact => {
          const isSaved = savedVault.some(item => item.id === artifact.id);
          return (
            <div key={artifact.id} style={styles.card}>
              <img src={artifact.image} alt={artifact.name} style={styles.cardImage} />
              <div style={styles.cardContent}>
                <h3 style={styles.cardTitle}>{artifact.name}</h3>
                <p>{artifact.culture} | {artifact.period}</p>
                <button onClick={() => toggleSave(artifact)} style={isSaved ? { ...styles.btn, backgroundColor: '#555' } : styles.btnOutline}>
                  {isSaved ? '❤️ Saved' : '🤍 Save to Vault'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Ticket Page
function TicketBooking() {
  const [ticket, setTicket] = useState(null);
  const [form, setForm] = useState({ date: '', slot: '10:00 AM - 1:00 PM', guests: 1 });
  const handleSubmit = (e) => {
    e.preventDefault();
    setTicket({ id: 'IMP-' + Math.floor(Math.random() * 1000000), ...form });
  };
  if (ticket) {
    return (
      <div style={styles.container}>
        <div style={{ ...styles.card, textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
          <div style={styles.cardContent}>
            <h2 style={styles.cardTitle}>🎫 IMPERIAL ENTRY PASS</h2>
            <p><strong>ID:</strong> {ticket.id}</p>
            <p><strong>Date:</strong> {ticket.date}</p>
            <p><strong>Slot:</strong> {ticket.slot}</p>
            <p><strong>Guests:</strong> {ticket.guests}</p>
            <button onClick={() => setTicket(null)} style={styles.btn}>Book Another</button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div style={styles.container}>
      <div style={{ ...styles.card, maxWidth: '500px', margin: '0 auto' }}>
        <div style={styles.cardContent}>
          <h2 style={styles.cardTitle}>Admission Desk</h2>
          <form onSubmit={handleSubmit}>
            <label>Date: </label>
            <input type="date" required onChange={(e) => setForm({ ...form, date: e.target.value })} style={{ width: '100%', padding: '10px', margin: '10px 0', backgroundColor: '#333', border: 'none', color: '#fff' }} />
            <label>Slot: </label>
            <select onChange={(e) => setForm({ ...form, slot: e.target.value })} style={{ width: '100%', padding: '10px', margin: '10px 0', backgroundColor: '#333', border: 'none', color: '#fff' }}>
              <option>10:00 AM - 1:00 PM</option>
              <option>1:00 PM - 4:00 PM</option>
              <option>4:00 PM - 7:00 PM</option>
            </select>
            <label>Guests: </label>
            <input type="number" min="1" max="10" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} style={{ width: '100%', padding: '10px', margin: '10px 0', backgroundColor: '#333', border: 'none', color: '#fff' }} />
            <button type="submit" style={styles.btn}>Generate Pass</button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Vault Page
function SavedVault({ savedVault, toggleSave }) {
  return (
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>Your Vault</h2>
      {savedVault.length === 0 ? (
        <p style={{ textAlign: 'center' }}>Vault is empty. Save artifacts from the collection!</p>
      ) : (
        <div style={styles.grid}>
          {savedVault.map(artifact => (
            <div key={artifact.id} style={styles.card}>
              <img src={artifact.image} alt={artifact.name} style={styles.cardImage} />
              <div style={styles.cardContent}>
                <h3 style={styles.cardTitle}>{artifact.name}</h3>
                <button onClick={() => toggleSave(artifact)} style={{ ...styles.btnOutline, backgroundColor: '#ff4444', color: '#fff', border: 'none' }}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Main App
export default function App() {
  const [page, setPage] = useState('home');
  const [savedVault, setSavedVault] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('museumVault');
    if (stored) setSavedVault(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('museumVault', JSON.stringify(savedVault));
  }, [savedVault]);

  const toggleSave = (artifact) => {
    if (savedVault.some(item => item.id === artifact.id)) {
      setSavedVault(savedVault.filter(item => item.id !== artifact.id));
    } else {
      setSavedVault([...savedVault, artifact]);
    }
  };

  return (
    <div style={styles.app}>
      <Navbar page={page} setPage={setPage} savedCount={savedVault.length} />
      {page === 'home' && <Home setPage={setPage} />}
      {page === 'halls' && <MuseumHalls setPage={setPage} />}
      {page === 'events' && <MuseumEvents />}
      {page === 'artifacts' && <ArtifactList savedVault={savedVault} toggleSave={toggleSave} />}
      {page === 'tickets' && <TicketBooking />}
      {page === 'vault' && <SavedVault savedVault={savedVault} toggleSave={toggleSave} />}
    </div>
  );
}