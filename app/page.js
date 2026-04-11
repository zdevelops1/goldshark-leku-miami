'use client';
import { useState } from 'react';

export default function Page() {
  const [lang, setLang] = useState('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '', sent: false });

  function handleSubmit(e) {
    e.preventDefault();
    setFormState(prev => ({ ...prev, sent: true }));
  }

  const t = {
    menu: lang === 'en' ? 'Menu' : 'Menú',
    about: lang === 'en' ? 'About' : 'Nosotros',
    gallery: lang === 'en' ? 'Gallery' : 'Galería',
    contact: lang === 'en' ? 'Contact' : 'Contacto',
    viewMenu: lang === 'en' ? 'View Menu' : 'Ver Menú',
    contactUs: lang === 'en' ? 'Contact Us' : 'Contáctanos',
    tagline: lang === 'en' ? 'Pintxos, txakoli & the art of Basque cooking' : 'Cocina auténtica de Basque en Allapattah, Miami',
    ourMenu: lang === 'en' ? 'Our Menu' : 'Nuestro Menú',
    ourStory: lang === 'en' ? 'Our Story' : 'Nuestra Historia',
    photoGallery: lang === 'en' ? 'Photo Gallery' : 'Galería de Fotos',
    getInTouch: lang === 'en' ? 'Get In Touch' : 'Contáctanos',
    yourName: lang === 'en' ? 'Your Name' : 'Tu Nombre',
    yourEmail: lang === 'en' ? 'Your Email' : 'Tu Email',
    yourMessage: lang === 'en' ? 'Your Message' : 'Tu Mensaje',
    send: lang === 'en' ? 'Send Message' : 'Enviar Mensaje',
    sent: lang === 'en' ? 'Message sent! We will be in touch.' : '¡Mensaje enviado! Pronto te contactaremos.',
    hours: lang === 'en' ? 'Hours' : 'Horario',
    hoursVal: lang === 'en' ? 'Mon–Sun: 11am – 10pm' : 'Lun–Dom: 11am – 10pm',
    address: lang === 'en' ? 'Address' : 'Dirección',
    addressVal: 'Allapattah, Miami, FL',
    phone: lang === 'en' ? 'Phone' : 'Teléfono',
    email: lang === 'en' ? 'Email' : 'Correo',
    rights: lang === 'en' ? 'All rights reserved' : 'Todos los derechos reservados',
    by: lang === 'en' ? 'Website by' : 'Sitio web por',
    neighborhood: lang === 'en' ? 'Allapattah • Miami, FL' : 'Allapattah • Miami, FL',
  };

  return (
    <div style={{ backgroundColor: '#f0f7ff', color: '#012a4a', minHeight: '100vh' }}>

      {/* ── NAV ── */}
      <nav style={{ backgroundColor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(10px)', position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, borderBottom: '1px solid rgba(128,128,128,0.15)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
          <a href="/" style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1.4rem', color: '#0077b6', textDecoration: 'none', letterSpacing: '-0.01em' }}>
            Leku Miami
          </a>
          {/* Desktop links */}
          <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="hidden md:flex">
            {['menu','about','gallery','contact'].map(k => (
              <a key={k} href={'#'+k} style={{ color: '#012a4a', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600, opacity: 0.85 }}
                 onMouseEnter={e => e.target.style.opacity=1} onMouseLeave={e => e.target.style.opacity=0.85}>
                {t[k]}
              </a>
            ))}
            <button onClick={() => setLang(lang==='en'?'es':'en')}
              style={{ background: 'none', border: '1.5px solid #0077b6', borderRadius: 4, padding: '4px 12px', color: '#0077b6', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.05em' }}>
              {lang === 'en' ? 'ES' : 'EN'}
            </button>
          </div>
          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, color: '#012a4a' }}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                        : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
            </svg>
          </button>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ backgroundColor: '#ffffff', borderTop: '1px solid rgba(128,128,128,0.15)', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {['menu','about','gallery','contact'].map(k => (
              <a key={k} href={'#'+k} onClick={() => setMenuOpen(false)}
                 style={{ color: '#012a4a', textDecoration: 'none', fontSize: '1rem', fontWeight: 600 }}>
                {t[k]}
              </a>
            ))}
            <button onClick={() => { setLang(lang==='en'?'es':'en'); setMenuOpen(false); }}
              style={{ background: 'none', border: '1.5px solid #0077b6', borderRadius: 4, padding: '6px 16px', color: '#0077b6', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer', alignSelf: 'flex-start' }}>
              {lang === 'en' ? 'Español' : 'English'}
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      
      <section id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 68 }}>
        <img src="https://images.unsplash.com/photo-1547592166-23ac45744acd?w=1920&q=80&fit=crop&auto=format" alt="Leku Miami - Basque restaurant in Allapattah Miami"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(1,42,74,0.4), rgba(1,42,74,0.8))' }}></div>
        <div style={{ position: 'relative', textAlign: 'center', padding: '48px 24px', maxWidth: 800, margin: '0 auto' }}>
          <span style={{ display: 'inline-block', backgroundColor: '#00b4d8', color: '#012a4a', padding: '6px 18px', borderRadius: 2, fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 24 }}>
            Basque · Allapattah
          </span>
          <h1 style={{ fontFamily: 'Nunito, serif', fontSize: 'clamp(2.5rem, 8vw, 5.5rem)', fontWeight: 900, color: '#fff', lineHeight: 1.05, marginBottom: 20, textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
            Leku Miami
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', color: 'rgba(255,255,255,0.88)', marginBottom: 40, lineHeight: 1.6 }}>
            {t.tagline}
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#menu" className="btn-primary">{t.viewMenu}</a>
            <a href="#contact" className="btn-outline">{t.contactUs}</a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ backgroundColor: '#e1efff', padding: '80px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>
            Allapattah • Miami, FL
          </p>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, marginBottom: 24, lineHeight: 1.2 }}>
            {t.ourStory}
          </h2>
          <div style={{ width: 60, height: 3, backgroundColor: '#0077b6', margin: '0 auto 32px' }}></div>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#4a7090', maxWidth: 700, margin: '0 auto 32px' }}>
            Leku Miami has been a beloved fixture in Allapattah, serving authentic Basque cuisine to Miami\'s diverse community. Every dish is prepared with care, passion, and the finest ingredients we can source.
          </p>
          <div style={{ display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap', marginTop: 40 }}>
            {[
              { n: 'Allapattah', l: lang==='en'?'Neighborhood':'Vecindario' },
              { n: 'Basque', l: lang==='en'?'Cuisine':'Cocina' },
              { n: 'Miami, FL', l: lang==='en'?'Location':'Ubicación' },
            ].map(item => (
              <div key={item.n} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Nunito, serif', fontSize: '1.4rem', fontWeight: 700, color: '#0077b6' }}>{item.n}</div>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#4a7090', marginTop: 4 }}>{item.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MENU ── */}
      <section id="menu" style={{ backgroundColor: '#f0f7ff', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>
              Leku Miami
            </p>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
              {t.ourMenu}
            </h2>
            <div style={{ width: 60, height: 3, backgroundColor: '#0077b6', margin: '0 auto' }}></div>
          </div>
          <div>
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: 'Nunito, serif', fontSize: '1.5rem', fontWeight: 700, color: '#0077b6', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #c8e0f4' }}>
              Pintxos
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Pintxos Selection</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$16</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>5 pieces of rotating Basque small bites</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Gilda</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$9</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Olive, anchovy, guindilla pepper skewer</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Bacalao al Pil Pil</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$18</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Salt cod in emulsified olive oil sauce</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Txangurro</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$22</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Stuffed spider crab, Basque style</p>
              </div>
            </div>
          </div>
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: 'Nunito, serif', fontSize: '1.5rem', fontWeight: 700, color: '#0077b6', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #c8e0f4' }}>
              Mains
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Marmitako</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$22</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Basque tuna and potato stew, piquillo peppers</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Merluza en Salsa Verde</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$25</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Hake in herb and clam sauce</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Txuleta</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$55</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>40-day aged Basque T-bone, wood-fired</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Kokotxas al Pil Pil</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$26</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Cod cheeks in olive oil, garlic emulsion</p>
              </div>
            </div>
          </div>
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: 'Nunito, serif', fontSize: '1.5rem', fontWeight: 700, color: '#0077b6', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #c8e0f4' }}>
              Cheese & Desserts
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Idiazabal con Membrillo</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$12</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Smoked sheep cheese, quince paste</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Burnt Basque Cheesecake</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$9</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>The original La Viña recipe, creamy center</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Pantxineta</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$8</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Puff pastry, pastry cream, almond flakes</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Arroz con Leche Vasco</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$7</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Creamy rice pudding, cinnamon, lemon</p>
              </div>
            </div>
          </div>
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: 'Nunito, serif', fontSize: '1.5rem', fontWeight: 700, color: '#0077b6', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #c8e0f4' }}>
              Wines & Txakoli
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Txakoli por Copa</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$12</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Crisp Basque white wine, poured from height</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Rioja Reserva</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$14</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Tempranillo from La Rioja, ask sommelier</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Sidra Natural</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$8</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Basque dry apple cider, traditional pour</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #c8e0f4', borderRadius: 8, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                  <h4 style={{ fontFamily: 'Nunito, serif', fontWeight: 700, fontSize: '1rem', color: '#012a4a', lineHeight: 1.3, flex: 1 }}>Patxaran</h4>
                  <span style={{ color: '#0077b6', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>$9</span>
                </div>
                <p style={{ color: '#4a7090', fontSize: '0.875rem', lineHeight: 1.6 }}>Sloe berry liqueur from Navarra, on ice</p>
              </div>
            </div>
          </div></div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" style={{ backgroundColor: '#e1efff', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
              {t.photoGallery}
            </h2>
            <div style={{ width: 60, height: 3, backgroundColor: '#0077b6', margin: '0 auto' }}></div>
          </div>
          
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
          
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80&fit=crop&auto=format" alt="Leku Miami food photo 1"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=850&q=80&fit=crop&auto=format" alt="Leku Miami food photo 2"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900&q=80&fit=crop&auto=format" alt="Leku Miami food photo 3"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=950&q=80&fit=crop&auto=format" alt="Leku Miami food photo 4"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1000&q=80&fit=crop&auto=format" alt="Leku Miami food photo 5"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
          <div style={{ position: 'relative', paddingBottom: '75%', overflow: 'hidden', borderRadius: 8 }}>
            <img src="https://images.unsplash.com/photo-1558030006-450675393462?w=1050&q=80&fit=crop&auto=format" alt="Leku Miami food photo 6"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform='scale(1.05)'}
              onMouseLeave={e => e.target.style.transform='scale(1)'}
            />
          </div>
        </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ backgroundColor: '#f0f7ff', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
              {t.getInTouch}
            </h2>
            <div style={{ width: 60, height: 3, backgroundColor: '#0077b6', margin: '0 auto' }}></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
            {/* Info */}
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                {[
                  { label: t.phone, val: <a href="tel:3054320199" style={{ color: '#0077b6', textDecoration: 'none', fontWeight: 600 }}>(305) 432-0199</a> },
                  { label: t.email, val: <a href="mailto:info@lekumiami.com" style={{ color: '#0077b6', textDecoration: 'none', fontWeight: 600 }}>info@lekumiami.com</a> },
                  { label: t.address, val: t.addressVal },
                  { label: t.hours, val: t.hoursVal },
                ].map(item => (
                  <div key={item.label}>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#0077b6', fontWeight: 700, marginBottom: 6 }}>{item.label}</div>
                    <div style={{ color: '#4a7090', fontSize: '1rem' }}>{item.val}</div>
                  </div>
                ))}
              </div>
              <a href="https://wa.me/3054320199" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 32, backgroundColor: '#25D366', color: '#fff', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem' }}>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.657 0-3.217-.48-4.527-1.303l-.325-.19-3.366 1.001.96-3.514-.207-.343A7.96 7.96 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"/>
                </svg>
                WhatsApp
              </a>
            </div>
            {/* Form */}
            <div>
              {formState.sent ? (
                <div style={{ padding: 24, backgroundColor: '#ffffff', borderRadius: 8, textAlign: 'center', border: '1px solid #c8e0f4' }}>
                  <p style={{ color: '#0077b6', fontWeight: 600, fontSize: '1.1rem' }}>{t.sent}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    { key: 'name', label: t.yourName, type: 'text' },
                    { key: 'email', label: t.yourEmail, type: 'email' },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4a7090', marginBottom: 6 }}>{f.label}</label>
                      <input type={f.type} required value={formState[f.key]}
                        onChange={e => setFormState(prev => ({ ...prev, [f.key]: e.target.value }))}
                        style={{ width: '100%', padding: '12px 16px', backgroundColor: '#ffffff', border: '1.5px solid #9dc4e0', borderRadius: 6, color: '#012a4a', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }} />
                    </div>
                  ))}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4a7090', marginBottom: 6 }}>{t.yourMessage}</label>
                    <textarea required rows={4} value={formState.message}
                      onChange={e => setFormState(prev => ({ ...prev, message: e.target.value }))}
                      style={{ width: '100%', padding: '12px 16px', backgroundColor: '#ffffff', border: '1.5px solid #9dc4e0', borderRadius: 6, color: '#012a4a', fontSize: '0.95rem', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
                    {t.send}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ backgroundColor: '#012a4a', color: '#fff', padding: '56px 24px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ fontFamily: 'Nunito, serif', fontSize: '1.6rem', fontWeight: 700, color: '#0077b6', marginBottom: 12 }}>Leku Miami</div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.7 }}>Allapattah, Miami, FL</p>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#0077b6', marginBottom: 16, fontWeight: 700 }}>Contact</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <a href="tel:3054320199" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', fontSize: '0.9rem' }}>(305) 432-0199</a>
                <a href="mailto:info@lekumiami.com" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', fontSize: '0.9rem' }}>info@lekumiami.com</a>
                <a href="https://wa.me/3054320199" style={{ color: '#25D366', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>WhatsApp</a>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#0077b6', marginBottom: 16, fontWeight: 700 }}>Hours</div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.8 }}>Mon – Friday: 11am – 10pm<br/>Saturday – Sunday: 10am – 11pm</p>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>© 2026 Leku Miami. {t.rights}.</p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
              {t.by}{' '}
              <a href="https://goldshark-marketing.com" target="_blank" rel="noopener noreferrer"
                 style={{ color: '#0077b6', textDecoration: 'none', fontWeight: 600 }}>
                GoldShark Marketing
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ── Floating WhatsApp button ── */}
      <a href="https://wa.me/3054320199" target="_blank" rel="noopener noreferrer"
        style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 999, backgroundColor: '#25D366', borderRadius: '50%', width: 60, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(37,211,102,0.4)', textDecoration: 'none' }}
        aria-label="WhatsApp">
        <svg width="28" height="28" fill="white" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.657 0-3.217-.48-4.527-1.303l-.325-.19-3.366 1.001.96-3.514-.207-.343A7.96 7.96 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"/>
        </svg>
      </a>

    </div>
  );
}
