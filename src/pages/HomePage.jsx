import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Mail, Menu, X } from 'lucide-react';
import { EXPERIENCE, SKILLS } from '../data/siteData';
import { useSiteConfig } from '../lib/useSiteConfig';
import './portfolio.css';

const navItems = [
  ['Sobre mí', 'sobre-mi'],
  ['Proyectos', 'proyectos'],
  ['Experiencia', 'experiencia'],
  ['Contacto', 'contacto'],
];

export default function HomePage() {
  const { profile, projects, modules, avatarUrl } = useSiteConfig();
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = (projects || []).filter((project) => project.is_visible !== false);
  const activeModules = (modules || []).filter((module) => module.active !== false && module.url);
  const name = profile.name || 'Samuel Y. Pablo Claudio';

  const handleSectionLink = (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const target = document.getElementById(anchor.getAttribute('href').slice(1));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="portfolio" id="inicio" onClick={handleSectionLink}>
      <a className="portfolio-skip" href="#contenido">Saltar al contenido</a>
      <header className="portfolio-header">
        <div className="portfolio-container portfolio-header-inner">
          <a className="portfolio-brand" href="#inicio" aria-label="Volver al inicio"><span className="portfolio-brand-mark">✳</span> pablo<span className="portfolio-brand-dot">.</span> <span className="portfolio-brand-sub">PORTAFOLIO / 01</span></a>
          <nav className={`portfolio-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
            {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="portfolio-nav-cta" href="#contacto" onClick={() => setMenuOpen(false)}>Hablemos <ArrowUpRight size={15} /></a>
          </nav>
          <button className="portfolio-menu" type="button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </header>

      <main id="contenido">
        <section className="portfolio-hero portfolio-container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="portfolio-eyebrow"><span className="status-dot" /> PORTAFOLIO PERSONAL <span className="eyebrow-divider">/</span> PERÚ</p>
            <h1 id="hero-title">Ideas que se convierten en <em>experiencias digitales.</em></h1>
            <p className="hero-intro">Hola, soy <strong>{name}</strong>. {profile.bio || 'Creo experiencias web y soluciones digitales para necesidades reales.'}</p>
            <div className="hero-actions">
              <a className="portfolio-button primary" href="#proyectos">Explorar proyectos <ArrowDown size={17} /></a>
              <a className="portfolio-button secondary" href="#contacto">Conversemos <ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-footnote"><span>DISEÑO + DESARROLLO</span><span>HECHO CON INTENCIÓN <span className="tiny-star">✳</span></span></div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-label"><span>UNA IDEA A LA VEZ</span><span>✳</span></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="visual-core">{avatarUrl ? <img src={avatarUrl} alt="" /> : <span>p<span>.</span></span>}</div>
            <div className="visual-cross cross-one">+</div><div className="visual-cross cross-two">+</div>
            <div className="visual-bottom"><span>CREANDO EN DIGITAL</span><span>EST. PERÚ ↗</span></div>
          </div>
        </section>

        <div className="portfolio-container"><div className="portfolio-marquee" aria-label="Áreas de trabajo"><span>DESARROLLO WEB</span><i>✳</i><span>DISEÑO DIGITAL</span><i>✳</i><span>IDEAS ÚTILES</span><i>✳</i><span>PROYECTOS CON PROPÓSITO</span></div></div>

        <section id="sobre-mi" className="portfolio-section portfolio-container about-section">
          <div className="section-label"><span>01 / SOBRE MÍ</span><span>UNA BREVE INTRODUCCIÓN</span></div>
          <div className="about-grid"><h2>Detrás de cada proyecto hay una <em>buena idea.</em></h2><div className="about-copy"><p>{profile.bio || 'Me gusta transformar ideas en herramientas digitales claras, útiles y fáciles de usar.'}</p><p>Trabajo con tecnologías web para dar forma a proyectos digitales, desde interfaces hasta herramientas interactivas. Cada proyecto es una oportunidad para aprender y crear algo útil.</p><a className="text-link" href="#experiencia">Conoce mi experiencia <ArrowRight size={16} /></a></div></div>
        </section>

        <section id="proyectos" className="portfolio-section portfolio-container projects-section">
          <div className="section-label"><span>02 / TRABAJO SELECCIONADO</span><span>IDEAS HECHAS REALIDAD</span></div>
          <div className="section-heading"><div><h2>Proyectos<span className="accent-period">.</span></h2><p>Una selección de lo que he creado y en lo que he trabajado.</p></div><span className="section-count">({String(visibleProjects.length).padStart(2, '0')})</span></div>
          <div className="project-list">{visibleProjects.map((project, index) => <article className="project-row" key={project.id || project.title}>
            <div className="project-number">{String(index + 1).padStart(2, '0')} <span>/ PROYECTO</span></div>
            <div className="project-main"><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{(project.tags || []).map((tag) => <span key={tag}>{tag}</span>)}</div></div>
            {project.url && <a className="project-arrow" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar ${project.title} (abre en una nueva pestaña)`}><ArrowUpRight size={22} /></a>}
          </article>)}</div>
        </section>

        <section id="experiencia" className="portfolio-section portfolio-container experience-section">
          <div className="section-label"><span>03 / MI RECORRIDO</span><span>LO QUE HE APRENDIDO</span></div>
          <div className="experience-grid"><div><h2>Experiencia &amp;<br /><em>herramientas.</em></h2><p className="section-description">Un recorrido en constante construcción, impulsado por la curiosidad y las ganas de crear.</p></div><div className="experience-list">{EXPERIENCE.map((item) => <article key={item.role}><span>{item.period}</span><div><h3>{item.role}</h3><p>{item.description}</p></div></article>)}</div></div>
          <div className="skills-wrap"><p>TECNOLOGÍAS CON LAS QUE TRABAJO</p><div className="skills-list">{SKILLS.flatMap((group) => group.items).map((skill) => <span key={skill}>{skill}</span>)}</div></div>
        </section>

        {activeModules.length > 0 && <section className="portfolio-container tools-section" id="modulos"><div><span className="tools-icon"><Code2 size={20} /></span><div><p className="tools-kicker">TAMBIÉN ME GUSTA EXPERIMENTAR</p><h2>Pequeñas herramientas, grandes ideas.</h2><p>Explora algunas herramientas y experimentos creados para el día a día.</p></div></div><div className="tools-links">{activeModules.map((module) => module.url.startsWith('/') ? <Link key={module.id || module.title} to={module.url}>{module.title} <ArrowUpRight size={14} /></Link> : <a key={module.id || module.title} href={module.url} target="_blank" rel="noopener noreferrer">{module.title} <ArrowUpRight size={14} /></a>)}</div></section>}

        <section id="contacto" className="portfolio-section portfolio-container contact-section"><div className="section-label"><span>04 / CONTACTO</span><span>LA SIGUIENTE IDEA EMPIEZA AQUÍ</span></div><div className="contact-grid"><div><p className="contact-pretitle">¿TIENES ALGO EN MENTE?</p><h2>Hagamos algo <em>genial.</em></h2><p>Si tienes un proyecto, una oportunidad o simplemente quieres saludar, estaré encantado de conversar.</p><a className="portfolio-button primary" href={`mailto:${profile.email}`}>Escríbeme <ArrowUpRight size={17} /></a></div><div className="contact-links"><a href={`mailto:${profile.email}`}><span>CORREO</span>{profile.email}<ArrowUpRight size={17} /></a>{profile.whatsapp && <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer"><span>WHATSAPP</span>Conversemos <ArrowUpRight size={17} /></a>}{profile.links?.github && <a href={profile.links.github} target="_blank" rel="noopener noreferrer"><span>GITHUB</span>Ver mi perfil <ArrowUpRight size={17} /></a>}</div></div></section>
      </main>
      <footer className="portfolio-footer portfolio-container"><div><span className="portfolio-brand-mark">✳</span> <strong>pablo.</strong><span> © {new Date().getFullYear()} · Hecho en Perú</span></div><div><a href={`mailto:${profile.email}`} aria-label="Enviar correo"><Mail size={17} /></a>{profile.links?.github && <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Code2 size={17} /></a>}<Link to="/admin">ADMIN</Link><a href="#inicio">VOLVER ARRIBA ↑</a></div></footer>
    </div>
  );
}
