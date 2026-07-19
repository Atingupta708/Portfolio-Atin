import { useEffect, useMemo, useRef, useState } from 'react';

const LINKS = {
  email: 'mailto:atingupta70869@gmail.com',
  github: 'https://github.com/Atingupta708',
  linkedin: 'https://www.linkedin.com/in/atin-kumar-gupta-67b393250',
  leetcode: 'https://leetcode.com/u/AtinKumarGupta/',
  resume: '/Atin_Kumar_Gupta_Resume.pdf',
};

const METRICS = [
  { value: 49.7, decimals: 1, suffix: '%', label: 'lower API latency', note: '161ms → 81ms' },
  { value: 500, suffix: '+', label: 'DSA problems solved', note: 'still counting' },
  { value: 1757, label: 'LeetCode rating', note: 'top 10%' },
  { value: 200, suffix: '+', label: 'platform users', note: 'shipped full-stack' },
  { value: 8.75, decimals: 2, label: 'B.Tech CGPA', note: 'NIT Silchar' },
];

const PROJECTS = [
  {
    number: '01',
    type: 'RESEARCH INTERNSHIP / FULL-STACK',
    name: 'Evently',
    description:
      'A secure, responsive event platform rebuilt around faster reads and resilient authentication. Redis caching cut frequent MongoDB query latency nearly in half.',
    impact: ['49.7% faster reads', '5+ breakpoints', '5 attempts / 15 min'],
    tags: ['React', 'Node.js', 'MongoDB', 'Redis', 'JWT'],
    repo: 'https://github.com/bishal04-tech/EVENTLY.git',
    live: 'https://evently-chi-red.vercel.app/',
    visual: 'cache',
    tone: 'lime',
  },
  {
    number: '02',
    type: 'INTERACTIVE SYSTEMS VISUALIZATION',
    name: 'Process Scheduler',
    description:
      'An educational CPU scheduling lab that turns FCFS, SJF, SRTF, and Round Robin into responsive, real-time Gantt timelines for 15+ processes.',
    impact: ['4 algorithms', 'sub-second UI', '15+ processes'],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Operating Systems'],
    repo: 'https://github.com/Atingupta708/CPU-Scheduling-Algorithms-Visualizer',
    live: 'https://atingupta708.github.io/CPU-Scheduling-Algorithms-Visualizer/',
    visual: 'scheduler',
    tone: 'violet',
  },
  {
    number: '03',
    type: 'END-TO-END PRODUCT ENGINEERING',
    name: 'Hackathon OS',
    description:
      'A competition operations platform joining registration, team formation, live code evaluation, and secure payments in one scalable workflow.',
    impact: ['200+ users', '50+ payments', '90% less admin'],
    tags: ['React', 'Express', 'Judge0', 'Razorpay', 'MongoDB'],
    repo: 'https://github.com/Atingupta708/HackathonWebsite-main.git',
    live: 'https://hackathon-website-main-three.vercel.app/',
    visual: 'pipeline',
    tone: 'coral',
  },
];

const SKILL_GROUPS = [
  {
    id: '01',
    title: 'Interface',
    status: 'rendering',
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    id: '02',
    title: 'Systems',
    status: 'connected',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'RBAC', 'Redis'],
  },
  {
    id: '03',
    title: 'Data',
    status: 'indexed',
    items: ['MongoDB', 'MySQL', 'SQL', 'Database Design', 'Caching'],
  },
  {
    id: '04',
    title: 'Foundations',
    status: 'compiled',
    items: ['C', 'C++', 'DSA', 'OOP', 'Operating Systems', 'Computer Networks'],
  },
  {
    id: '05',
    title: 'Workflow',
    status: 'shipping',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Version Control'],
  },
];

