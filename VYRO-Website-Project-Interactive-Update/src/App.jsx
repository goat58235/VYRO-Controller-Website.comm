
import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines,
  Check, ChevronDown, CircleHelp, Cpu, Crosshair, Gamepad2,
  Menu, MoveHorizontal, ShieldCheck, SlidersHorizontal,
  Sparkles, X, Zap
} from 'lucide-react';

import controllerImage from './assets/vyro-controller-reference.webp';
import xFrontImage from './assets/vyro-x-front.webp';
import xRearImage from './assets/vyro-x-rear-concept.webp';
import p5FrontImage from './assets/vyro-p5-front.webp';
import p5RearImage from './assets/vyro-p5-rear-concept.webp';

const logoStyle = {
  width: '155px',
  height: '49px',
  maxWidth: '100%',
  objectFit: 'contain',
  display: 'block'
};

const products = {
  x: {
    name: 'VYRO X',
    type: 'XBOX / PC CONCEPT',
    color: 'blue',
    short: 'Precision in a sharper form.',
    desc: 'A carbon-fiber-inspired performance concept with electric-blue accents and an offset stick layout. Designed around a familiar Xbox-style control arrangement.',
    compatibility: 'In development · final platform compatibility and authentication not yet confirmed',
    layout: 'Offset joystick layout',
    accent: 'Electric blue'
  },
  p5: {
    name: 'VYRO P5',
    type: 'PLAYSTATION CONCEPT',
    color: 'purple',
    short: 'A different kind of control.',
    desc: 'White outer panels meet a carbon-fiber-inspired center, purple lighting and a symmetrical stick layout. A distinctive direction for PlayStation-style play.',
    compatibility: 'In development · final platform compatibility and authentication not yet confirmed',
    layout: 'Symmetrical joystick layout',
    accent: 'Electric purple'
  }
};

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <a
        className="brand"
        href="#/"
        onClick={() => setOpen(false)}
        aria-label="VYRO home"
      >
        <img
          src="/vyro-logo.png"
          alt="VYRO"
          style={logoStyle}
        />
      </a>

      <button
        className="mobile-menu"
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? 'nav open' : 'nav'}>
        <a href="#/products" onClick={() => setOpen(false)}>Controllers</a>
        <a href="#/technology" onClick={() => setOpen(false)}>Technology</a>
        <a href="#/about" onClick={() => setOpen(false)}>Our approach</a>
        <a href="#/support" onClick={() => setOpen(false)}>Support</a>
        <a
          className="nav-cta"
          href="#/products"
          onClick={() => setOpen(false)}
        >
          Explore VYRO <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a className="brand" href="#/" aria-label="VYRO home">
          <img
            src="/vyro-logo.png"
            alt="VYRO"
            style={logoStyle}
          />
        </a>

        <p>Built around your game.</p>

        <a href="#/support">
          Get in touch <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="footer-bottom">
        <span>© 2026 VYRO. Product concepts in development.</span>
        <span>Performance is a direction. Proof comes next.</span>
      </div>
    </footer>
  );
}

