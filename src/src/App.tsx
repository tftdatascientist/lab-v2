import { useState, useEffect, useRef, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import './App.css'

/* ===== Intersection Observer hook ===== */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) } },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useReveal()
  return <div ref={ref} className={`fade-up ${className} ${delay ? `stagger-${delay}` : ''}`}>{children}</div>
}

/* ===== NAV ===== */
function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className="nav" style={scrolled ? { borderBottomColor: 'rgba(255,255,255,0.08)' } : undefined}>
      <div className="nav-inner">
        <a href="#" className="nav-brand">
          <span className="dot" />
          LAB
        </a>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          <a href="#uslugi" onClick={() => setOpen(false)}>Uslugi</a>
          <a href="#cennik" onClick={() => setOpen(false)}>Cennik</a>
          <a href="#demo" onClick={() => setOpen(false)}>Demo</a>
          <a href="#kontakt" onClick={() => setOpen(false)} className="nav-cta">Porozmawiajmy</a>
        </div>
        <button className="nav-mobile-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}

/* ===== HERO ===== */
function Hero() {
  return (
    <section className="hero" id="start">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="hero-badge">
          <span className="pulse" />
          Automatyzacja dla lokalnych firm
        </div>
        <h1>
          Twoja firma na<br />
          <span className="accent">autopilocie</span>
        </h1>
        <p className="hero-sub">
          Chatboty AI, automatyczne odpowiedzi, umawianie wizyt i obsługa klienta —
          bez zatrudniania dodatkowych ludzi. Technologia, która pracuje gdy Ty śpisz.
        </p>
        <div className="hero-actions">
          <a href="#kontakt" className="btn-primary">
            Umów bezpłatną konsultację →
          </a>
          <a href="#demo" className="btn-secondary">
            Zobacz demo chatbota
          </a>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="num">73%</div>
            <div className="label">szybsza obsługa klienta</div>
          </div>
          <div className="hero-stat">
            <div className="num">24/7</div>
            <div className="label">dostępność chatbota</div>
          </div>
          <div className="hero-stat">
            <div className="num">+40%</div>
            <div className="label">więcej umówionych wizyt</div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ===== SERVICES ===== */
/* ===== Material Symbol helper ===== */
function MIcon({ name }: { name: string }) {
  return <span className="material-symbols-outlined">{name}</span>
}

const services = [
  {
    icon: 'smart_toy',
    title: 'Chatboty AI',
    desc: 'Inteligentny asystent na Twojej stronie i w social mediach. Odpowiada na pytania, zbiera leady, umawia wizyty — automatycznie.',
  },
  {
    icon: 'bolt',
    title: 'Automatyzacja procesów',
    desc: 'Powtarzalne zadania? Faktury, przypomnienia, follow-upy, raporty — wszystko działa samo, bez Twojego udziału.',
  },
  {
    icon: 'monitoring',
    title: 'Analityka i raporty',
    desc: 'Dashboard z kluczowymi metrykami Twojego biznesu. Wiesz co działa, a co wymaga poprawy — w czasie rzeczywistym.',
  },
  {
    icon: 'hub',
    title: 'Integracja z narzędziami',
    desc: 'Łączymy Twoje istniejące narzędzia — kalendarz, CRM, social media, maile — w jeden sprawny ekosystem.',
  },
  {
    icon: 'target',
    title: 'Lead generation',
    desc: 'Automatyczne pozyskiwanie i kwalifikowanie potencjalnych klientów. Chatbot rozmawia, system filtruje, Ty zamykasz.',
  },
  {
    icon: 'build',
    title: 'Wsparcie i rozwój',
    desc: 'Nie zostawiamy Cię z technologią — szkolimy, wspieramy i rozwijamy systemy wraz z Twoim biznesem.',
  },
]

function Services() {
  return (
    <section className="services" id="uslugi">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-label">Co robimy</div>
            <h2 className="section-title">Automatyzacja dopasowana do Ciebie</h2>
            <p className="section-desc">
              Nie sprzedajemy gotowych paczek. Analizujemy Twój biznes i budujemy rozwiązania,
              które naprawdę oszczędzają Twój czas i pieniądze.
            </p>
          </div>
        </Reveal>
        <div className="services-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i < 6 ? i + 1 : 6}>
              <div className="service-card">
                <div className="service-icon"><MIcon name={s.icon} /></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===== PRICING ===== */
function Pricing() {
  return (
    <section id="cennik">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-label">Cennik</div>
            <h2 className="section-title">Proste zasady, jasne ceny</h2>
            <p className="section-desc">
              Wybierz pakiet i zacznij automatyzować. Bez ukrytych kosztów, z pełnym wsparciem.
            </p>
          </div>
        </Reveal>
        <div className="pricing-grid">
          <Reveal delay={1}>
            <div className="price-card">
              <div className="price-name">Starter</div>
              <div className="price-desc">Dla firm zaczynających z automatyzacją</div>
              <div className="price-amount">
                <span className="currency">PLN</span>1 490
              </div>
              <div className="price-period">miesięcznie · bez zobowiązań</div>
              <div className="price-features">
                <div className="price-feature"><span className="check">✓</span> Chatbot AI na stronie www</div>
                <div className="price-feature"><span className="check">✓</span> Automatyczne odpowiedzi 24/7</div>
                <div className="price-feature"><span className="check">✓</span> Integracja z kalendarzem</div>
                <div className="price-feature"><span className="check">✓</span> Powiadomienia e-mail o leadach</div>
                <div className="price-feature"><span className="check">✓</span> Raport miesięczny</div>
                <div className="price-feature"><span className="check">✓</span> Wsparcie techniczne (pn-pt)</div>
              </div>
              <button className="price-btn secondary" onClick={() => document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' })}>
                Wybierz Starter
              </button>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="price-card featured">
              <div className="price-badge">Popularny</div>
              <div className="price-name">Business</div>
              <div className="price-desc">Pełna automatyzacja dla rosnących firm</div>
              <div className="price-amount">
                <span className="currency">PLN</span>3 490
              </div>
              <div className="price-period">miesięcznie · bez zobowiązań</div>
              <div className="price-features">
                <div className="price-feature"><span className="check">✓</span> Wszystko ze Starter +</div>
                <div className="price-feature"><span className="check">✓</span> Chatbot na social media (FB, IG)</div>
                <div className="price-feature"><span className="check">✓</span> Automatyzacja follow-upów</div>
                <div className="price-feature"><span className="check">✓</span> Integracja z CRM</div>
                <div className="price-feature"><span className="check">✓</span> Lead scoring i kwalifikacja</div>
                <div className="price-feature"><span className="check">✓</span> Dashboard analityczny</div>
                <div className="price-feature"><span className="check">✓</span> Priorytetowe wsparcie 7 dni</div>
                <div className="price-feature"><span className="check">✓</span> Dedykowany opiekun projektu</div>
              </div>
              <button className="price-btn primary" onClick={() => document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' })}>
                Wybierz Business →
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ===== CHATBOT DEMO ===== */
interface ChatMessage {
  id: number
  text: string
  sender: 'bot' | 'user'
}

const botResponses: Record<string, string> = {
  'godziny': 'Nasz salon jest otwarty od poniedziałku do piątku w godzinach 9:00–18:00 oraz w soboty 10:00–14:00. Czy chcesz umówić wizytę?',
  'wizyta': 'Świetnie! Mam wolne terminy na ten tydzień: środa 14:00, czwartek 10:00 i piątek 16:00. Który Ci najbardziej pasuje?',
  'cennik': 'Nasze usługi zaczynają się od 150 PLN. Szczegółowy cennik znajdziesz na stronie. Mogę pomóc wybrać odpowiednią usługę — powiedz mi czego szukasz!',
  'kontakt': 'Możesz do nas zadzwonić pod numer 500-100-200 lub napisać na kontakt@salon-example.pl. Chcesz żebym przekazał komuś Twoje dane?',
}

function getResponse(input: string): string {
  const lower = input.toLowerCase()
  for (const [key, resp] of Object.entries(botResponses)) {
    if (lower.includes(key)) return resp
  }
  return 'Dziękuję za wiadomość! Czy mogę pomóc z czymś konkretnym? Zapytaj o godziny otwarcia, cennik, umówienie wizyty lub dane kontaktowe.'
}

function ChatbotDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, text: 'Cześć! 👋 Jestem asystentem salonu. Mogę pomóc Ci umówić wizytę, sprawdzić godziny otwarcia lub odpowiedzieć na pytania. Jak mogę pomóc?', sender: 'bot' },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const messagesRef = useRef<HTMLDivElement>(null)

  const scrollBottom = () => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }

  useEffect(scrollBottom, [messages, typing])

  const send = (text?: string) => {
    const msg = text || input.trim()
    if (!msg) return
    const userMsg: ChatMessage = { id: Date.now(), text: msg, sender: 'user' }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      setTyping(false)
      const botMsg: ChatMessage = { id: Date.now() + 1, text: getResponse(msg), sender: 'bot' }
      setMessages(prev => [...prev, botMsg])
    }, 1200 + Math.random() * 800)
  }

  const suggestions = ['Godziny otwarcia', 'Umów wizytę', 'Cennik', 'Kontakt']

  return (
    <section className="chatbot-section" id="demo">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-label">Demo</div>
            <h2 className="section-title">Zobacz jak działa chatbot</h2>
            <p className="section-desc">
              To nie jest teoria — kliknij i porozmawiaj z prawdziwym botem.
              Taki może pracować na Twojej stronie już za tydzień.
            </p>
          </div>
        </Reveal>
        <div className="chatbot-layout">
          <Reveal delay={1}>
            <div className="chatbot-info">
              <h3>Dlaczego chatbot zmienia grę?</h3>
              <div className="chatbot-features">
                <div className="chatbot-feat">
                  <div className="chatbot-feat-icon"><MIcon name="timer" /></div>
                  <div className="chatbot-feat-text">
                    <strong>Odpowiedź w 2 sekundy</strong>
                    <span>Klient nie czeka — dostaje odpowiedź natychmiast, o każdej porze dnia i nocy.</span>
                  </div>
                </div>
                <div className="chatbot-feat">
                  <div className="chatbot-feat-icon"><MIcon name="psychology" /></div>
                  <div className="chatbot-feat-text">
                    <strong>Uczy się Twojego biznesu</strong>
                    <span>Trenowany na Twoich danych — zna cennik, usługi, FAQ i potrafi prowadzić naturalną rozmowę.</span>
                  </div>
                </div>
                <div className="chatbot-feat">
                  <div className="chatbot-feat-icon"><MIcon name="trending_up" /></div>
                  <div className="chatbot-feat-text">
                    <strong>Zbiera leady 24/7</strong>
                    <span>Każda rozmowa to potencjalny klient. Bot kwalifikuje i przekazuje najlepsze leady do Ciebie.</span>
                  </div>
                </div>
                <div className="chatbot-feat">
                  <div className="chatbot-feat-icon"><MIcon name="share" /></div>
                  <div className="chatbot-feat-text">
                    <strong>Integruje się ze wszystkim</strong>
                    <span>Kalendarz, CRM, Facebook Messenger, Instagram DM — jeden bot, wszystkie kanały.</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="chatbot-window">
              <div className="chatbot-header">
                <div className="chatbot-avatar"><MIcon name="smart_toy" /></div>
                <div className="chatbot-header-info">
                  <div className="name">Asystent Salonu</div>
                  <div className="status">Online</div>
                </div>
              </div>
              <div className="chatbot-messages" ref={messagesRef}>
                <AnimatePresence>
                  {messages.map(m => (
                    <motion.div
                      key={m.id}
                      className={`msg ${m.sender}`}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {m.text}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {typing && (
                  <motion.div
                    className="msg typing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="typing-dots">
                      <span /><span /><span />
                    </div>
                  </motion.div>
                )}
                {messages.length === 1 && !typing && (
                  <motion.div
                    style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {suggestions.map(s => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        style={{
                          padding: '6px 14px',
                          borderRadius: 100,
                          border: '1px solid var(--border-hover)',
                          background: 'transparent',
                          color: 'var(--accent-light)',
                          fontSize: 13,
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          fontFamily: 'var(--font-body)',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.borderColor = 'var(--accent)'
                          e.currentTarget.style.background = 'var(--accent-subtle)'
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.borderColor = 'var(--border-hover)'
                          e.currentTarget.style.background = 'transparent'
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
              <div className="chatbot-input-area">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && send()}
                  placeholder="Napisz wiadomość..."
                  disabled={typing}
                />
                <button className="chatbot-send" onClick={() => send()} disabled={typing} aria-label="Wyślij">
                  ↑
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ===== CONTACT ===== */
function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="kontakt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-label">Kontakt</div>
            <h2 className="section-title">Porozmawiajmy o Twoim biznesie</h2>
            <p className="section-desc">
              Bezpłatna konsultacja, konkretne rekomendacje, zero zobowiązań.
              Napisz — odezwiemy się w ciągu 24h.
            </p>
          </div>
        </Reveal>
        <div className="contact-layout">
          <Reveal delay={1}>
            <div>
              <p className="section-desc">
                Każdy biznes jest inny. Dlatego zaczynamy od rozmowy — żeby zrozumieć
                co naprawdę możemy dla Ciebie zautomatyzować i jaki da to efekt.
              </p>
              <div className="contact-info-items">
                <div className="contact-item">
                  <div className="contact-item-icon"><MIcon name="mail" /></div>
                  <div>
                    <strong>E-mail</strong>
                    <span>kontakt@lokalna-automatyzacja.pl</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon"><MIcon name="call" /></div>
                  <div>
                    <strong>Telefon</strong>
                    <span>+48 500 100 200</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon"><MIcon name="location_on" /></div>
                  <div>
                    <strong>Lokalizacja</strong>
                    <span>Pracujemy zdalnie z firmami w całej Polsce</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon"><MIcon name="schedule" /></div>
                  <div>
                    <strong>Czas odpowiedzi</strong>
                    <span>Do 24 godzin w dni robocze</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="contact-form">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', padding: '40px 0' }}
                >
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
                    Wiadomość wysłana!
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
                    Odezwiemy się najszybciej jak to możliwe.<br />Sprawdź skrzynkę — wyślemy potwierdzenie.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Imię i nazwisko</label>
                      <input id="name" type="text" placeholder="Jan Kowalski" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">E-mail</label>
                      <input id="email" type="email" placeholder="jan@firma.pl" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Telefon</label>
                      <input id="phone" type="tel" placeholder="+48 ..." />
                    </div>
                    <div className="form-group">
                      <label htmlFor="pkg">Interesuje mnie</label>
                      <select id="pkg" defaultValue="">
                        <option value="" disabled>Wybierz pakiet...</option>
                        <option value="starter">Pakiet Starter</option>
                        <option value="business">Pakiet Business</option>
                        <option value="custom">Nie wiem jeszcze</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="msg">Twoja wiadomość</label>
                    <textarea
                      id="msg"
                      placeholder="Opisz krótko swój biznes i czego szukasz..."
                      rows={4}
                    />
                  </div>
                  <button type="submit" className="form-submit">
                    Wyślij wiadomość →
                  </button>
                  <p className="form-note">
                    Odpowiadamy w ciągu 24h. Twoje dane są bezpieczne i nie udostępniamy ich nikomu.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ===== FOOTER ===== */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="dot" />
          Lokalna Automatyzacja Biznesu
        </div>
        <div className="footer-copy">
          © {new Date().getFullYear()} LAB · Wszelkie prawa zastrzeżone
        </div>
      </div>
    </footer>
  )
}

/* ===== APP ===== */
export default function App() {
  return (
    <div className="page">
      <Nav />
      <Hero />
      <div className="section-divider" />
      <Services />
      <div className="section-divider" />
      <Pricing />
      <div className="section-divider" />
      <ChatbotDemo />
      <div className="section-divider" />
      <Contact />
      <Footer />
    </div>
  )
}
