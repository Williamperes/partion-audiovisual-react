import { useState } from 'react';
import { company, services, highlights, eventTypes, stats, testimonials } from './data.js';

function whatsappLink(message) {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}

function Header({ page, setPage }) {
  const [open, setOpen] = useState(false);

  function goTo(nextPage) {
    setPage(nextPage);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <header className="site-header">
      <div className="container header-content">
        <button className="brand" onClick={() => goTo('home')}>
          <img src="/logo-partion.png" alt="Logo PARTION Audiovisual" />
          <div>
            <strong>PARTION</strong>
            <small>Sonorização • Iluminação • LED</small>
          </div>
        </button>

        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Abrir navegação">
          ☰
        </button>

        <nav className={open ? 'open' : ''}>
          <button className={page === 'home' ? 'active' : ''} onClick={() => goTo('home')}>Início</button>
          <button className={page === 'services' ? 'active' : ''} onClick={() => goTo('services')}>Serviços</button>
          <button className={page === 'events' ? 'active' : ''} onClick={() => goTo('events')}>Eventos</button>
          <button className={page === 'about' ? 'active' : ''} onClick={() => goTo('about')}>Sobre</button>
          <button className={page === 'contact' ? 'active' : ''} onClick={() => goTo('contact')}>Contato</button>
        </nav>

        <a
          className="header-cta"
          href={whatsappLink('Olá! Gostaria de solicitar um orçamento para meu evento.')}
          target="_blank"
          rel="noreferrer"
        >
          Pedir orçamento
        </a>
      </div>
    </header>
  );
}