function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (name === 'arrow') {
    return (
      <svg {...common}>
        <path d="M7 17 17 7M7 7h10v10" />
      </svg>
    );
  }
  if (name === 'download') {
    return (
      <svg {...common}>
        <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
      </svg>
    );
  }
  if (name === 'mail') {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }
  if (name === 'github') {
    return (
      <svg {...common}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5-.1 3.8.5 3.8.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.3 3.5 6.5 6.8 6.9A4.8 4.8 0 0 0 8 18v4" />
        <path d="M8 19c-3 .9-3-1.5-4-2" />
      </svg>
    );
  }
  if (name === 'linkedin') {
    return (
      <svg {...common}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (name === 'code') {
    return (
      <svg {...common}>
        <path d="m8 9-3 3 3 3m8-6 3 3-3 3m-2-10-4 14" />
      </svg>
    );
  }
  if (name === 'command') {
    return (
      <svg {...common}>
        <path d="M18 9a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12Z" />
      </svg>
    );
  }
  if (name === 'close') {
    return (
      <svg {...common}>
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    );
  }
  return null;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return reduced;
}

function BootSequence({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame;
    const startedAt = performance.now();
    const duration = 1450;
    const animate = (now) => {
      const amount = Math.min((now - startedAt) / duration, 1);
      setProgress(Math.round((1 - Math.pow(1 - amount, 3)) * 100));
      if (amount < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    const done = window.setTimeout(onComplete, 1920);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(done);
    };
  }, [onComplete]);

  return (
    <div className="boot">
      <span className="sr-only" role="status">Loading Atin Gupta&apos;s portfolio.</span>
      <div className="boot__top mono" aria-hidden="true">
        <span>ATIN.OS / BOOT_SEQUENCE</span>
        <span>{String(progress).padStart(3, '0')}%</span>
      </div>
      <div className="boot__center">
        <div className="boot__queue" aria-hidden="true">
          {['BUILD', 'OPTIMIZE', 'SOLVE', 'SHIP'].map((item, index) => (
            <span key={item} style={{ '--i': index }}>
              {item}
            </span>
          ))}
        </div>
        <div className="boot__brand" aria-hidden="true">
          <span>ATIN</span>
          <span>GUPTA</span>
        </div>
      </div>
      <div className="boot__rail"><span style={{ width: `${progress}%` }} /></div>
    </div>
  );
}

function SignalCanvas() {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastPaint = 0;
    let inView = true;
    const pointer = { x: -1000, y: -1000 };
    let points = [];

    const reset = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.max(34, Math.floor(width / 24)));
      points = Array.from({ length: count }, (_, index) => ({
        x: (index * 137.5) % width,
        y: (index * 83.7) % height,
        ox: (index * 137.5) % width,
        oy: (index * 83.7) % height,
        phase: index * 0.61,
        radius: index % 8 === 0 ? 2 : 1,
      }));
    };

    const move = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const draw = (time = 0) => {
      if (time - lastPaint < 28 && !reduced) {
        frame = requestAnimationFrame(draw);
        return;
      }
      lastPaint = time;
      context.clearRect(0, 0, width, height);

      points.forEach((point, index) => {
        const drift = reduced ? 0 : time * 0.00018;
        point.x = point.ox + Math.sin(drift + point.phase) * 16;
        point.y = point.oy + Math.cos(drift * 1.3 + point.phase) * 12;
        const dx = pointer.x - point.x;
        const dy = pointer.y - point.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 150 && !reduced) {
          const force = (150 - distance) / 150;
          point.x -= (dx / Math.max(distance, 1)) * force * 18;
          point.y -= (dy / Math.max(distance, 1)) * force * 18;
        }

        for (let otherIndex = index + 1; otherIndex < points.length; otherIndex += 1) {
          const other = points[otherIndex];
          const lineDistance = Math.hypot(point.x - other.x, point.y - other.y);
          if (lineDistance < 108) {
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(184, 255, 90, ${0.055 * (1 - lineDistance / 108)})`;
            context.stroke();
          }
        }

        context.beginPath();
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        context.fillStyle = index % 6 === 0 ? 'rgba(139,124,255,.25)' : 'rgba(242,240,233,.15)';
        context.fill();
      });

      if (!reduced) frame = requestAnimationFrame(draw);
    };

    const visibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && inView && !reduced) frame = requestAnimationFrame(draw);
    };

    const heroObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      visibility();
    }, { threshold: 0.01 });

    reset();
    draw();
    const hero = document.querySelector('.hero');
    if (hero) heroObserver.observe(hero);
    window.addEventListener('resize', reset);
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', reset);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', visibility);
      heroObserver.disconnect();
    };
  }, [reduced]);

  return <canvas className="signal-canvas" ref={canvasRef} aria-hidden="true" />;
}

function PointerGlow() {
  const glowRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return undefined;
    let frame = 0;
    let x = -1000;
    let y = -1000;
    const paint = () => {
      glowRef.current?.style.setProperty('transform', `translate3d(${x}px, ${y}px, 0)`);
      frame = 0;
    };
    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
    };
  }, [reduced]);

  return <div className="pointer-glow" ref={glowRef} aria-hidden="true" />;
}

function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible');
          observer.unobserve(element);
        }
      },
      { threshold: 0.14 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ '--delay': `${delay}ms` }}>
      {children}
    </Tag>
  );
}

function AnimatedNumber({ value, decimals = 0, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (reduced) {
          setDisplay(value);
        } else {
          const startedAt = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - startedAt) / 1350, 1);
            setDisplay(value * (1 - Math.pow(1 - progress, 4)));
            if (progress < 1) frame = requestAnimationFrame(tick);
          };
          frame = requestAnimationFrame(tick);
        }
        observer.disconnect();
      },
      { threshold: 0.55 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [decimals, reduced, value]);

  return (
    <span ref={ref}>
      {prefix}{Number(display).toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}{suffix}
    </span>
  );
}

function MagneticLink({ href, children, className = '', icon = 'arrow', download, external = false }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const move = (event) => {
    if (reduced) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.14;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const reset = () => {
    ref.current.style.transform = '';
  };

  return (
    <a
      ref={ref}
      className={`magnetic-link ${className}`}
      href={href}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      <span>{children}</span>
      <Icon name={icon} />
    </a>
  );
}

function Navigation({ onCommand, commandOpen }) {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = ['work', 'experience', 'skills', 'about', 'contact'];
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      const marker = window.scrollY + window.innerHeight * 0.4;
      let current = '';
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= marker) current = id;
      });
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className="nav-shell">
      <a className="nav-logo" href="#top" aria-label="Atin Gupta, back to top">
        <span>AG</span>
        <span className="nav-logo__meta mono">SYSTEMS<br />IN MOTION</span>
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        {['work', 'experience', 'skills', 'about'].map((item) => (
          <a key={item} href={`#${item}`} className={active === item ? 'active' : ''}>
            {item}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <span className="availability mono"><i /> OPEN TO OPPORTUNITIES</span>
        <button
          className="command-trigger"
          type="button"
          onClick={onCommand}
          aria-label="Open command menu"
          aria-expanded={commandOpen}
          aria-controls="command-palette"
        >
          <Icon name="command" size={15} />
          <kbd>⌘ K</kbd>
        </button>
      </div>
      <div className="scroll-rail" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
    </header>
  );
}

function CommandPalette({ open, onClose }) {
  const inputRef = useRef(null);
  const itemRefs = useRef([]);
  const openerRef = useRef(null);
  const paletteRef = useRef(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const commands = useMemo(
    () => [
      { label: 'Explore selected work', hint: 'Jump', href: '#work', icon: 'code' },
      { label: 'Read experience', hint: 'Jump', href: '#experience', icon: 'arrow' },
      { label: 'Download résumé', hint: 'PDF', href: LINKS.resume, icon: 'download', download: true },
      { label: 'Visit GitHub', hint: '↗', href: LINKS.github, icon: 'github', external: true },
      { label: 'Open LinkedIn', hint: '↗', href: LINKS.linkedin, icon: 'linkedin', external: true },
      { label: 'Send an email', hint: 'Mail', href: LINKS.email, icon: 'mail' },
    ],
    [],
  );
  const filtered = commands.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (!open) return undefined;
    const keydown = (event) => {
      if (event.key === 'ArrowDown' && document.activeElement === inputRef.current) {
        event.preventDefault();
        setSelected((current) => (current + 1) % Math.max(filtered.length, 1));
      }
      if (event.key === 'ArrowUp' && document.activeElement === inputRef.current) {
        event.preventDefault();
        setSelected((current) => (current - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      }
      if (event.key === 'Enter' && filtered.length && document.activeElement === inputRef.current) {
        event.preventDefault();
        itemRefs.current[selected]?.click();
      }
      if (event.key === 'Tab') {
        const focusable = [...(paletteRef.current?.querySelectorAll('input, button, a[href]') || [])]
          .filter((element) => !element.hasAttribute('disabled'));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, [filtered, onClose, open, selected]);

  useEffect(() => {
    let focusTimer;
    if (open) {
      openerRef.current = document.activeElement;
      setQuery('');
      setSelected(0);
      document.body.classList.add('palette-open');
      document.querySelectorAll('.skip-link, .nav-shell, main, .social-dock').forEach((element) => { element.inert = true; });
      focusTimer = window.setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.classList.remove('palette-open');
    }
    return () => {
      clearTimeout(focusTimer);
      document.body.classList.remove('palette-open');
      document.querySelectorAll('.skip-link, .nav-shell, main, .social-dock').forEach((element) => { element.inert = false; });
      if (open && openerRef.current instanceof HTMLElement && openerRef.current.isConnected) {
        openerRef.current.focus();
      }
    };
  }, [open]);

  useEffect(() => setSelected(0), [query]);

  if (!open) return null;

  return (
    <div className="palette-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section
        className="palette"
        id="command-palette"
        ref={paletteRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
      >
        <div className="palette__search">
          <Icon name="command" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Where do you want to go?"
            aria-label="Filter commands"
          />
          <button type="button" onClick={onClose} aria-label="Close command menu"><Icon name="close" /></button>
        </div>
        <div className="palette__label mono">QUICK ACTIONS / {filtered.length} RESULTS</div>
        <div className="palette__items">
          {filtered.map((item, index) => (
            <a
              key={item.label}
              ref={(element) => { itemRefs.current[index] = element; }}
              className={selected === index ? 'is-selected' : ''}
              href={item.href}
              download={item.download}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              onClick={onClose}
              onMouseEnter={() => setSelected(index)}
            >
              <span className="palette__index mono">0{index + 1}</span>
              <Icon name={item.icon} />
              <strong>{item.label}</strong>
              <small className="mono">{item.hint}</small>
            </a>
          ))}
          {!filtered.length && <div className="palette__empty">No command found. Try “work” or “résumé”.</div>}
        </div>
        <div className="palette__footer mono"><span>↑↓ NAVIGATE</span><span>ENTER SELECT</span><span>ESC CLOSE</span></div>
      </section>
    </div>
  );
}

function HeroSystem() {
  return (
    <div className="hero-system" aria-label="Live system status visualization">
      <div className="hero-system__head mono">
        <span><i /> LIVE PROCESS MONITOR</span>
        <span>NIT.SILCHAR / 26.1</span>
      </div>
      <div className="latency-window">
        <div className="latency-window__copy">
          <span className="mono">API READ LATENCY</span>
          <strong><span>161</span><em>→</em>81<small>ms</small></strong>
        </div>
        <div className="latency-window__graph" aria-hidden="true">
          <svg viewBox="0 0 300 84" preserveAspectRatio="none">
            <defs>
              <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#b8ff5a" stopOpacity=".35" />
                <stop offset="1" stopColor="#b8ff5a" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="area" d="M0 15 C30 18 40 27 68 25 S104 43 130 39 S160 58 190 52 S235 67 300 66 V84 H0Z" />
            <path className="line" d="M0 15 C30 18 40 27 68 25 S104 43 130 39 S160 58 190 52 S235 67 300 66" />
          </svg>
          <span className="graph-dot" />
        </div>
      </div>
      <div className="process-grid">
        <div className="queue-card">
          <span className="mono">READY QUEUE</span>
          <div className="queue-chips">
            <i>BUILD</i><i>SOLVE</i><i>SHIP</i>
          </div>
        </div>
        <div className="running-card">
          <span className="mono">RUNNING</span>
          <strong>OPTIMIZE</strong>
          <div className="running-bar"><i /></div>
        </div>
      </div>
      <div className="hero-system__foot mono">
        <span>STATUS: <b>ALL SYSTEMS NOMINAL</b></span>
        <span>BUILD 2026.07</span>
      </div>
    </div>
  );
}

function SocialDock() {
  return (
    <aside className="social-dock" aria-label="Social links">
      <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
      <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
      <a href={LINKS.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Icon name="code" /></a>
    </aside>
  );
}

function MetricStrip() {
  return (
    <section className="metrics" aria-label="Key results">
      {METRICS.map((metric, index) => (
        <Reveal className="metric" key={metric.label} delay={index * 70}>
          <span className="metric__index mono">/0{index + 1}</span>
          <strong><AnimatedNumber {...metric} /></strong>
          <div>
            <span>{metric.label}</span>
            <small className="mono">{metric.note}</small>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

function CacheSpecimen() {
  return (
    <div className="specimen cache-specimen" aria-hidden="true">
      <div className="specimen__bar mono"><span>EVENTLY / REQUEST_FLOW</span><i /><i /><i /></div>
      <div className="cache-stage">
        <div className="cache-node client"><span>01</span><strong>CLIENT</strong><small>React UI</small></div>
        <div className="cache-line line-one"><i /><i /><i /></div>
        <div className="cache-node redis"><span>02</span><strong>REDIS</strong><small>CACHE HIT</small><b>81ms</b></div>
        <div className="cache-line line-two"><i /><i /></div>
        <div className="cache-node database"><span>03</span><strong>MONGO</strong><small>DATABASE</small></div>
      </div>
      <div className="cache-footer mono">
        <span><i className="ok" /> JWT VERIFIED</span>
        <span><i /> RATE LIMIT 5/15M</span>
        <span>READ: <b>−49.7%</b></span>
      </div>
    </div>
  );
}

const SCHEDULES = {
  FCFS: [
    { id: 'P1', size: 31 }, { id: 'P2', size: 18 }, { id: 'P3', size: 27 }, { id: 'P4', size: 24 },
  ],
  SJF: [
    { id: 'P2', size: 18 }, { id: 'P4', size: 24 }, { id: 'P3', size: 27 }, { id: 'P1', size: 31 },
  ],
  SRTF: [
    { id: 'P1', size: 13 }, { id: 'P2', size: 18 }, { id: 'P4', size: 24 }, { id: 'P1', size: 18 }, { id: 'P3', size: 27 },
  ],
  RR: [
    { id: 'P1', size: 13 }, { id: 'P2', size: 13 }, { id: 'P3', size: 13 }, { id: 'P4', size: 13 }, { id: 'P1', size: 18 }, { id: 'P3', size: 14 }, { id: 'P4', size: 11 },
  ],
};

function SchedulerSpecimen() {
  const [algorithm, setAlgorithm] = useState('FCFS');
  return (
    <div className="specimen scheduler-specimen">
      <div className="specimen__bar mono"><span>CPU LAB / SCHEDULER</span><i /><i /><i /></div>
      <div className="algorithm-tabs" aria-label="Scheduling algorithm">
        {Object.keys(SCHEDULES).map((item) => (
          <button key={item} type="button" aria-pressed={algorithm === item} onClick={() => setAlgorithm(item)}>{item}</button>
        ))}
      </div>
      <div className="gantt-label mono"><span>GANTT TIMELINE</span><span>QUANTUM / 02</span></div>
      <div className="gantt" key={algorithm}>
        {SCHEDULES[algorithm].map((process, index) => (
          <span
            key={`${process.id}-${index}`}
            className={`process process-${process.id.toLowerCase()}`}
            style={{ flexGrow: process.size, '--i': index }}
          >
            {process.id}<small>{index * 2}</small>
          </span>
        ))}
      </div>
      <div className="process-table mono">
        <span>PROCESS</span><span>BURST</span><span>WAIT</span><span>STATE</span>
        <b>P1</b><b>08</b><b>00</b><b className="ready">RUNNING</b>
        <b>P2</b><b>04</b><b>08</b><b>READY</b>
        <b>P3</b><b>07</b><b>12</b><b>READY</b>
      </div>
      <div className="scheduler-foot mono"><span>15+ PROCESSES SUPPORTED</span><strong>100% ACCURATE</strong></div>
    </div>
  );
}

function PipelineSpecimen() {
  const nodes = [
    ['01', 'REGISTER'], ['02', 'TEAM UP'], ['03', 'COMPILE'], ['04', 'PAY'],
  ];
  return (
    <div className="specimen pipeline-specimen" aria-hidden="true">
      <div className="specimen__bar mono"><span>HACKATHON.OS / PIPELINE</span><i /><i /><i /></div>
      <div className="pipeline-stats">
        <div><span className="mono">ACTIVE USERS</span><strong>200<small>+</small></strong></div>
        <div><span className="mono">ADMIN LOAD</span><strong>−90<small>%</small></strong></div>
      </div>
      <div className="pipeline-flow">
        {nodes.map(([number, label], index) => (
          <div className="pipeline-node" key={label} style={{ '--i': index }}>
            <span className="mono">{number}</span>
            <i><b /></i>
            <strong>{label}</strong>
          </div>
        ))}
        <div className="pipeline-beam"><i /></div>
      </div>
      <div className="pipeline-terminal mono">
        <span><i>›</i> judge0.submit(code)</span>
        <span><i>›</i> verdict: <b>accepted</b></span>
        <span><i>›</i> payment.capture() <b>#050</b></span>
      </div>
      <div className="pipeline-foot mono"><span>10+ DATA ENTITIES</span><span><i /> SYSTEM ONLINE</span></div>
    </div>
  );
}

function ProjectVisual({ type }) {
  if (type === 'cache') return <CacheSpecimen />;
  if (type === 'scheduler') return <SchedulerSpecimen />;
  return <PipelineSpecimen />;
}

function ProjectCard({ project }) {
  const cardRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const card = cardRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => card.classList.toggle('is-active', entry.isIntersecting),
      { rootMargin: '100px 0px', threshold: 0.05 },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const tilt = (event) => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.setProperty('--rx', `${-y * 2.8}deg`);
    cardRef.current.style.setProperty('--ry', `${x * 3.5}deg`);
    cardRef.current.style.setProperty('--spot-x', `${(x + 0.5) * 100}%`);
    cardRef.current.style.setProperty('--spot-y', `${(y + 0.5) * 100}%`);
  };

  const reset = () => {
    cardRef.current.style.setProperty('--rx', '0deg');
    cardRef.current.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      ref={cardRef}
      className={`project-card project-card--${project.tone}`}
      onPointerMove={tilt}
      onPointerLeave={reset}
    >
      <div className="project-card__glow" aria-hidden="true" />
      <div className="project-card__copy">
        <div className="project-card__eyebrow mono"><span>PID {project.number}</span><span>{project.type}</span></div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="impact-list">
          {project.impact.map((item) => <span key={item}>{item}</span>)}
        </div>
        <div className="tag-list">
          {project.tags.map((tag) => <span className="mono" key={tag}>{tag}</span>)}
        </div>
        <div className="project-links">
          <a href={project.live} target="_blank" rel="noreferrer">Launch project <Icon name="arrow" /></a>
          <a href={project.repo} target="_blank" rel="noreferrer">Source <Icon name="github" /></a>
        </div>
      </div>
      <div className="project-card__visual"><ProjectVisual type={project.visual} /></div>
    </article>
  );
}

function SectionHead({ index, eyebrow, title, copy, dark = false }) {
  return (
    <Reveal className={`section-head ${dark ? 'section-head--dark' : ''}`}>
      <div className="section-head__eyebrow mono"><span>PID {index}</span><i />{eyebrow}</div>
      <div className="section-head__main">
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
    </Reveal>
  );
}

function ExperienceSection() {
  return (
    <section className="experience section-dark" id="experience">
      <SectionHead
        index="02"
        eyebrow="EXPERIENCE LOG"
        title={<>Built to learn.<br /><em>Shipped to last.</em></>}
        copy="Research, full-stack engineering, and real-world ownership—measured by what improved after the work shipped."
        dark
      />
      <div className="experience-grid">
        <Reveal className="experience-primary">
          <div className="experience-primary__top">
            <span className="experience-mark">SN</span>
            <div><span className="mono">MAY 2026 — JUL 2026</span><small>SILCHAR, ASSAM</small></div>
          </div>
          <div className="experience-primary__title">
            <div><span className="mono">RESEARCH INTERN</span><h3>S.N. Bose Summer Internship</h3></div>
            <span className="status-pill mono"><i /> SHIPPED</span>
          </div>
          <div className="experience-primary__result">
            <strong>161<small>ms</small></strong><i>→</i><strong>81<small>ms</small></strong><span>API read latency<br />after Redis caching</span>
          </div>
          <ul>
            <li><span>01</span><p>Protected authentication with stateless JWT and IP-based rate limiting capped at five attempts per 15 minutes.</p></li>
            <li><span>02</span><p>Developed reusable React components that render seamlessly across five-plus device breakpoints.</p></li>
            <li><span>03</span><p>Introduced a Redis cache layer for frequent MongoDB reads, cutting response time by 49.7%.</p></li>
          </ul>
          <div className="experience-primary__footer mono">
            {['REACT', 'NODE', 'EXPRESS', 'MONGODB', 'REDIS', 'JWT'].map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </Reveal>
        <div className="experience-side">
          <Reveal className="log-card" delay={100}>
            <span className="mono">CURRENT PROCESS / LEADERSHIP</span>
            <h3>Training & Placement Coordinator</h3>
            <p>NIT Silchar · May 2026—Present</p>
            <div className="log-metrics"><strong>15<small>+</small></strong><span>recruiters</span><strong>300<small>+</small></strong><span>candidates</span><strong>20<small>+</small></strong><span>placement talks</span></div>
          </Reveal>
          <Reveal className="log-card log-card--violet" delay={180}>
            <span className="mono">PREVIOUS PROCESS / MARKETING</span>
            <h3>Tecnoesis, NIT Silchar</h3>
            <p>Oct 2024—Feb 2025</p>
            <div className="footfall"><strong>+35%</strong><span>student footfall</span><b>5,000+ attendees</b></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section className="skills section-dark" id="skills">
      <SectionHead
        index="03"
        eyebrow="SYSTEM TOPOLOGY"
        title={<>A stack built<br />for the <em>whole loop.</em></>}
        copy="From the first interface state to the database query underneath it—and the computer science fundamentals connecting both."
        dark
      />
      <div className="skill-console">
        <div className="skill-console__header mono"><span><i /> KNOWLEDGE_GRAPH.RUN()</span><span>05 CLUSTERS / 30 NODES</span></div>
        <div className="skill-groups">
          {SKILL_GROUPS.map((group, groupIndex) => (
            <Reveal className="skill-group" key={group.id} delay={groupIndex * 70}>
              <div className="skill-group__head">
                <span className="mono">{group.id}</span>
                <h3>{group.title}</h3>
                <small className="mono"><i /> {group.status}</small>
              </div>
              <div className="skill-group__items">
                {group.items.map((item, index) => <span key={item} style={{ '--i': index }}>{item}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
        <div className="skill-console__footer mono">
          <span>LANGUAGES: C / C++ / JAVASCRIPT / SQL</span>
          <span>MODE: ALWAYS LEARNING <i /></span>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about" id="about">
      <SectionHead index="04" eyebrow="BEYOND THE BUILD" title={<>Proof of<br /><em>persistence.</em></>} />
      <div className="benchmark-grid">
        <Reveal className="benchmark benchmark--hero">
          <div className="benchmark__top mono"><span>LEETCODE / CONTEST MODE</span><span>TOP 10%</span></div>
          <div className="benchmark__rating"><small>RATING</small><strong>1,757</strong><span>↗ PEAK RANK 625</span></div>
          <div className="benchmark__chart" aria-hidden="true">
            <div className="chart-bars">{[28, 39, 35, 53, 48, 63, 58, 75, 71, 89].map((height, index) => <i key={index} style={{ height: `${height}%`, '--i': index }} />)}</div>
            <span>500+ PROBLEMS SOLVED</span>
          </div>
          <a href={LINKS.leetcode} target="_blank" rel="noreferrer">View profile <Icon name="arrow" /></a>
        </Reveal>
        <Reveal className="benchmark" delay={100}>
          <div className="benchmark__top mono"><span>GATE 2026 / COMPUTER SCIENCE</span><span>VERIFIED</span></div>
          <div className="benchmark__big"><strong>512</strong><span>SCORE</span></div>
          <div className="benchmark__rank"><span>AIR</span><strong>6,827</strong></div>
          <p>Core strength across databases, operating systems, and analytical problem-solving.</p>
        </Reveal>
        <Reveal className="benchmark benchmark--accent" delay={180}>
          <div className="benchmark__top mono"><span>JEE MAIN / 2023</span><span>NATIONAL</span></div>
          <div className="percentile-ring"><div><strong>TOP</strong><span>1.7%</span></div></div>
          <p>Outperformed approximately <strong>1.1 million</strong> candidates nationwide.</p>
        </Reveal>
      </div>
      <div className="education-grid">
        <Reveal className="education-copy">
          <span className="mono">EDUCATION / CURRENTLY RUNNING</span>
          <h3>Computer Science & Engineering</h3>
          <p>National Institute of Technology, Silchar</p>
        </Reveal>
        <Reveal className="education-stat" delay={100}><span className="mono">B.TECH CGPA</span><strong>8.75</strong><small>AUG 2023 — PRESENT</small></Reveal>
        <Reveal className="education-stat" delay={160}><span className="mono">CLASS XII</span><strong>90.4<small>%</small></strong><small>RAMANUJAN JUNIOR COLLEGE</small></Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <footer className="contact" id="contact">
      <div className="contact__signal mono"><span><i /> CHANNEL OPEN</span><span>LET’S TURN AN IDEA INTO A WORKING SYSTEM</span></div>
      <Reveal className="contact__main">
        <p>Have an ambitious product, an engineering challenge, or a great team?</p>
        <a href={LINKS.email}>
          <span>LET’S BUILD</span>
          <Icon name="arrow" size={72} />
        </a>
      </Reveal>
      <div className="contact__grid">
        <div>
          <span className="mono">DIRECT LINE</span>
          <a href={LINKS.email}>atingupta70869@gmail.com</a>
          <a href="tel:+917086949878">+91 70869 49878</a>
        </div>
        <div>
          <span className="mono">FIND ME ONLINE</span>
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub <Icon name="arrow" /></a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="arrow" /></a>
          <a href={LINKS.leetcode} target="_blank" rel="noreferrer">LeetCode <Icon name="arrow" /></a>
        </div>
        <div>
          <span className="mono">CURRENT BASE</span>
          <p>NIT Silchar<br />Assam, India</p>
        </div>
        <div>
          <span className="mono">DOCUMENTS</span>
          <a href={LINKS.resume} download>Download résumé <Icon name="download" /></a>
        </div>
      </div>
      <div className="contact__bottom mono">
        <span>© {new Date().getFullYear()} ATIN KUMAR GUPTA</span>
        <span>DESIGNED + ENGINEERED WITH INTENT</span>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  const reduced = useReducedMotion();
  const [booting, setBooting] = useState(() => {
    if (typeof window === 'undefined') return false;
    const previewMode = new URLSearchParams(window.location.search).has('preview');
    return !previewMode && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && sessionStorage.getItem('atin-os-booted') !== 'true';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);

  const completeBoot = () => {
    sessionStorage.setItem('atin-os-booted', 'true');
    setBooting(false);
  };

  useEffect(() => {
    document.documentElement.classList.toggle('is-booting', booting);
    document.documentElement.classList.toggle('is-ready', !booting);
    document.documentElement.classList.toggle('preview-mode', new URLSearchParams(window.location.search).has('preview'));
    return () => {
      document.documentElement.classList.remove('is-booting');
      document.documentElement.classList.remove('is-ready');
      document.documentElement.classList.remove('preview-mode');
    };
  }, [booting]);

  useEffect(() => {
    const keydown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
      if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, []);

  useEffect(() => {
    if (!window.location.hash) return undefined;
    const frame = requestAnimationFrame(() => {
      document.querySelector(window.location.hash)?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (reduced && booting) completeBoot();
  }, [booting, reduced]);

  return (
    <>
      {booting && <BootSequence onComplete={completeBoot} />}
      <a className="skip-link" href="#main">Skip to main content</a>
      <SignalCanvas />
      <PointerGlow />
      <Navigation commandOpen={paletteOpen} onCommand={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <SocialDock />

      <main id="main">
        <section className="hero" id="top">
          <div className="hero__eyebrow mono">
            <span><i /> COMPUTER SCIENCE / NIT SILCHAR</span>
            <span>FULL-STACK ENGINEER · SYSTEMS THINKER</span>
          </div>
          <div className="hero__grid">
            <div className="hero__copy">
              <h1>
                <span className="hero-line"><i>ENGINEERING</i></span>
                <span className="hero-line hero-line--outline"><i>SYSTEMS THAT</i></span>
                <span className="hero-line"><i>MOVE FAST.</i></span>
              </h1>
              <div className="hero__intro">
                <p>I’m <strong>Atin Kumar Gupta</strong>—a full-stack engineer turning complex systems into fast, resilient products that people enjoy using.</p>
                <div className="hero__actions">
                  <MagneticLink href="#work">Explore selected work</MagneticLink>
                  <MagneticLink href={LINKS.resume} download className="magnetic-link--ghost" icon="download">Résumé</MagneticLink>
                </div>
              </div>
            </div>
            <HeroSystem />
          </div>
          <div className="hero__scroll mono"><span>SCROLL TO EXECUTE</span><i /></div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div>
            {[0, 1].map((copy) => (
              <span key={copy}>BUILD <i>◆</i> OPTIMIZE <i>◆</i> SOLVE <i>◆</i> SHIP <i>◆</i> LEARN <i>◆</i> REPEAT <i>◆</i> </span>
            ))}
          </div>
        </div>

        <MetricStrip />

        <section className="work" id="work">
          <SectionHead
            index="01"
            eyebrow="SELECTED WORK"
            title={<>Where code meets<br /><em>consequence.</em></>}
            copy="Three systems. Different constraints. One standard: the result should be visible, measurable, and useful."
          />
          <div className="project-stack">
            {PROJECTS.map((project) => <ProjectCard key={project.name} project={project} />)}
          </div>
        </section>

        <ExperienceSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
    </>
  );
}
