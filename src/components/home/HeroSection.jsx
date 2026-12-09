import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight, Code2, ExternalLink, Megaphone, MessageCircle, Rocket } from 'lucide-react';

export default function HeroSection({ profile, avatarUrl, aviso, theme, hasProjects, hasModules }) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const shipX = useSpring(pointerX, { stiffness: 60, damping: 18 });
  const shipY = useSpring(pointerY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduceMotion || !window.matchMedia('(min-width: 64rem) and (hover: hover) and (pointer: fine)').matches) return;

    const handlePointerMove = (event) => {
      pointerX.set((event.clientX - window.innerWidth / 2) * 0.032);
      pointerY.set((event.clientY - window.innerHeight / 2) * 0.032);
    };
    const resetPointer = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', resetPointer);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', resetPointer);
      resetPointer();
    };
  }, [pointerX, pointerY, reduceMotion]);

  const scrollToSection = (event, sectionId) => {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  const name = profile.name?.trim() || 'Samuel Pablo Claudio';
  const accentColor = theme.accent_color || 'var(--color-tesseract-500)';
  const accentGlow = 'color-mix(in srgb, var(--hero-accent) 28%, transparent)';

  return (
    <>
      {/* Aviso Banner - Supabase Driven */}
      {aviso.activo && aviso.texto && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-6xl px-4 mt-2 mb-4 relative z-20"
        >
          <div
            className={`rounded-2xl border px-4 py-3 text-sm flex items-center gap-3 backdrop-blur-md shadow-lg ${
              aviso.tipo === 'warning' ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' :
              aviso.tipo === 'promo' ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' :
              aviso.tipo === 'urgent' ? 'bg-rose-500/10 text-rose-300 border-rose-500/30' :
              'bg-tesseract-500/10 text-tesseract-300 border-tesseract-500/30'
            }`}
            style={{
              borderColor: aviso.tipo ? undefined : `color-mix(in srgb, ${accentColor} 25%, transparent)`,
            }}
          >
            <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 shrink-0 motion-safe:animate-pulse">
              <Megaphone size={16} className="shrink-0" />
            </div>
            <span className="flex-1 font-medium tracking-wide">{aviso.texto}</span>
            {aviso.link && (
              <a
                href={aviso.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition-all shrink-0"
              >
                <span>Ver más</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </motion.div>
      )}

      {/* Hero Section Principal */}
      <section
        id="inicio"
        aria-labelledby="hero-title"
        className="space-grid relative flex min-h-[min(44rem,calc(100svh-5rem))] scroll-mt-20 items-center justify-center overflow-hidden px-5 py-10 sm:px-8 sm:py-14 lg:py-16"
        style={{ '--hero-accent': accentColor }}
      >
        {/* Fondo orbital exclusivo con blur & radial glow dinámico según Supabase accent */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: "url('/fondoimage.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center 70%",
            backgroundRepeat: "no-repeat"
          }}
        />

        {/* Ambient Radial Glow personalizado por Supabase Theme */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none z-0 opacity-25"
          style={{ background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)` }}
        />

        {/* Capas de sombras y gradientes para alta legibilidad del contenido */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/75 to-dark/40 z-0 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/50 to-dark z-0 pointer-events-none" />

        {/* La nave flota por su cuenta y sigue el puntero con suavidad. */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[9%] right-[8%] hidden lg:block"
          style={reduceMotion ? undefined : { x: shipX, y: shipY }}
        >
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -25, 0], rotate: [0, 1.5, -1.5, 0] }}
            transition={{
              y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 8.5, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <div className="relative group">
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-40 motion-safe:animate-pulse"
                style={{ background: accentColor }}
              />
              <svg viewBox="0 0 100 100" className="w-64 h-64 text-tesseract-500/20 transform -rotate-45" style={{ filter: `drop-shadow(0 0 35px ${accentGlow})` }}>
                <path d="M50 85 L50 130" stroke="url(#plasma-glow-hero)" strokeWidth="7" strokeLinecap="round" className="motion-safe:animate-pulse" />
                <path d="M50 8 L68 55 L55 58 L50 82 L45 58 L32 55 Z" fill="currentColor" />
                <path d="M32 55 L10 75 L28 78 L32 60 Z" fill="currentColor" opacity="0.8" />
                <path d="M68 55 L90 75 L72 78 L68 60 Z" fill="currentColor" opacity="0.8" />
                <path d="M50 20 L54 48 L46 48 Z" fill={accentColor} opacity="0.7" />
                <circle cx="50" cy="82" r="4" fill={accentColor} className="motion-safe:animate-ping" />
                <circle cx="50" cy="82" r="2.5" fill="#ffffff" />

                <defs>
                  <linearGradient id="plasma-glow-hero" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={accentColor} stopOpacity="0.9" />
                    <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>
        </motion.div>

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="text-center"
          >
            <h1
              id="hero-title"
              className="mx-auto w-fit max-w-full bg-linear-to-br from-tesseract-300 via-tesseract-400 to-tesseract-500 bg-clip-text pb-2 text-balance text-[clamp(2.25rem,6vw,4.25rem)] leading-[1.08] font-extrabold tracking-tight text-transparent uppercase wrap-break-word"
              style={{ filter: `drop-shadow(0 3px 6px rgb(0 0 0 / 55%)) drop-shadow(0 0 24px ${accentGlow})` }}
            >
              {name}
            </h1>

            <p className="mt-3 text-lg font-semibold text-slate-100 sm:text-xl">
              {profile.tagline || 'Desarrollador web y creador digital'}
            </p>

            {profile.bio && (
              <p className="mx-auto mt-2 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
                {profile.bio}
              </p>
            )}

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {hasProjects && (
                <a
                  href="#proyectos"
                  onClick={(event) => scrollToSection(event, 'proyectos')}
                  className="box-glow inline-flex min-h-11 items-center gap-2 rounded-xl border border-tesseract-500/70 bg-tesseract-500/20 px-4 py-2.5 font-semibold text-tesseract-300 transition-colors hover:bg-tesseract-500/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tesseract-400"
                >
                  <Code2 size={18} aria-hidden="true" />
                  Ver proyectos
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              )}

              {hasModules && (
                <a
                  href="#modulos"
                  onClick={(event) => scrollToSection(event, 'modulos')}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-400/40 bg-dark/60 px-4 py-2.5 font-semibold text-slate-200 backdrop-blur-md transition-colors hover:border-tesseract-500/70 hover:text-tesseract-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tesseract-400"
                >
                  <Rocket size={18} aria-hidden="true" />
                  Explorar módulos
                </a>
              )}

              {profile.whatsapp && (
                <a
                  href={`https://wa.me/${profile.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 transition-colors hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
                  aria-label="Contactar por WhatsApp"
                  title="Contactar por WhatsApp"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>

          {/* Lado Derecho: Avatar Holográfico Interactivo */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex justify-center py-4"
          >
            <div className="relative group">
              {/* Outer Pulsing Aura Ring */}
              <div
                className="absolute -inset-4 rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-700 motion-safe:animate-pulse"
                style={{ background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)` }}
              />

              {/* Rotating Hologram Orbital Ring 1 */}
              <div
                className="absolute -inset-3 rounded-full border border-tesseract-500/30 motion-safe:animate-[spin_16s_linear_infinite] pointer-events-none"
                style={{ borderTopColor: accentColor }}
              />

              {/* Rotating Hologram Orbital Ring 2 (reverse direction) */}
              <div
                className="absolute -inset-6 rounded-full border border-dashed border-tesseract-400/20 motion-safe:animate-[spin_24s_linear_infinite_reverse] pointer-events-none"
              />

              {/* Main Avatar Container */}
              <div
                className="relative size-44 sm:size-60 lg:size-72 xl:size-80 rounded-full border-4 border-tesseract-500/40 p-2.5 bg-dark/80 backdrop-blur-xl box-glow transition-transform duration-500 motion-safe:group-hover:scale-[1.02] overflow-hidden"
              >
                <div className="w-full h-full rounded-full overflow-hidden relative bg-slate-950 flex items-center justify-center">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={`Retrato de ${name}`}
                      className="w-full h-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-tesseract-900/50 via-dark to-slate-950 p-4">
                      <span className="text-glow text-7xl md:text-8xl font-extralight text-tesseract-300/70 select-none">
                        {name[0]}
                      </span>
                    </div>
                  )}
                  {/* Holographic Overlay Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-tesseract-500/20 via-transparent to-tesseract-300/20 mix-blend-overlay pointer-events-none" />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
}