function Button({ href, children, secondary = false }) {
  return (
    <a className={secondary ? 'button button-secondary' : 'button'} href={href}>
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}

function ProductVisual({ variant = 'both', className = '' }) {
  return (
    <div className={`product-visual ${variant !== 'both' ? `focus-${variant}` : ''} ${className}`}>
      <img
        src={controllerImage}
        alt="VYRO controller design reference showing the black electric-blue VYRO X concept on the left and white, black and purple VYRO P5 concept on the right"
      />

      <div className="visual-label">
        <span className="live-dot" /> OFFICIAL DESIGN REFERENCE
      </div>

      {variant !== 'both' && (
        <div className="visual-focus">
          {variant === 'x' ? '01 / VYRO X' : '02 / VYRO P5'}
        </div>
      )}
    </div>
  );
}

function ProductCard({ id, product, index }) {
  return (
    <a className={`product-card ${product.color}`} href={`#/products/${id}`}>
      <div className="product-card-image">
        <img
          src={controllerImage}
          alt={`${product.name} concept in the official VYRO design reference`}
        />
        <span className="card-index">0{index + 1}</span>
        <span className="card-arrow"><ArrowUpRight /></span>
      </div>

      <div className="product-card-copy">
        <div>
          <span className="eyebrow">{product.type}</span>
          <h3>{product.name}</h3>
          <p>{product.short}</p>
        </div>
        <span className="product-accent" />
      </div>
    </a>
  );
}

function Feature({
  number,
  icon: Icon,
  title,
  summary,
  detail,
  status = 'DESIGN DIRECTION'
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className={`feature-row ${expanded ? 'expanded' : ''}`}>
      <button
        className="feature-trigger"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <span className="feature-number">{number}</span>
        <span className="feature-icon"><Icon size={20} /></span>

        <span className="feature-main">
          <strong>{title}</strong>
          <small>{summary}</small>
        </span>

        <span className="feature-status">{status}</span>
        <span className="feature-toggle">{expanded ? '−' : '+'}</span>
      </button>

      {expanded && (
        <div className="feature-detail">
          <p>{detail}</p>
          <span>Development note · final implementation and performance require prototype testing.</span>
        </div>
      )}
    </article>
  );
}

function Home() {
  return (
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="live-dot" /> THE NEXT INPUT
          </div>

          <h1>
            Control<br />
            <em>your</em> edge<span className="hero-period">.</span>
          </h1>

          <p className="hero-sub">
            A new direction in gaming hardware. Designed with intention,
            shaped for customization, and built around the way you play.
          </p>

          <div className="hero-actions">
            <Button href="#/products">Explore the controllers</Button>
            <a className="text-link" href="#/technology">
              Discover the thinking <ArrowDown size={15} />
            </a>
          </div>

          <div className="hero-meta">
            <span>01 / DESIGN FIRST</span>
            <span>CONCEPTS IN DEVELOPMENT</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-glow blue-glow" />
          <div className="hero-glow purple-glow" />
          <ProductVisual />
          <div className="hero-art-note">TWO DESIGNS. ONE VISION.</div>
        </div>
      </section>

      <section className="ticker">
        <div>
          FORM MEETS FUNCTION <span>✳</span>
          BUILT FOR YOUR PLAYSTYLE <span>✳</span>
          MADE TO BE YOURS <span>✳</span>
          FORM MEETS FUNCTION <span>✳</span>
        </div>
      </section>

      <section className="section wrap" id="controllers">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE LINEUP / 001—002</span>
            <h2>Meet your<br /><em>next controller.</em></h2>
          </div>

          <p>
            Two distinct designs. Each with its own character, layout and
            lighting language. Both are concepts being developed with
            performance and comfort in mind.
          </p>
        </div>

        <div className="product-grid">
          <ProductCard id="x" product={products.x} index={0} />
          <ProductCard id="p5" product={products.p5} index={1} />
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-inner wrap">
          <span className="eyebrow">THE VYRO POINT OF VIEW</span>
          <h2>Every detail should<br />have a <em>reason.</em></h2>

          <div className="manifesto-bottom">
            <p>
              Not another controller built around a spec sheet. VYRO starts
              with the experience: how it feels in your hands, how it adapts
              to you, and how every input should make sense.
            </p>
            <Button href="#/technology" secondary>Explore the design</Button>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-heading compact">
          <div>
            <span className="eyebrow">DESIGNED WITH INTENT</span>
            <h2>What we're<br /><em>working toward.</em></h2>
          </div>

          <p>
            These are product-development goals, not verified retail
            specifications. We will publish measured results when prototypes
            have been tested.
          </p>
        </div>

        <div className="feature-list">
          <Feature
            number="01"
            icon={Crosshair}
            title="A modular joystick system"
            summary="Replaceable modules and interchangeable thumbstick options"
            detail="The planned system explores pull-out joystick modules with a locking mechanism, plus short, medium and tall attachments in concave and convex shapes. Hall-effect or TMR sensing is under consideration. The final sensor, retention design and durability need engineering validation."
            status="IN DEVELOPMENT"
          />

          <Feature
            number="02"
            icon={Gamepad2}
            title="Four rear paddles"
            summary="Compact, ergonomic and independently mappable"
            detail="Both controller concepts are intended to include four redesigned rear paddles. The goal is to make additional inputs easier to reach without making the body feel bulky. Placement, travel, mapping and long-session comfort need hands-on testing."
            status="DESIGN TARGET"
          />

          <Feature
            number="03"
            icon={Zap}
            title="Responsive triggers"
            summary="Exploring adjustable travel and rapid-response modes"
            detail="Trigger travel adjustment and rapid-response modes are being investigated. Their actual behavior, reliability and competitive benefit depend on the mechanism and firmware selected for the final prototype."
            status="UNDER RESEARCH"
          />

          <Feature
            number="04"
            icon={AudioLines}
            title="A considered audio experience"
            summary="A VYRO P5 audio development priority"
            detail="The VYRO P5 concept has an audio goal focused on clearer sound, stronger bass and useful volume. Speaker layout, acoustic chamber, tuning, measurements and listening tests are still required before any performance claim can be made."
            status="UNDER RESEARCH"
          />

          <Feature
            number="05"
            icon={ShieldCheck}
            title="Comfort-led construction"
            summary="A slimmer silhouette with confident grip details"
            detail="The visual direction pairs carbon-fiber styling with textured grip areas and a slimmer overall profile. Final dimensions, materials, weight, durability and comfort must be evaluated on physical prototypes."
            status="DESIGN DIRECTION"
          />
        </div>
      </section>

      <section className="closing-cta wrap">
        <div>
          <span className="eyebrow">YOUR GAME. YOUR SETUP.</span>
          <h2>Find your<br /><em>VYRO.</em></h2>
        </div>
        <Button href="#/products">Choose your controller</Button>
      </section>
    </main>
  );
}

function Products() {
  return (
    <main className="page wrap">
      <div className="page-intro">
        <span className="eyebrow">THE COLLECTION / 001—002</span>
        <h1>Two ways to<br /><em>take control.</em></h1>
        <p>
          Explore the VYRO X and VYRO P5 design concepts. Each is built around
          a different platform-style layout and a shared focus on customization.
        </p>
      </div>

      <div className="product-grid product-grid-page">
        <ProductCard id="x" product={products.x} index={0} />
        <ProductCard id="p5" product={products.p5} index={1} />
      </div>

      <div className="reference-note">
        <ShieldCheck size={18} />
        <p>
          <strong>Design accuracy matters.</strong> The image shown is the
          official supplied front-view reference. It is not a complete set
          of product angles or a final production photograph.
        </p>
      </div>
    </main>
  );
}

function ProductPage({ id }) {
  const p = products[id];
  const isX = id === 'x';

  return (
    <main className="page wrap">
      <a className="back-link" href="#/products">
        <ArrowLeft size={15} /> All controllers
      </a>

      <section className={`product-hero ${p.color}`}>
        <div className="product-hero-copy">
          <span className="eyebrow">{p.type} / CONCEPT 0{isX ? '1' : '2'}</span>
          <h1>{p.name}<span className="hero-period">.</span></h1>
          <p className="product-lead">{p.short}</p>
          <p>{p.desc}</p>

          <div className="product-facts">
            <div><span>LAYOUT</span><strong>{p.layout}</strong></div>
            <div><span>ACCENT</span><strong>{p.accent}</strong></div>
          </div>

          <div className="status-note">
            <span className="live-dot" /> {p.compatibility}
          </div>
        </div>

        <div className="product-hero-image">
          <ProductVisual variant={id} />
        </div>
      </section>

      <section className="section product-detail-section">
        <div className="section-heading compact">
          <div>
            <span className="eyebrow">THE DETAILS</span>
            <h2>Designed to<br /><em>make sense.</em></h2>
          </div>

          <p>
            Explore the thinking behind the planned features. Each item is a
            design target until a working prototype confirms its implementation
            and performance.
          </p>
        </div>

        <div className="feature-list">
          <Feature
            number="01"
            icon={Crosshair}
            title="Removable joystick modules"
            summary="A replaceable module concept with interchangeable tops"
            detail="The planned pull-out module uses a locking concept and supports interchangeable thumbstick attachments. Different heights and concave or convex shapes are being considered. Hall-effect or TMR sensing remains a design possibility, not a confirmed component."
            status="IN DEVELOPMENT"
          />

          <Feature
            number="02"
            icon={Gamepad2}
            title="Four compact rear paddles"
            summary="Independent mapping with ergonomic placement"
            detail="Four rear paddles are part of the intended design for this controller. The final shape, reach, actuation feel and remapping method will be confirmed after prototype testing."
            status="DESIGN TARGET"
          />

          <Feature
            number="03"
            icon={Zap}
            title="Trigger response"
            summary="Adjustable travel and rapid-response modes being explored"
            detail="The trigger system is being investigated for adjustable travel and potential rapid-response behavior. No response time or competitive advantage is claimed until measured on hardware."
            status="UNDER RESEARCH"
          />

          <Feature
            number="04"
            icon={SlidersHorizontal}
            title="Personalized setup"
            summary="Thumbstick heights, shapes, textures and colors"
            detail="The customization direction includes short, medium and tall attachments, concave and convex profiles, and a range of textures and colors. Availability and the final attachment interface are not yet confirmed."
            status="PLANNED DIRECTION"
          />

          <Feature
            number="05"
            icon={ShieldCheck}
            title="Slimmer, grippy construction"
            summary="Carbon-fiber design language and textured grip zones"
            detail="The concept emphasizes a slimmer silhouette, textured grip areas and a carbon-fiber aesthetic. Final materials, dimensions, weight and durability remain subject to engineering and comfort testing."
            status="DESIGN DIRECTION"
          />

          {!isX && (
            <Feature
              number="06"
              icon={AudioLines}
              title="Audio development"
              summary="Clarity, bass and useful volume are priorities"
              detail="VYRO P5 audio development is exploring clearer sound, stronger bass and higher usable volume. No speaker specifications or measured improvements are available yet."
              status="UNDER RESEARCH"
            />
          )}
        </div>
      </section>

      <section className="compatibility-panel">
        <div>
          <span className="eyebrow">COMPATIBILITY STATUS</span>
          <h2>Built with a platform<br />in mind. <em>Not certified yet.</em></h2>
        </div>

        <p>
          {p.compatibility}. Platform authentication, connection behavior
          and supported features must be validated with the final hardware
          before compatibility can be advertised as confirmed.
        </p>
      </section>

      <section className="section">
        <div className="section-heading compact">
          <div>
            <span className="eyebrow">INTERACTIVE PRODUCT VIEW</span>
            <h2>Turn it around.<br /><em>See the details.</em></h2>
          </div>

          <p>
            Drag the controller from front to rear to explore the supplied
            design direction and a clearly labeled rear concept with four
            compact paddles.
          </p>
        </div>

        <ProductTurnViewer id={id} />
      </section>

      <JoystickModuleDemo id={id} />
    </main>
  );
}

function ProductTurnViewer({ id }) {
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragOrigin = React.useRef(null);

  const isX = id === 'x';
  const front = isX ? xFrontImage : p5FrontImage;
  const rear = isX ? xRearImage : p5RearImage;
  const p = products[id];

  const setFromPointer = e => {
    if (!dragOrigin.current) return;

    const delta = e.clientX - dragOrigin.current.x;

    setAngle(
      Math.max(
        0,
        Math.min(180, dragOrigin.current.angle + delta * 0.72)
      )
    );
  };

  const side = angle < 90 ? 'front' : 'rear';

  const onDown = e => {
    dragOrigin.current = { x: e.clientX, angle };
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onUp = () => {
    dragOrigin.current = null;
    setDragging(false);
  };

  return (
    <div className="turn-viewer">
      <div className="turn-viewer-header">
        <div>
          <span className="eyebrow">VYRO / TWO-ANGLE STUDY</span>
          <h3>{p.name} <span>— turn preview</span></h3>
        </div>

        <span className="viewer-tag">
          {side === 'front' ? 'FRONT / OFFICIAL REFERENCE' : 'REAR / CONCEPT RENDER'}
        </span>
      </div>

      <div
        className={`turn-stage ${dragging ? 'is-dragging' : ''}`}
        onPointerDown={onDown}
        onPointerMove={setFromPointer}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div className="turn-card" style={{ transform: `rotateY(${angle}deg)` }}>
          <div className="turn-face turn-front">
            <img draggable="false" src={front} alt={`${p.name} official front design reference`} />
          </div>

          <div className="turn-face turn-back">
            <img draggable="false" src={rear} alt={`${p.name} rear concept showing four proposed paddles, two on each grip`} />
          </div>
        </div>

        <div className="turn-stage-hint">
          <MoveHorizontal size={15} /> Drag left or right to turn the controller
        </div>

        <div className="turn-index">
          {side === 'front' ? '01 / FRONT' : '02 / REAR'}
        </div>
      </div>

      <div className="turn-controls">
        <button
          className={side === 'front' ? 'active' : ''}
          onClick={() => setAngle(0)}
        >
          Front
        </button>

        <input
          aria-label="Rotate controller from front to rear"
          type="range"
          min="0"
          max="180"
          step="1"
          value={angle}
          onChange={e => setAngle(Number(e.target.value))}
        />

        <button
          className={side === 'rear' ? 'active' : ''}
          onClick={() => setAngle(180)}
        >
          Rear · 4 paddles
        </button>

        <span className="turn-degree">{Math.round(angle)}°</span>
      </div>

      <p className="turn-disclaimer">
        <strong>Design accuracy note:</strong> the front is cropped from the
        supplied VYRO reference photo. The rear is a concept render created
        to visualize the planned four-paddle layout; paddle shape, placement,
        housing and lighting are not final. This is a two-view 180° preview,
        not a true 360° product model.
      </p>
    </div>
  );
}

function JoystickModuleDemo({ id }) {
  const videoRef = React.useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      time: 0,
      title: 'Unlock the module',
      detail: 'A proposed locking action releases the removable joystick module.'
    },
    {
      time: 0.72,
      title: 'Lift the module',
      detail: 'The joystick module is shown lifting vertically from its socket.'
    },
    {
      time: 1.42,
      title: 'Replace and reseat',
      detail: 'The concept shows the module ready to be replaced and secured.'
    }
  ];

  const jumpToStep = i => {
    setActiveStep(i);

    const video = videoRef.current;

    if (video) {
      video.currentTime = steps[i].time;

      const playPromise = video.play();

      if (playPromise?.catch) {
        playPromise.catch(() => {});
      }
    }
  };

  return (
    <section className="section joystick-demo-section">
      <div className="section-heading compact">
        <div>
          <span className="eyebrow">MODULAR INPUT / DEVELOPMENT DEMO</span>
          <h2>Swap your<br /><em>stick setup.</em></h2>
        </div>

        <p>
          A short motion study shows the intended pull-out idea: release,
          lift, then replace. The final locking mechanism and connector
          design still need engineering validation.
        </p>
      </div>

      <div className="joystick-demo-grid">
        <div className="joystick-video-wrap">
          <video
            ref={videoRef}
            className="joystick-video"
            controls
            playsInline
            preload="metadata"
            poster="/media/joystick-module-poster.webp"
            aria-label="Illustrative animation of a removable joystick module concept"
          >
            <source src="/media/joystick-module-demo.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>

          <div className="demo-caption">
            <span className="live-dot" /> ILLUSTRATIVE ENGINEERING MOTION STUDY
          </div>
        </div>

        <div className="joystick-demo-steps">
          <span className="eyebrow">HOW THE CONCEPT WORKS</span>

          {steps.map((step, i) => (
            <button
              key={step.title}
              className={`demo-step ${activeStep === i ? 'selected' : ''}`}
              onClick={() => jumpToStep(i)}
            >
              <span className="demo-step-number">0{i + 1}</span>

              <span>
                <strong>{step.title}</strong>
                <small>{step.detail}</small>
              </span>

              <ArrowRight size={16} />
            </button>
          ))}

          <p className="demo-note">
            Concept only · this is a design animation, not footage of a
            finished or tested VYRO controller. Sensor type, retention
            strength, contact design and service life are not yet confirmed.
          </p>
        </div>
      </div>
    </section>
  );
}

