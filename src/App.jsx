import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, useNavigate, useParams } from 'react-router-dom';

// ============================================================
// 1. ALL IMAGE IMPORTS (your custom images)
// ============================================================
import museumImg from './assets/museum.png';
import pictureImg from './assets/picture.png';
import nationalImg from './assets/national.png';
import wingsImg from './assets/wings.png';
import modernImg from './assets/modern.png';
import uniqueImg from './assets/unique.png';
import britishImg from './assets/british.png';
import eventImg from './assets/event.png';
import exhibtionImg from './assets/exhibtion.png';
import animalsImg from './assets/animals.png';
import sikhImg from './assets/sikh.png';
import islamicImg from './assets/islamic.png';
import horseImg from './assets/horse.png';
import mortiImg from './assets/morti.png';
import img2 from './assets/2.png';
import img3 from './assets/3.png';
import img4 from './assets/4.png';
import img5 from './assets/5.png';
import img6 from './assets/6.png';
import img7 from './assets/7.png';
import img8 from './assets/8.png';
import img9 from './assets/9.png';

// ============================================================
// 2. CONSTANTS
// ============================================================
const DEPARTMENTS = [
  { id: 'all', name: 'All Departments', icon: '🏛️', img: museumImg },
  { id: 'egyptian', name: 'Egyptian Antiquities', icon: '𓂀', img: mortiImg },
  { id: 'greek', name: 'Greek & Roman', icon: '🏺', img: uniqueImg },
  { id: 'islamic', name: 'Islamic Art', icon: '🕌', img: islamicImg },
  { id: 'asian', name: 'Asian Art', icon: '🐉', img: sikhImg },
  { id: 'medieval', name: 'Medieval Europe', icon: '⚔️', img: britishImg },
  { id: 'modern', name: 'Modern Wing', icon: '🎨', img: modernImg },
];

const GALLERY_IMAGES = [
  { src: museumImg, title: 'Grand Entrance Hall', caption: 'Welcome to the Imperial Museum' },
  { src: pictureImg, title: 'Main Gallery', caption: 'Timeless artifacts on display' },
  { src: nationalImg, title: 'National Heritage Wing', caption: 'Treasures of the nation' },
  { src: wingsImg, title: 'Acre Wing', caption: 'Prehistoric collection' },
  { src: modernImg, title: 'Modern Art Gallery', caption: 'Contemporary masterpieces' },
];

// ============================================================
// 3. CUSTOM HOOKS
// ============================================================
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(storedValue));
  }, [key, storedValue]);
  return [storedValue, setStoredValue];
}

function useTimeTheme() {
  useEffect(() => {
    const updateTheme = () => {
      const hour = new Date().getHours();
      document.body.classList.remove('museum-morning', 'museum-afternoon', 'museum-evening');
      if (hour >= 6 && hour < 12) document.body.classList.add('museum-morning');
      else if (hour >= 12 && hour < 18) document.body.classList.add('museum-afternoon');
      else document.body.classList.add('museum-evening');
    };
    updateTheme();
    const interval = setInterval(updateTheme, 60000);
    return () => clearInterval(interval);
  }, []);
}