function Hero({ setPage }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">@partion_audiovisual</span>
          <h1>Som, luz e impacto visual para eventos que precisam impressionar.</h1>
          <p>
            {company.headline} 💥 <br />
            A PARTION oferece soluções em sonorização, iluminação e painéis de LED para transformar seu evento em uma experiência marcante.
          </p>

          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={whatsappLink('Olá! Quero pedir um orçamento para sonorização, iluminação ou painel de LED.')}
              target="_blank"
              rel="noreferrer"
            >
              Solicitar orçamento
            </a>
            <button className="btn btn-secondary" onClick={() => setPage('services')}>
              Conhecer serviços
            </button>
          </div>

          <div className="hero-points">
            {highlights.map((item) => (
              <span key={item}>✓ {item}</span>
            ))}
          </div>
        </div>

        <div className="hero-card">
          <img src="/partion_light.png" alt="Logo PARTION" className="hero-logo" />
          <strong>{company.tagline}</strong>
          <p>Estrutura profissional para entregar qualidade, presença e segurança em cada evento.</p>

          <div className="stats-grid">
            {stats.map((item) => (
              <div key={item.label}>
                <b>{item.value}</b>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage({ setPage }) {
  return (
    <>
      <Hero setPage={setPage} />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Destaques</span>
            <h2>Estrutura que valoriza o seu evento</h2>
            <p>
              A PARTION trabalha com soluções completas para que cada evento tenha presença,
              qualidade técnica e resultado visual marcante.
            </p>
          </div>

          <div className="feature-grid">
            {services.slice(0, 3).map((service) => (
              <article key={service.id} className="feature-card">
                <div className="feature-icon">◆</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-content">
          <div>
            <span className="eyebrow">Atendimento rápido</span>
            <h2>Peça seu orçamento direto pelo WhatsApp</h2>
            <p>Atendimento prático para entender o seu evento e montar a estrutura ideal.</p>
          </div>
          <a
            className="btn btn-primary"
            href={whatsappLink('Olá! Quero um orçamento para meu evento com a PARTION.')}
            target="_blank"
            rel="noreferrer"
          >
            Chamar no WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

function ServicesPage() {
  return (
    <section className="section page-section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Serviços</span>
          <h1>O que a PARTION oferece</h1>
          <p>Estrutura técnica, visual e operacional para diferentes tipos de eventos.</p>
        </div>

        <div className="service-list">
          {services.map((service) => (
            <article key={service.id} className="service-card">
              <div className="service-top">
                <span className="service-badge">{service.title}</span>
              </div>
              <p>{service.text}</p>
              <a
                href={whatsappLink(`Olá! Quero saber mais sobre ${service.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Solicitar esse serviço →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventsPage() {
  return (
    <section className="section page-section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Eventos</span>
          <h1>Eventos atendidos</h1>
          <p>Montamos soluções sob medida conforme o porte, objetivo e perfil do evento.</p>
        </div>

        <div className="event-grid">
          {eventTypes.map((item) => (
            <article key={item} className="event-card">
              <span>•</span>
              <strong>{item}</strong>
            </article>
          ))}
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article key={item.name} className="testimonial-card">
              <p>“{item.text}”</p>
              <strong>{item.name}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <section className="section page-section">
      <div className="container about-grid">
        <div className="about-panel">
          <img src="/logo-partion.png" alt="Logo PARTION Audiovisual" />
        </div>

        <div className="about-copy">
          <span className="eyebrow">Sobre a empresa</span>
          <h1>PARTION Audiovisual</h1>
          <p>
            A PARTION atua com foco em <strong>sonorização, iluminação e painéis de LED</strong>,
            entregando estrutura profissional para eventos sociais, corporativos e apresentações.
          </p>
          <p>
            O objetivo é unir técnica, organização e impacto visual para que cada cliente
            tenha um evento com resultado marcante e atendimento de quem realmente entende.
          </p>

          <ul className="about-list">
            <li>Estrutura profissional para diferentes portes de evento</li>
            <li>Atendimento personalizado</li>
            <li>Agilidade no orçamento</li>
            <li>Contato direto pelo Instagram e WhatsApp</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="section page-section">
      <div className="container contact-grid">
        <div className="contact-card">
          <span className="eyebrow">Contato</span>
          <h1>Vamos falar sobre o seu evento?</h1>
          <p>Entre em contato e solicite um orçamento conforme a sua necessidade.</p>

          <div className="contact-list">
            <a href={whatsappLink('Olá! Quero solicitar um orçamento para um evento.') } target="_blank" rel="noreferrer">
              WhatsApp: {company.phone}
            </a>
            <a href={company.instagram} target="_blank" rel="noreferrer">
              Instagram: {company.handle}
            </a>
            <a href={`mailto:${company.email}`}>
              E-mail: {company.email}
            </a>
            <span>Cidade/Região: {company.city}</span>
          </div>
        </div>

        <div className="contact-side">
          <h3>Áreas de atuação</h3>
          <div className="contact-tags">
            <span>Sonorização</span>
            <span>Iluminação</span>
            <span>Painéis de LED</span>
            <span>Eventos corporativos</span>
            <span>Casamentos</span>
            <span>Formaturas</span>
          </div>

          <a
            className="btn btn-primary full-width"
            href={whatsappLink('Olá! Gostaria de falar com a PARTION sobre meu evento.')}
            target="_blank"
            rel="noreferrer"
          >
            Falar agora
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer({ setPage }) {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <button className="footer-brand" onClick={() => setPage('home')}>
          <img src="/logo-partion.png" alt="Logo PARTION" />
          <div>
            <strong>PARTION Audiovisual</strong>
            <small>Som, luz e experiência para o seu evento</small>
          </div>
        </button>

        <div className="footer-links">
          <button onClick={() => setPage('services')}>Serviços</button>
          <button onClick={() => setPage('events')}>Eventos</button>
          <button onClick={() => setPage('about')}>Sobre</button>
          <button onClick={() => setPage('contact')}>Contato</button>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="app-shell">
      <Header page={page} setPage={setPage} />

      {page === 'home' && <HomePage setPage={setPage} />}
      {page === 'services' && <ServicesPage />}
      {page === 'events' && <EventsPage />}
      {page === 'about' && <AboutPage />}
      {page === 'contact' && <ContactPage />}

      <Footer setPage={setPage} />
    </div>
  );
}