function Technology() {
  return (
    <main className="page wrap">
      <div className="page-intro">
        <span className="eyebrow">ENGINEERING WITH INTENT</span>
        <h1>Good ideas.<br /><em>Proven in testing.</em></h1>
        <p>
          VYRO is exploring controller features with a simple standard:
          explain the goal, build the hardware, then measure what it actually does.
        </p>
      </div>

      <div className="technology-grid">
        <div className="tech-card">
          <Crosshair />
          <span>01 / INPUT</span>
          <h3>Modular sticks</h3>
          <p>Replaceable modules and adjustable thumbstick attachments are being explored for different playstyles.</p>
        </div>

        <div className="tech-card">
          <Gamepad2 />
          <span>02 / CONTROL</span>
          <h3>Rear paddle system</h3>
          <p>Four compact, independently mappable paddles are part of the intended design direction.</p>
        </div>

        <div className="tech-card">
          <Zap />
          <span>03 / RESPONSE</span>
          <h3>Trigger tuning</h3>
          <p>Adjustable trigger travel and rapid-response behavior are research priorities.</p>
        </div>

        <div className="tech-card">
          <AudioLines />
          <span>04 / SOUND</span>
          <h3>P5 audio</h3>
          <p>Speaker clarity, bass response and usable volume are being investigated for VYRO P5.</p>
        </div>
      </div>

      <div className="honesty-block">
        <Sparkles />
        <div>
          <h2>No made-up numbers.</h2>
          <p>
            We won't publish latency, drift, durability, audio or compatibility
            claims without appropriate testing. Development targets are not
            final specifications.
          </p>
        </div>
      </div>
    </main>
  );
}