// ============================================================
// 4. STYLES (full style object)
// ============================================================
const styles = {
  globalScaffold: { fontFamily: 'monospace, sans-serif', backgroundColor: '#12141A', color: '#D1D5DB', minHeight: '100vh', display: 'flex', flexDirection: 'column' },
  tickerBar: { backgroundColor: '#1A1D26', borderBottom: '1px solid #2E3440', padding: '10px 20px', fontSize: '11px', letterSpacing: '2px', color: '#9CA3AF', overflow: 'hidden', whiteSpace: 'nowrap' },
  tickerContent: { display: 'inline-block' },
  tickerDot: { color: '#4B5563', margin: '0 10px' },
  viewportFrame: { flex: 1, padding: '40px 20px', maxWidth: '1400px', width: '100%', margin: '0 auto', boxSizing: 'border-box' },
  navbar: { borderBottom: '1px solid #2E3440', top: 0, width: '100%', zIndex: 1000, transition: 'all 0.3s ease', backgroundColor: '#12141A' },
  navContainer: { maxWidth: '1400px', margin: '0 auto', padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' },
  brandBlock: { cursor: 'pointer' },
  brandTitle: { margin: 0, fontSize: '22px', letterSpacing: '5px', color: '#FFF', fontFamily: 'Georgia, serif', fontWeight: 'bold' },
  brandSub: { margin: '5px 0 0 0', fontSize: '10px', letterSpacing: '2px', color: '#9CA3AF' },
  navLinks: { display: 'flex', gap: '15px', flexWrap: 'wrap' },
  navBtn: { background: 'none', border: 'none', color: '#9CA3AF', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', cursor: 'pointer', transition: 'color 0.2s', paddingBottom: '6px', textDecoration: 'none' },
  navActive: { color: '#FFF' },
  heroSquareFrame: { position: 'relative', minHeight: '620px', borderRadius: '2px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', boxSizing: 'border-box', overflow: 'hidden' },
  canvasAbsoluteBg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 1 },
  bottomActionControl: { position: 'absolute', bottom: '40px', display: 'flex', gap: '30px', zIndex: 20, flexWrap: 'wrap', justifyContent: 'center' },
  minimalCoreButton: { backgroundColor: '#D4AF37', color: '#12141A', border: 'none', padding: '16px 36px', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 10px 30px rgba(0,0,0,0.4)', transition: 'transform 0.2s, box-shadow 0.2s' },
  minimalSecondaryButton: { backgroundColor: 'rgba(26, 29, 38, 0.85)', color: '#FFF', border: '1px solid rgba(212, 175, 55, 0.4)', backdropFilter: 'blur(10px)', padding: '16px 36px', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' },
  highlightsContainer: { display: 'flex', gap: '40px', marginTop: '60px', flexWrap: 'wrap' },
  highlightColumn: { flex: '1 1 500px', display: 'flex', flexDirection: 'column' },
  matrixHeaderSection: { display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid #2E3440', paddingBottom: '15px', marginBottom: '25px' },
  matrixIndicator: { width: '4px', height: '16px', backgroundColor: '#FFF' },
  matrixSectionTitle: { fontSize: '13px', letterSpacing: '2px', color: '#FFF', margin: 0, textTransform: 'uppercase' },
  highlightListStack: { display: 'flex', flexDirection: 'column', gap: '16px' },
  highlightDashboardCard: { backgroundColor: '#1A1D26', border: '1px solid #2E3440', padding: '20px', borderRadius: '1px', transition: 'all 0.3s ease', cursor: 'pointer' },
  cardFloorBadge: { fontSize: '11px', color: '#9CA3AF', fontFamily: 'monospace', display: 'flex', gap: '8px', marginBottom: '8px', fontWeight: 'bold' },
  cardHighlightTitle: { fontSize: '16px', fontFamily: 'Georgia, serif', color: '#FFF', margin: '0 0 12px 0', lineHeight: '1.4' },
  cardMetaFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  systemCodeTag: { fontSize: '10px', backgroundColor: '#222733', color: '#9CA3AF', padding: '2px 6px', fontFamily: 'monospace' },
  statusDotLabel: { fontSize: '11px', fontWeight: 'bold', letterSpacing: '1px' },
  textDiscoveryButton: { background: 'none', border: 'none', color: '#D4AF37', fontSize: '12px', cursor: 'pointer', textAlign: 'left', padding: '15px 0 0 0', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 'bold', transition: 'color 0.2s' },
  hallCard: { backgroundColor: '#1A1D26', display: 'flex', flexDirection: 'column', cursor: 'pointer', transition: 'transform 0.2s' },
  departmentFilterBar: { display: 'flex', flexWrap: 'wrap', gap: '15px', marginBottom: '40px', justifyContent: 'center', borderBottom: '1px solid #2E3440', paddingBottom: '20px' },
  departmentChip: { backgroundColor: '#1A1D26', border: '1px solid #2E3440', padding: '6px 16px', borderRadius: '40px', fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '10px', color: '#D4AF37' },
  departmentChipActive: { backgroundColor: '#D4AF37', color: '#12141A', borderColor: '#D4AF37', fontWeight: 'bold' },
  deptChipImage: { width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', marginRight: '4px' },
  searchWrapper: { display: 'flex', backgroundColor: '#1A1D26', border: '1px solid #2E3440', padding: '12px 20px', width: '100%', marginBottom: '30px', transition: 'box-shadow 0.3s, border-color 0.3s' },
  searchInput: { backgroundColor: 'transparent', border: 'none', color: '#FFF', width: '100%', fontSize: '14px', outline: 'none', fontFamily: 'monospace' },
  editorialGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '40px' },
  editorialCard: { backgroundColor: '#1A1D26', transition: 'transform 0.2s, box-shadow 0.2s' },
  cardHeaderArea: { display: 'flex', justifyContent: 'space-between', padding: '15px 20px', borderBottom: '1px solid #2E3440', fontSize: '11px', color: '#9CA3AF', textTransform: 'uppercase' },
  cardVisualPlaceholder: { height: '140px', backgroundColor: '#222733', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  realMuseumImage: { width: '100%', height: '100%', objectFit: 'cover', userSelect: 'none' },
  cardBody: { padding: '25px' },
  cardTitle: { fontSize: '19px', color: '#FFF', fontFamily: 'Georgia, serif', margin: '0 0 10px 0' },
  cardActionLink: { background: 'none', border: 'none', color: '#FFF', padding: 0, fontSize: '12px', cursor: 'pointer', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', transition: 'color 0.2s' },
  sectionHeader: { textAlign: 'center', marginBottom: '40px' },
  sectionTitle: { fontSize: '30px', fontFamily: 'Georgia, serif', color: '#FFF', margin: '0 0 10px 0', letterSpacing: '2px' },
  sectionSubtitle: { color: '#9CA3AF', fontSize: '13px' },
  eventRow: { backgroundColor: '#1A1D26', padding: '25px', display: 'flex', alignItems: 'center', gap: '30px', flexWrap: 'wrap', transition: 'all 0.3s ease', cursor: 'pointer' },
  eventTimeBlock: { borderRight: '1px solid #2E3440', paddingRight: '30px', minWidth: '100px' },
  museumForm: { backgroundColor: '#1A1D26', padding: '40px', display: 'flex', flexDirection: 'column' },
  formLabel: { fontSize: '11px', letterSpacing: '1px', color: '#9CA3AF', marginBottom: '10px', textTransform: 'uppercase' },
  formInput: { backgroundColor: '#12141A', border: '1px solid #2E3440', color: '#FFF', padding: '12px', marginBottom: '25px', outline: 'none', fontFamily: 'monospace', transition: 'border-color 0.2s' },
  ticketReceipt: { backgroundColor: '#1A1D26', padding: '40px', textAlign: 'center' },
  ticketHeader: { fontSize: '16px', letterSpacing: '4px', color: '#FFF', borderBottom: '1px solid #2E3440', paddingBottom: '15px', marginBottom: '25px' },
  ticketMeta: { fontSize: '13px', color: '#9CA3AF', margin: '10px 0' },
  mockQR: { margin: '25px 0', border: '1px solid #2E3440', padding: '15px', backgroundColor: '#12141A' },
  editorialBackButton: { background: 'none', border: 'none', color: '#9CA3AF', fontSize: '13px', cursor: 'pointer', marginBottom: '30px', textTransform: 'uppercase', transition: 'color 0.2s' },
  specsFlexLayout: { display: 'flex', backgroundColor: '#1A1D26', flexWrap: 'wrap', overflow: 'hidden' },
  specsVisualColumn: { flex: '1 1 320px', backgroundColor: '#222733', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid #2E3440' },
  showcaseBox: { width: '100%', height: '240px', border: '1px solid #2E3440', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#12141A', perspective: '1000px', overflow: 'hidden', position: 'relative' },
  hugeIconOverlay: { position: 'absolute', fontSize: '80px', opacity: 0.03, userSelect: 'none' },
  specsTextColumn: { flex: '1 2 500px', padding: '50px' },
  regBadge: { fontSize: '11px', color: '#9CA3AF', display: 'inline-block', marginBottom: '15px', border: '1px solid #2E3440', padding: '4px 8px', letterSpacing: '1px' },
  specsMainTitle: { fontSize: '32px', color: '#FFF', fontFamily: 'Georgia, serif', margin: '0 0 20px 0' },
  specTableMatrix: { display: 'flex', flexDirection: 'column' },
  tableGridRow: { display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #2E3440', fontSize: '13px' },
  gridLeft: { color: '#9CA3AF' },
  gridRight: { color: '#FFF' },
  commentSection: { marginTop: '40px', borderTop: '1px solid #2E3440', paddingTop: '20px' },
  commentList: { backgroundColor: '#12141A', padding: '15px', maxHeight: '150px', overflowY: 'auto' },
  commentItem: { fontSize: '13px', color: '#9CA3AF', margin: '8px 0', fontFamily: 'sans-serif' },
  systemLoader: { textAlign: 'center', padding: '100px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '2px' },
  fadeIn: { animation: 'fadeIn 0.3s ease-out' },
  exhibitDescription: { fontSize: '13px', color: '#9CA3AF', marginTop: '8px', lineHeight: '1.5' },
  exhibitFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' },
  curatorNote: { fontSize: '10px', color: '#D4AF37', fontStyle: 'italic' },
  galleryGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '25px', marginTop: '30px' },
  galleryCard: { backgroundColor: '#1A1D26', border: '1px solid #2E3440', overflow: 'hidden', transition: 'transform 0.2s' },
  galleryImage: { width: '100%', height: '180px', objectFit: 'cover' },
  galleryCaption: { padding: '15px', textAlign: 'center' },
  galleryTitle: { fontSize: '14px', color: '#FFF', fontFamily: 'Georgia, serif', margin: '0 0 5px 0' },
  gallerySub: { fontSize: '11px', color: '#9CA3AF', margin: 0 },
  staffCard: { backgroundColor: '#1A1D26', border: '1px solid #2E3440', overflow: 'hidden', transition: 'all 0.2s', cursor: 'pointer', ':hover': { transform: 'translateY(-3px)', borderColor: '#D4AF37' } },
};

const InjectStyles = () => (
  <style>{`
    @keyframes goldPulse { 0% { border-color: #2E3440; } 50% { border-color: #D4AF37; box-shadow: 0 0 20px rgba(212,175,55,0.1); } 100% { border-color: #2E3440; } }
    @keyframes luxuryGlow { 0% { text-shadow: 0 0 8px rgba(212,175,55,0.1); } 50% { text-shadow: 0 0 15px rgba(212,175,55,0.4); } 100% { text-shadow: 0 0 8px rgba(212,175,55,0.1); } }
    @keyframes tickerScroll { from { transform: translateX(100%); } to { transform: translateX(-100%); } }
    @keyframes cinematicDrift { 0% { transform: scale(1.02) translate(0,0); } 50% { transform: scale(1.05) translate(-5px,-3px); } 100% { transform: scale(1.02) translate(0,0); } }
    @keyframes skeletonPulse { 0% { background-color: #1A1D26; } 50% { background-color: #2a2e3a; } 100% { background-color: #1A1D26; } }
    .animated-border { border: 1px solid #2E3440; animation: goldPulse 6s infinite ease-in-out; }
    .cinematic-bg { animation: cinematicDrift 24s infinite ease-in-out; }
    .grid-interactive-card:hover { background-color: #222733 !important; border-color: #D4AF37 !important; transform: translateY(-3px); }
    .search-bar-glow:focus-within { border-color: #D4AF37; box-shadow: 0 0 12px rgba(212,175,55,0.4); }
    .event-card-hover:hover { transform: translateX(8px); background-color: #222733; border-left: 3px solid #D4AF37; }
    .department-chip:hover { background-color: #2a2e3a; border-color: #D4AF37; transform: translateY(-2px); }
    .gallery-card:hover { transform: translateY(-5px); border-color: #D4AF37; }
    button:hover { transform: translateY(-1px); }
    .staff-card:hover { transform: translateY(-3px); border-color: #D4AF37; }
  `}</style>
);

// ============================================================
// 5. COMPONENTS
// ============================================================

function LiveTicker() {
  return (
    <div style={styles.tickerBar}>
      <div style={{...styles.tickerContent, animation: 'tickerScroll 25s linear infinite'}}>
        <span>⚠️ UPDATE: MAY 2026 ARCHAEOLOGY SUMMIT IS FULLY BOOKED</span>
        <span style={styles.tickerDot}>•</span>
        <span>VAULT PRIVACY SYSTEM ACTIVE // NO PUBLIC ACCESS BEYOND FLOOR 3</span>
        <span style={styles.tickerDot}>•</span>
        <span>SPECIAL EXHIBITION: Sumerian Codices on Display in Hall 2</span>
      </div>
    </div>
  );
}

function Navbar({ savedCount }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <header style={{...styles.navbar, position: scrolled ? 'fixed' : 'relative', backgroundColor: scrolled ? 'rgba(18,20,26,0.95)' : '#12141A'}}>
      <div style={styles.navContainer}>
        <div style={styles.brandBlock}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <h1 style={{...styles.brandTitle, animation: 'luxuryGlow 3s infinite'}}>THE GRAND IMPERIAL</h1>
            <p style={styles.brandSub}>NATIONAL MUSEUM & HISTORICAL SANCTUARY</p>
          </Link>
        </div>
        <nav style={styles.navLinks}>
          <NavLink to="/" style={({ isActive }) => ({ ...styles.navBtn, ...(isActive ? styles.navActive : {}) })}>Overview</NavLink>
          <NavLink to="/halls" style={({ isActive }) => ({ ...styles.navBtn, ...(isActive ? styles.navActive : {}) })}>Halls</NavLink>
          <NavLink to="/events" style={({ isActive }) => ({ ...styles.navBtn, ...(isActive ? styles.navActive : {}) })}>Events</NavLink>
          <NavLink to="/artifacts" style={({ isActive }) => ({ ...styles.navBtn, ...(isActive ? styles.navActive : {}) })}>Artifacts</NavLink>
          <NavLink to="/tickets" style={({ isActive }) => ({ ...styles.navBtn, ...(isActive ? styles.navActive : {}) })}>Tickets</NavLink>
          <NavLink to="/staff" style={({ isActive }) => ({ ...styles.navBtn, ...(isActive ? styles.navActive : {}) })}>Staff</NavLink>
          <NavLink to="/vault" style={({ isActive }) => ({ ...styles.navBtn, ...(isActive ? styles.navActive : {}) })}>Vault ({savedCount})</NavLink>
        </nav>
      </div>
    </header>
  );
}

function FloorPlanSimple() {
  return (
    <svg viewBox="0 0 800 400" className="floor-plan-svg" style={{marginBottom:'20px'}}>
      <rect x="20" y="20" width="180" height="160" fill="#222733" stroke="#D4AF37" strokeWidth="1.5" onClick={() => window.location.href='/halls'} style={{cursor:'pointer'}} />
      <text x="50" y="100" fill="#FFF" fontSize="12">FLOOR 1</text><text x="50" y="120" fill="#9CA3AF" fontSize="10">WING A</text>
      <rect x="220" y="20" width="180" height="160" fill="#222733" stroke="#D4AF37" strokeWidth="1.5" onClick={() => window.location.href='/artifacts'} style={{cursor:'pointer'}} />
      <text x="250" y="100" fill="#FFF" fontSize="12">FLOOR 1</text><text x="250" y="120" fill="#9CA3AF" fontSize="10">WING B</text>
      <rect x="420" y="20" width="180" height="160" fill="#222733" stroke="#D4AF37" strokeWidth="1.5" onClick={() => window.location.href='/events'} style={{cursor:'pointer'}} />
      <text x="460" y="100" fill="#FFF" fontSize="12">FLOOR 2</text><text x="460" y="120" fill="#9CA3AF" fontSize="10">ZENITH</text>
      <rect x="620" y="20" width="160" height="160" fill="#222733" stroke="#D4AF37" strokeWidth="1.5" onClick={() => window.location.href='/tickets'} style={{cursor:'pointer'}} />
      <text x="660" y="100" fill="#FFF" fontSize="12">FLOOR 3</text><text x="660" y="120" fill="#9CA3AF" fontSize="10">VAULT</text>
      <text x="30" y="220" fill="#D4AF37" fontSize="11">* Click any area to navigate</text>
    </svg>
  );
}

function Home() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const timer = setTimeout(() => setLoaded(true), 100); return () => clearTimeout(timer); }, []);

  const exhibitionHighlights = [
    { code: "EX-01", title: "Prehistoric Tools & Tech", floor: "FLOOR 01", wing: "WING A", status: "Now Open", img: wingsImg, description: "Stone tools, early fire-starting kits, and the dawn of human innovation. Over 200 artifacts spanning 2 million years.", curator: "Dr. Helen Carter" },
    { code: "EX-02", title: "Mesopotamian Imperial Codices", floor: "FLOOR 01", wing: "WING B", status: "Restricted Access", img: modernImg, description: "Cuneiform tablets, royal decrees, and the earliest legal codes from Sumer and Babylon. Limited viewing due to conservation.", curator: "Prof. Zaid Al-Rashid" },
    { code: "EX-03", title: "Hellenistic Sculpture Assembly", floor: "FLOOR 02", wing: "ZENITH", status: "Now Open", img: uniqueImg, description: "Marble statues of gods, heroes, and philosophers from the golden age of Greece. Includes the famous 'Athena of Piraeus'.", curator: "Dr. Sophia Papadopoulos" }
  ];
  const eventHighlights = [
    { date: "MAY 28", title: "Restoration Lab Live Operations", floor: "FLOOR 03", wing: "LAB BLOCK", img: eventImg, description: "Watch conservators restore a 3000-year-old Egyptian sarcophagus in real time. Live Q&A with experts." },
    { date: "JUNE 04", title: "Cuneiform Decoding Seminar", floor: "FLOOR 02", wing: "THEATRE B", img: exhibtionImg, description: "Learn to read ancient Mesopotamian script. Hands-on workshop with authentic clay tablets." }
  ];

  return (
    <div style={{opacity: loaded ? 1 : 0, transition: 'opacity 0.6s ease'}}>
      <div className="animated-border" style={styles.heroSquareFrame}>
        <div className="cinematic-bg" style={{...styles.canvasAbsoluteBg, backgroundImage: `linear-gradient(180deg, rgba(18,20,26,0.1) 0%, rgba(18,20,26,0.8) 100%), url(${museumImg})`}} />
        <div style={styles.bottomActionControl}>
          <button onClick={() => navigate('/halls')} style={styles.minimalCoreButton}>ENTER GRAND HALLS <span style={{marginLeft: '10px', color: '#D4AF37'}}>→</span></button>
          <button onClick={() => navigate('/tickets')} style={styles.minimalSecondaryButton}>RESERVE ACCESS PASS</button>
        </div>
      </div>
      <div style={{ marginTop: '60px', marginBottom: '40px' }}>
        <div style={styles.matrixHeaderSection}><div style={styles.matrixIndicator} /><h3 style={styles.matrixSectionTitle}>MUSEUM GALLERY — ARCHITECTURAL WONDERS</h3></div>
        <div style={styles.galleryGrid}>
          {GALLERY_IMAGES.map((img, idx) => (
            <div key={idx} className="gallery-card" style={styles.galleryCard}>
              <img src={img.src} alt={img.title} style={styles.galleryImage} />
              <div style={styles.galleryCaption}><h4 style={styles.galleryTitle}>{img.title}</h4><p style={styles.gallerySub}>{img.caption}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div style={styles.highlightsContainer}>
        <div style={styles.highlightColumn}>
          <div style={styles.matrixHeaderSection}><div style={styles.matrixIndicator} /><h3 style={styles.matrixSectionTitle}>CURRENT EXHIBITION CHAMBERS MAP</h3></div>
          <div style={styles.highlightListStack}>
            {exhibitionHighlights.map((ex, idx) => (
              <div key={idx} className="grid-interactive-card" style={styles.highlightDashboardCard}>
                <div style={{display:'flex', gap:'15px', alignItems:'flex-start'}}>
                  <img src={ex.img} alt={ex.title} style={{width:'80px', height:'80px', objectFit:'cover', borderRadius:'2px'}} />
                  <div style={{flex:1}}>
                    <div style={styles.cardFloorBadge}><span>{ex.floor}</span><span style={{color: '#6B7280'}}>//</span><span>{ex.wing}</span></div>
                    <h4 style={styles.cardHighlightTitle}>{ex.title}</h4>
                    <p style={styles.exhibitDescription}>{ex.description}</p>
                    <div style={styles.exhibitFooter}><span style={styles.curatorNote}>👩‍🔬 Curated by {ex.curator}</span><span style={{...styles.statusDotLabel, color: ex.status.includes('Restricted') ? '#EF4444' : '#10B981'}}>● {ex.status.toUpperCase()}</span></div>
                  </div>
                </div>
                <div style={styles.cardMetaFooter}><span style={styles.systemCodeTag}>{ex.code}</span></div>
              </div>
            ))}
          </div>
          <button onClick={() => navigate('/halls')} style={styles.textDiscoveryButton}>View Full Wing Ledger →</button>
        </div>
        <div style={styles.highlightColumn}>
          <div style={styles.matrixHeaderSection}><div style={{...styles.matrixIndicator, backgroundColor: '#D4AF37'}} /><h3 style={styles.matrixSectionTitle}>UPCOMING INSTITUTIONAL TIMELINE</h3></div>
          <div style={styles.highlightListStack}>
            {eventHighlights.map((ev, idx) => (
              <div key={idx} className="grid-interactive-card" style={styles.highlightDashboardCard}>
                <div style={{display:'flex', gap:'15px', alignItems:'flex-start'}}>
                  <img src={ev.img} alt={ev.title} style={{width:'80px', height:'80px', objectFit:'cover', borderRadius:'2px'}} />
                  <div style={{flex:1}}>
                    <div style={styles.cardFloorBadge}><span style={{color: '#D4AF37'}}>{ev.date}</span><span style={{color: '#6B7280'}}>//</span><span>{ev.floor}</span><span style={{color: '#6B7280'}}>//</span><span>{ev.wing}</span></div>
                    <h4 style={styles.cardHighlightTitle}>{ev.title}</h4>
                    <p style={styles.exhibitDescription}>{ev.description}</p>
                    <p style={{margin: '5px 0 0 0', fontSize: '10px', color: '#D4AF37'}}>🎟️ Limited seats – book in advance</p>
                  </div>
                </div>
                <div style={styles.cardMetaFooter}><span style={styles.systemCodeTag}>EVT-{idx+1}</span></div>
              </div>
            ))}
          </div>
          <button onClick={() => navigate('/events')} style={styles.textDiscoveryButton}>Open Gate Schedules →</button>
        </div>
      </div>
    </div>
  );
}

function MuseumHalls() {
  const navigate = useNavigate();
  const halls = [
    { id: 'h1', title: 'Hall 01: Prehistoric Tools', metrics: 'Acre Wing A // Floor 1', count: '14 Relics', img: wingsImg },
    { id: 'h2', title: 'Hall 02: Mesopotamian Codices', metrics: 'Acre Wing B // Floor 1', count: '9 Relics', img: modernImg },
    { id: 'h3', title: 'Hall 03: Hellenistic Sculpture', metrics: 'Zenith Gallery // Floor 2', count: '12 Relics', img: uniqueImg },
    { id: 'h4', title: 'Hall 04: Medieval Metallurgy', metrics: 'Zenith Gallery // Floor 3', count: '20 Relics', img: britishImg }
  ];
  return (
    <div style={styles.fadeIn}>
      <div style={styles.sectionHeader}><h2 style={{...styles.sectionTitle, animation: 'luxuryGlow 3s infinite'}}>Exhibition Chambers</h2><p style={styles.sectionSubtitle}>Museum wings managing critical global antiquities.</p></div>
      <div style={styles.editorialGrid}>
        {halls.map(hall => (
          <div key={hall.id} className="animated-border" style={styles.hallCard}>
            <div style={styles.cardHeaderArea}><span>{hall.metrics}</span><span style={{color: '#D4AF37'}}>{hall.count}</span></div>
            <div style={{...styles.cardVisualPlaceholder, overflow: 'hidden'}}><img src={hall.img} alt={hall.title} style={styles.realMuseumImage} /></div>
            <div style={styles.cardBody}><h3 style={styles.cardTitle}>{hall.title}</h3><button onClick={() => navigate('/artifacts')} style={styles.cardActionLink}>Inspect Ledger →</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MuseumEvents() {
  const events = [
    { id: 'e1', title: 'Restoration Lab Workshop', date: 'May 28', time: '14:00', host: 'Dr. Evelyn Vance', status: 'Active', img: animalsImg, description: 'Hands-on restoration of ancient ceramics. Learn professional conservation techniques.' },
    { id: 'e2', title: 'Cuneiform Decoding Seminar', date: 'June 04', time: '18:30', host: 'Prof. Marcus Brody', status: 'Filling', img: sikhImg, description: 'Decode ancient Mesopotamian texts with a leading epigraphist.' },
    { id: 'e3', title: 'Medieval Metallurgy Panels', date: 'June 11', time: '11:00', host: 'Conservator Alistair', status: 'Reserved', img: islamicImg, description: 'Explore the art of medieval sword-making and armor forging.' },
    { id: 'e4', title: 'Horse Culture Exhibition', date: 'June 18', time: '15:00', host: 'Dr. Amara Singh', status: 'Active', img: horseImg, description: 'Celebrating the bond between humans and horses across civilizations.' },
    { id: 'e5', title: 'Mortuary Artifacts Talk', date: 'June 25', time: '12:00', host: 'Prof. James Carter', status: 'Filling', img: mortiImg, description: 'Egyptian funerary practices and the Book of the Dead.' }
  ];
  return (
    <div style={styles.fadeIn}>
      <div style={styles.sectionHeader}><h2 style={{...styles.sectionTitle, animation: 'luxuryGlow 3s infinite'}}>Institutional Live Events</h2><p style={styles.sectionSubtitle}>Attend guest panels and watch living history conservations.</p></div>
      <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
        {events.map(ev => (
          <div key={ev.id} className="animated-border event-card-hover" style={styles.eventRow}>
            <img src={ev.img} alt={ev.title} style={{width:'80px', height:'80px', objectFit:'cover', borderRadius:'2px'}} />
            <div style={styles.eventTimeBlock}><div style={{fontSize: '18px', color: '#FFF', fontWeight: 'bold'}}>{ev.date}</div><div style={{fontSize: '11px', color: '#9CA3AF'}}>{ev.time} HRS</div></div>
            <div style={{flex: 1}}><h3 style={{fontSize: '20px', fontFamily: 'Georgia, serif', color: '#FFF', margin: '0 0 5px 0'}}>{ev.title}</h3><p style={{fontSize: '13px', color: '#9CA3AF', margin: '0 0 5px 0'}}>Specialist: {ev.host}</p><p style={{fontSize: '12px', color: '#D4AF37', margin: 0}}>{ev.description}</p></div>
            <div style={{textAlign: 'right'}}><span style={{...styles.regBadge, color: ev.status === 'Reserved' ? '#EF4444' : '#10B981'}}>{ev.status.toUpperCase()}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TicketBooking() {
  const [formData, setFormData] = useState({ date: '', slot: '10:00 AM - 01:00 PM', guests: '1' });
  const [ticket, setTicket] = useState(null);
  const [availableSlots, setAvailableSlots] = useState({});
  const [error, setError] = useState('');
  useEffect(() => { const stored = localStorage.getItem('museum_bookings'); if (stored) setAvailableSlots(JSON.parse(stored)); }, []);
  const saveBooking = (date, slot, guests) => { const key = `${date}|${slot}`; const newSlots = { ...availableSlots, [key]: (availableSlots[key] || 0) + parseInt(guests) }; localStorage.setItem('museum_bookings', JSON.stringify(newSlots)); setAvailableSlots(newSlots); };
  const getRemaining = (date, slot) => { const key = `${date}|${slot}`; const booked = availableSlots[key] || 0; return Math.max(0, 50 - booked); };
  const handleSubmit = (e) => { e.preventDefault(); const remaining = getRemaining(formData.date, formData.slot); if (remaining < parseInt(formData.guests)) { setError(`Only ${remaining} spots left.`); return; } setError(''); saveBooking(formData.date, formData.slot, formData.guests); setTicket({ id: "IMP-" + Math.floor(100000 + Math.random()*900000), ...formData }); };
  return (
    <div style={{...styles.fadeIn, maxWidth: '600px', margin: '0 auto'}}>
      <div style={styles.sectionHeader}><h2 style={styles.sectionTitle}>Admission Desk</h2><p style={styles.sectionSubtitle}>Reserve formal gate passes (real-time slot tracking).</p></div>
      {!ticket ? (
        <form onSubmit={handleSubmit} className="animated-border" style={styles.museumForm}>
          <label style={styles.formLabel}>Date</label><input type="date" style={styles.formInput} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
          <label style={styles.formLabel}>Slot Window</label><select style={styles.formInput} value={formData.slot} onChange={(e) => setFormData({...formData, slot: e.target.value})}><option>10:00 AM - 01:00 PM</option><option>01:00 PM - 04:00 PM</option><option>04:00 PM - 07:00 PM</option></select>
          {formData.date && <p style={{fontSize: '12px', color: '#D4AF37'}}>Remaining spots: {getRemaining(formData.date, formData.slot)}</p>}
          <label style={styles.formLabel}>Total Attendees</label><input type="number" min="1" max="10" style={styles.formInput} value={formData.guests} onChange={(e) => setFormData({...formData, guests: e.target.value})} />
          {error && <p style={{color: '#EF4444', fontSize: '12px'}}>{error}</p>}
          <button type="submit" style={styles.minimalCoreButton}>Generate Secure Pass</button>
        </form>
      ) : (
        <div className="animated-border" style={styles.ticketReceipt}>
          <div style={styles.ticketHeader}>IMPERIAL ENTRY PASS</div><p style={styles.ticketMeta}><strong>PASS ID:</strong> {ticket.id}</p><p style={styles.ticketMeta}><strong>VISIT DATE:</strong> {ticket.date}</p><p style={styles.ticketMeta}><strong>SLOT:</strong> {ticket.slot}</p>
          <div style={styles.mockQR}><div style={{fontWeight: 'bold', fontSize: '24px', letterSpacing: '6px', color: '#FFF'}}>|| ||| | || | |||</div></div>
          <button onClick={() => setTicket(null)} style={styles.cardActionLink}>Issue Another Pass</button>
        </div>
      )}
    </div>
  );
}

function ArtifactList({ setSelectedId, savedVault, toggleSave }) {
  const navigate = useNavigate();
  const [artifacts, setArtifacts] = useState([]);
  const [filteredArtifacts, setFilteredArtifacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('https://collectionapi.metmuseum.org/public/collection/v1/objects?departmentIds=10')
      .then(res => res.json())
      .then(data => {
        const objectIds = data.objectIds.slice(0, 24);
        return Promise.all(objectIds.map(id => fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`).then(r => r.json())));
      })
      .then(objects => {
        const enriched = objects.filter(obj => obj.primaryImageSmall).map(obj => ({ id: obj.objectID, name: obj.title || 'Untitled', culture: obj.culture || 'Unknown', period: obj.period || 'N/A', department: obj.department || 'General', image: obj.primaryImageSmall, objectDate: obj.objectDate }));
        setArtifacts(enriched);
        setFilteredArtifacts(enriched);
        setLoading(false);
      })
      .catch(() => {
        const fallback = [
          { id: 1, name: 'Ancient Sculpture', culture: 'Greek', period: 'Classical', department: 'Greek & Roman', image: img2 },
          { id: 2, name: 'Royal Sarcophagus', culture: 'Egyptian', period: 'New Kingdom', department: 'Egyptian', image: img3 },
          { id: 3, name: 'Ceremonial Vase', culture: 'Persian', period: 'Achaemenid', department: 'Islamic Art', image: img4 },
          { id: 4, name: 'Bronze Legionary Sword', culture: 'Roman', period: 'Imperial', department: 'Greek & Roman', image: img5 },
          { id: 5, name: 'Quranic Manuscript', culture: 'Islamic', period: '14th C', department: 'Islamic Art', image: islamicImg },
          { id: 6, name: 'Guru Granth Folio', culture: 'Sikh', period: '18th C', department: 'Asian Art', image: sikhImg },
          { id: 7, name: 'Mongol Horse Armor', culture: 'Mongol', period: '13th C', department: 'Asian Art', image: horseImg },
          { id: 8, name: 'Funerary Mask', culture: 'Egyptian', period: 'Ptolemaic', department: 'Egyptian', image: mortiImg }
        ];
        setArtifacts(fallback);
        setFilteredArtifacts(fallback);
        setLoading(false);
      });
  }, []);
  useEffect(() => {
    let results = artifacts;
    if (searchTerm) results = results.filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase()) || a.culture.toLowerCase().includes(searchTerm.toLowerCase()) || a.department.toLowerCase().includes(searchTerm.toLowerCase()));
    if (selectedDept !== 'all') {
      const deptMap = { 'egyptian': 'Egyptian', 'greek': 'Greek & Roman', 'islamic': 'Islamic Art', 'asian': 'Asian Art', 'medieval': 'Medieval Europe', 'modern': 'Modern Wing' };
      const filterDept = deptMap[selectedDept] || selectedDept;
      results = results.filter(a => a.department.toLowerCase().includes(filterDept.toLowerCase()));
    }
    setFilteredArtifacts(results);
  }, [searchTerm, selectedDept, artifacts]);
  if (loading) return <div style={styles.systemLoader}>Loading artifacts...</div>;
  return (
    <div style={styles.fadeIn}>
      <div style={styles.sectionHeader}><h2 style={styles.sectionTitle}>Global Artifact Index</h2><p style={styles.sectionSubtitle}>Browse by department or search</p></div>
      <div style={styles.departmentFilterBar}>
        {DEPARTMENTS.map(dept => (
          <button key={dept.id} onClick={() => setSelectedDept(dept.id)} style={{...styles.departmentChip, ...(selectedDept === dept.id ? styles.departmentChipActive : {})}} className={selectedDept === dept.id ? 'department-chip-active' : 'department-chip'}>
            <img src={dept.img} alt={dept.name} style={styles.deptChipImage} /><span>{dept.icon}</span> {dept.name}
          </button>
        ))}
      </div>
      <div className="search-bar-glow" style={styles.searchWrapper}>
        <input type="text" placeholder="🔍 Search by artifact name, culture, or department..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={styles.searchInput} />
      </div>
      <p style={{ textAlign: 'center', marginBottom: '30px', fontSize: '12px', color: '#9CA3AF' }}>Showing {filteredArtifacts.length} of {artifacts.length} artifacts</p>
      <div style={styles.editorialGrid}>
        {filteredArtifacts.map(artifact => {
          const isSaved = savedVault.some(item => item.id === artifact.id);
          return (
            <article key={artifact.id} className="animated-border" style={styles.editorialCard}>
              <div style={styles.cardHeaderArea}><span>ID: {artifact.id}</span><button onClick={() => toggleSave(artifact)} style={{background: 'none', border: 'none', color: isSaved ? '#D4AF37' : '#9CA3AF', cursor: 'pointer'}}>{isSaved ? '❤️ Vaulted' : '🤍 Save'}</button></div>
              <div style={styles.cardVisualPlaceholder}><img src={artifact.image} alt={artifact.name} style={styles.realMuseumImage} onError={(e) => e.target.src = img9} /></div>
              <div style={styles.cardBody}><h3 style={styles.cardTitle}>{artifact.name.substring(0, 60)}</h3><p style={{fontSize:'11px', color:'#9CA3AF'}}>{artifact.culture} | {artifact.period}</p><p style={{fontSize:'10px', color:'#D4AF37', marginTop:'5px'}}>📁 {artifact.department}</p><button onClick={() => { setSelectedId(artifact.id); navigate(`/details/${artifact.id}`); }} style={styles.cardActionLink}>Inspect Ledger →</button></div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function SavedVault({ savedVault, setSelectedId, toggleSave }) {
  const navigate = useNavigate();
  return (
    <div style={styles.fadeIn}>
      <div style={styles.sectionHeader}><h2 style={styles.sectionTitle}>Imperial Vault Storage</h2><p style={styles.sectionSubtitle}>Saved items (persistent across refresh).</p></div>
      {savedVault.length === 0 ? <p style={{textAlign: 'center', color: '#9CA3AF'}}>Vault is empty. Bookmark artifacts from main archive.</p> : (
        <div style={styles.editorialGrid}>
          {savedVault.map(artifact => (
            <article key={artifact.id} className="animated-border" style={styles.editorialCard}>
              <div style={styles.cardHeaderArea}><span>ID: {artifact.id}</span><button onClick={() => toggleSave(artifact)} style={{background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer'}}>Remove</button></div>
              <div style={styles.cardBody}><h3 style={styles.cardTitle}>{artifact.name}</h3><button onClick={() => { setSelectedId(artifact.id); navigate(`/details/${artifact.id}`); }} style={styles.cardActionLink}>Inspect File →</button></div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function ArtifactDetails({ setSelectedId }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [artifact, setArtifact] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const startPos = useRef(null);
  const playAudioGuide = () => { if ('speechSynthesis' in window) { const utterance = new SpeechSynthesisUtterance(`Audio guide for ${artifact?.name}. ${artifact?.culture} period.`); utterance.rate = 0.9; window.speechSynthesis.cancel(); window.speechSynthesis.speak(utterance); setIsPlaying(true); utterance.onend = () => setIsPlaying(false); } else alert('Audio guide not supported.'); };
  useEffect(() => {
    setLoading(true);
    fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`).then(r => r.json()).then(obj => {
      setArtifact({ id: obj.objectID, name: obj.title, culture: obj.culture, period: obj.period, image: obj.primaryImageSmall || obj.primaryImage || img6, objectDate: obj.objectDate, medium: obj.medium, dimensions: obj.dimensions, creditLine: obj.creditLine, department: obj.department });
      return fetch('https://collectionapi.metmuseum.org/public/collection/v1/objects?departmentIds=10');
    }).then(res => res.json()).then(data => { const randomIds = data.objectIds?.filter(i => i != id).slice(0, 3) || []; return Promise.all(randomIds.map(rid => fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${rid}`).then(r => r.json()))); }).then(relatedObjs => { setRelated(relatedObjs.map(o => ({ id: o.objectID, name: o.title, image: o.primaryImageSmall || img7 }))); setLoading(false); }).catch(() => { setArtifact({ id, name: 'Artifact', culture: 'Unknown', period: 'Unknown', image: img8, objectDate: 'N/A', medium: 'N/A', dimensions: 'N/A', creditLine: 'No data', department: 'General' }); setRelated([]); setLoading(false); });
  }, [id]);
  const handleStart = (e) => startPos.current = e.clientX || e.touches[0].clientX;
  const handleMove = (e) => { if (!startPos.current) return; const diff = (e.clientX || e.touches[0].clientX) - startPos.current; setRotation(prev => ({ ...prev, y: prev.y + diff * 0.5 })); startPos.current = e.clientX || e.touches[0].clientX; };
  const handleEnd = () => startPos.current = null;
  if (loading) return <div style={styles.systemLoader}>Loading artifact details...</div>;
  if (!artifact) return <div style={styles.systemLoader}>Artifact not found.</div>;
  return (
    <div style={styles.fadeIn}>
      <button onClick={() => navigate('/artifacts')} style={styles.editorialBackButton}>← Return to Index</button>
      <div className="animated-border" style={styles.specsFlexLayout}>
        <div style={styles.specsVisualColumn} onMouseDown={handleStart} onMouseMove={handleMove} onMouseUp={handleEnd} onMouseLeave={handleEnd} onTouchStart={handleStart} onTouchMove={handleMove} onTouchEnd={handleEnd}>
          <div style={styles.showcaseBox}><div style={{width: '100%', height: '100%', transform: `rotateY(${rotation.y}deg) rotateX(${rotation.x}deg)`}}><img src={artifact.image} alt={artifact.name} style={styles.realMuseumImage} draggable="false" onError={(e)=>e.target.src=img9} /></div><div style={styles.hugeIconOverlay}>🏺</div></div>
          <button onClick={playAudioGuide} style={{...styles.minimalSecondaryButton, marginTop: '20px', padding: '10px 20px'}}>{isPlaying ? '🔊 Audio Guide Playing...' : '🎧 Listen to Audio Guide'}</button>
        </div>
        <div style={styles.specsTextColumn}>
          <span style={styles.regBadge}>SYS_RECORD // {artifact.id}</span>
          <h2 style={{...styles.specsMainTitle, animation: 'luxuryGlow 4s infinite'}}>{artifact.name}</h2>
          <div style={styles.specTableMatrix}>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Department</span><span style={styles.gridRight}>{artifact.department || 'General'}</span></div>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Culture</span><span style={styles.gridRight}>{artifact.culture || 'Unknown'}</span></div>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Period</span><span style={styles.gridRight}>{artifact.period || 'N/A'}</span></div>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Date</span><span style={styles.gridRight}>{artifact.objectDate || 'Not specified'}</span></div>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Medium</span><span style={styles.gridRight}>{artifact.medium || 'N/A'}</span></div>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Dimensions</span><span style={styles.gridRight}>{artifact.dimensions || 'Unknown'}</span></div>
          </div>
          <div style={styles.commentSection}><h4 style={styles.tableHeaderSection}>CURATOR ANNOTATIONS</h4><div style={styles.commentList}><p style={styles.commentItem}>📑 {artifact.creditLine || 'Acquired by The Met'}</p></div></div>
        </div>
      </div>
      {related.length > 0 && (
        <div style={{marginTop: '60px'}}><h3 style={styles.sectionTitle}>Related Artifacts</h3><div style={styles.editorialGrid}>{related.map(rel => (<div key={rel.id} className="animated-border" style={styles.editorialCard} onClick={() => navigate(`/details/${rel.id}`)}><div style={styles.cardVisualPlaceholder}><img src={rel.image} alt={rel.name} style={styles.realMuseumImage} /></div><div style={styles.cardBody}><h3 style={styles.cardTitle}>{rel.name?.substring(0, 50)}</h3><button style={styles.cardActionLink}>View →</button></div></div>))}</div></div>
      )}
    </div>
  );
}

function CuratorChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); if (message.trim()) { alert(`Curator received: "${message}". You will get a reply within 48 hours.`); setMessage(''); setSubmitted(true); setTimeout(() => setSubmitted(false), 3000); } };
  return (
    <div style={{position: 'fixed', bottom: '20px', right: '20px', zIndex: 2000}}>
      <button onClick={() => setOpen(!open)} style={{backgroundColor: '#D4AF37', border: 'none', borderRadius: '50px', padding: '12px 20px', color: '#12141A', fontWeight: 'bold', cursor: 'pointer'}}>💬 Ask Curator</button>
      {open && (<div style={{position: 'absolute', bottom: '60px', right: '0', width: '280px', backgroundColor: '#1A1D26', border: '1px solid #D4AF37', padding: '15px', borderRadius: '8px'}}><form onSubmit={handleSubmit}><textarea rows="3" placeholder="Ask about artifacts, museum hours..." value={message} onChange={(e) => setMessage(e.target.value)} style={{width: '100%', backgroundColor: '#12141A', color: '#FFF', border: '1px solid #2E3440', padding: '8px', marginBottom: '10px'}} /><button type="submit" style={styles.minimalCoreButton}>Send</button>{submitted && <p style={{fontSize: '11px', color: '#10B981', marginTop: '8px'}}>✓ Sent!</p>}</form></div>)}
    </div>
  );
}

// ============================================================
// 6. MUSEUM STAFF COMPONENTS (replaces generic users)
// ============================================================
function MuseumStaff() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        const museumStaff = data.map((user, index) => ({
          id: user.id,
          name: user.name,
          role: getStaffRole(index),
          department: getStaffDepartment(index),
          email: user.email,
          phone: user.phone,
          bio: `Dedicated ${getStaffRole(index).toLowerCase()} with ${Math.floor(Math.random() * 20) + 5} years of experience.`,
          image: getStaffImage(index),
          specialties: getSpecialties(index)
        }));
        setStaff(museumStaff);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const getStaffRole = (idx) => {
    const roles = ['Chief Curator', 'Senior Archaeologist', 'Art Conservator', 'Museum Director', 'Research Fellow', 'Exhibition Designer', 'Head of Education', 'Digital Archivist'];
    return roles[idx % roles.length];
  };

  const getStaffDepartment = (idx) => {
    const depts = ['Egyptian Antiquities', 'Greek & Roman', 'Medieval Art', 'Asian Art', 'Islamic Art', 'Modern Wing', 'Conservation Lab', 'Digital Collections'];
    return depts[idx % depts.length];
  };

  const getStaffImage = (idx) => {
    const images = [img2, img3, img4, img5, img6, img7, img8, img9];
    return images[idx % images.length];
  };

  const getSpecialties = (idx) => {
    const specialtiesList = [
      ['Hieroglyphics', 'Sarcophagus Restoration'],
      ['Ancient Pottery', 'Field Excavation'],
      ['Oil Painting Conservation', 'Fresco'],
      ['Manuscript Codicology', 'Palaeography'],
      ['Metalwork', 'Jewelry'],
      ['Textile Preservation', 'Weaving'],
      ['Digital 3D Modeling', 'VR Exhibits'],
      ['Public Engagement', 'Workshop Facilitation']
    ];
    return specialtiesList[idx % specialtiesList.length];
  };

  if (loading) return <div style={styles.systemLoader}>Loading museum staff...</div>;
  if (error) return <div style={{ color: '#EF4444', textAlign: 'center' }}>Error: {error}</div>;

  return (
    <div style={styles.fadeIn}>
      <div style={styles.sectionHeader}>
        <h2 style={styles.sectionTitle}>🏛️ Museum Staff & Leadership</h2>
        <p style={styles.sectionSubtitle}>Meet the experts preserving history</p>
      </div>
      <div style={styles.editorialGrid}>
        {staff.map(member => (
          <div key={member.id} className="animated-border staff-card" style={styles.staffCard} onClick={() => window.location.href = `/staff/${member.id}`}>
            <div style={styles.cardHeaderArea}>
              <span>STAFF ID: {member.id}</span>
              <span style={{ color: '#D4AF37' }}>{member.role}</span>
            </div>
            <div style={{ display: 'flex', gap: '15px', padding: '15px' }}>
              <img src={member.image} alt={member.name} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }} />
              <div>
                <h3 style={styles.cardTitle}>{member.name}</h3>
                <p style={{ fontSize: '13px', color: '#9CA3AF' }}>📧 {member.email}</p>
                <p style={{ fontSize: '13px', color: '#9CA3AF' }}>📁 {member.department}</p>
              </div>
            </div>
            <div style={styles.cardBody}>
              <p style={{ fontSize: '12px', color: '#D4AF37' }}>🔬 Specialties: {member.specialties.join(', ')}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StaffDetails() {
  const { id } = useParams();
  const [staffMember, setStaffMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(user => {
        const idx = user.id - 1;
        const roles = ['Chief Curator', 'Senior Archaeologist', 'Art Conservator', 'Museum Director', 'Research Fellow', 'Exhibition Designer', 'Head of Education', 'Digital Archivist'];
        const depts = ['Egyptian Antiquities', 'Greek & Roman', 'Medieval Art', 'Asian Art', 'Islamic Art', 'Modern Wing', 'Conservation Lab', 'Digital Collections'];
        const images = [img2, img3, img4, img5, img6, img7, img8, img9];
        const specialtiesList = [
          ['Hieroglyphics', 'Sarcophagus Restoration'],
          ['Ancient Pottery', 'Field Excavation'],
          ['Oil Painting Conservation', 'Fresco'],
          ['Manuscript Codicology', 'Palaeography'],
          ['Metalwork', 'Jewelry'],
          ['Textile Preservation', 'Weaving'],
          ['Digital 3D Modeling', 'VR Exhibits'],
          ['Public Engagement', 'Workshop Facilitation']
        ];
        const staff = {
          id: user.id,
          name: user.name,
          role: roles[idx % roles.length],
          department: depts[idx % depts.length],
          email: user.email,
          phone: user.phone,
          bio: `Dr. ${user.name.split(' ')[0]} has been a vital part of our museum for over a decade, leading groundbreaking research in ${depts[idx % depts.length].toLowerCase()}.`,
          image: images[idx % images.length],
          specialties: specialtiesList[idx % specialtiesList.length],
          education: 'PhD in Archaeology, Oxford University',
          publications: [`"The ${depts[idx % depts.length]} Collection: A New Perspective"`, 'Journal of Museum Studies, Vol. 45'],
          officeHours: 'Mon & Wed, 2pm–4pm (by appointment)'
        };
        setStaffMember(staff);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={styles.systemLoader}>Loading staff profile...</div>;
  if (error) return <div style={{ color: '#EF4444', textAlign: 'center' }}>Error: {error}</div>;
  if (!staffMember) return <div style={styles.systemLoader}>Staff not found.</div>;

  return (
    <div style={styles.fadeIn}>
      <button onClick={() => window.location.href = '/staff'} style={styles.editorialBackButton}>← Back to Staff Directory</button>
      <div className="animated-border" style={styles.specsFlexLayout}>
        <div style={styles.specsVisualColumn}>
          <div style={styles.showcaseBox}>
            <img src={staffMember.image} alt={staffMember.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
        <div style={styles.specsTextColumn}>
          <span style={styles.regBadge}>STAFF ID: {staffMember.id}</span>
          <h2 style={{...styles.specsMainTitle, animation: 'luxuryGlow 4s infinite'}}>{staffMember.name}</h2>
          <p style={{ fontSize: '16px', color: '#D4AF37', marginBottom: '10px' }}>{staffMember.role}, {staffMember.department}</p>
          <div style={styles.specTableMatrix}>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Email</span><span style={styles.gridRight}>{staffMember.email}</span></div>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Phone</span><span style={styles.gridRight}>{staffMember.phone}</span></div>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Education</span><span style={styles.gridRight}>{staffMember.education}</span></div>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Specialties</span><span style={styles.gridRight}>{staffMember.specialties.join(', ')}</span></div>
            <div style={styles.tableGridRow}><span style={styles.gridLeft}>Office Hours</span><span style={styles.gridRight}>{staffMember.officeHours}</span></div>
          </div>
          <div style={styles.commentSection}>
            <h4 style={styles.tableHeaderSection}>BIOGRAPHY</h4>
            <div style={styles.commentList}>
              <p style={styles.commentItem}>{staffMember.bio}</p>
              <h5 style={{ marginTop: '15px', color: '#D4AF37' }}>Selected Publications:</h5>
              {staffMember.publications.map((pub, idx) => <p key={idx} style={styles.commentItem}>📖 {pub}</p>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 7. MAIN APP WITH ROUTER
// ============================================================
export default function App() {
  const [savedVault, setSavedVault] = useLocalStorage('museum_vault', []);
  const [selectedId, setSelectedId] = useState(null);
  const toggleSave = (artifact) => {
    if (savedVault.some(item => item.id === artifact.id)) setSavedVault(savedVault.filter(item => item.id !== artifact.id));
    else setSavedVault([...savedVault, artifact]);
  };
  useTimeTheme();

  return (
    <BrowserRouter>
      <div style={styles.globalScaffold}>
        <InjectStyles />
        <LiveTicker />
        <Navbar savedCount={savedVault.length} />
        <main style={styles.viewportFrame}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/halls" element={<MuseumHalls />} />
            <Route path="/events" element={<MuseumEvents />} />
            <Route path="/artifacts" element={<ArtifactList setSelectedId={setSelectedId} savedVault={savedVault} toggleSave={toggleSave} />} />
            <Route path="/tickets" element={<TicketBooking />} />
            <Route path="/vault" element={<SavedVault savedVault={savedVault} setSelectedId={setSelectedId} toggleSave={toggleSave} />} />
            <Route path="/details/:id" element={<ArtifactDetails setSelectedId={setSelectedId} />} />
            <Route path="/staff" element={<MuseumStaff />} />
            <Route path="/staff/:id" element={<StaffDetails />} />
          </Routes>
        </main>
        <CuratorChat />
      </div>
    </BrowserRouter>
  );
}