function About() {
  return (
    <main className="page wrap">
      <div className="page-intro">
        <span className="eyebrow">ABOUT VYRO</span>
        <h1>Designed around<br /><em>the player.</em></h1>
        <p>
          VYRO is an emerging gaming controller concept focused on
          performance-minded design, customization and comfort.
        </p>
      </div>

      <div className="about-image">
        <ProductVisual />
      </div>

      <div className="about-copy">
        <h2>Not just how it looks.<br /><em>How it works.</em></h2>
        <p>
          The first two VYRO concepts take different visual routes: the
          electric-blue VYRO X with an offset stick layout, and the
          purple-accented VYRO P5 with a symmetrical layout and white outer
          panels. The shared goal is a controller that feels considered from
          the first touch to the last input.
        </p>
        <p>
          We're at the development stage. The designs and feature directions
          shown here are a starting point, and the details will be refined
          through engineering, testing and feedback.
        </p>
      </div>
    </main>
  );
}

function Support() {
  const [open, setOpen] = useState(0);

  const faqs = [
    [
      'Are VYRO controllers available to buy?',
      'Not yet. VYRO is currently a product concept in development. There is no active checkout or confirmed release date.'
    ],
    [
      'Are the controllers officially compatible with Xbox or PlayStation?',
      'Compatibility and platform authentication have not been confirmed. Final hardware and platform testing are required before we can make that claim.'
    ],
    [
      'Will the joysticks be replaceable?',
      'Replaceable joystick modules and interchangeable attachments are part of the development direction. The final mechanism and supported options are still being worked out.'
    ],
    [
      'Will there be a real 360° viewer?',
      'Yes, once accurate multi-angle captures or a complete 3D model are available. The current site labels its image explorer honestly as a single-angle reference.'
    ],
    [
      'How can I contact VYRO?',
      'Dedicated VYRO support channels are being prepared. An official brand inbox and brand-owned social profiles will be published here once they are ready.'
    ]
  ];

  return (
    <main className="page wrap">
      <div className="page-intro">
        <span className="eyebrow">SUPPORT / FAQ</span>
        <h1>Clear answers.<br /><em>No guesswork.</em></h1>
        <p>What is confirmed, what is still being developed, and what comes next.</p>
      </div>

      <div className="faq-list">
        {faqs.map(([q, a], i) => (
          <article className="faq-item" key={q}>
            <button onClick={() => setOpen(open === i ? -1 : i)}>
              <span>0{i + 1}</span>
              <strong>{q}</strong>
              <ChevronDown className={open === i ? 'rotated' : ''} />
            </button>

            {open === i && <p>{a}</p>}
          </article>
        ))}
      </div>

      <div className="support-contact">
        <CircleHelp />
        <div>
          <h3>Official VYRO contact</h3>
          <p>
            Brand-owned support channels are being prepared. This page will
            be updated when the official VYRO inbox and social profiles are ready.
          </p>
        </div>
      </div>
    </main>
  );
}

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const change = () => {
      setRoute(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', change);

    return () => window.removeEventListener('hashchange', change);
  }, []);

  const page = useMemo(() => {
    if (route === '#/products') return <Products />;

    if (route.startsWith('#/products/')) {
      const id = route.split('/')[2];
      return products[id] ? <ProductPage id={id} /> : <Products />;
    }

    if (route === '#/technology') return <Technology />;
    if (route === '#/about') return <About />;
    if (route === '#/support') return <Support />;

    return <Home />;
  }, [route]);

  return (
    <>
      <Header />
      {page}
      <Footer />
    </>
  );
}

export default App;
