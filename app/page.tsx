import Image from "next/image";
import PinchoEffects from "./PinchoEffects";

function LogoMark() {
  return (
    <div className="nav-logo-mark">
      <Image
        src="/logo-mark.jpg"
        alt="Pincho capybara logo"
        width={44}
        height={44}
      />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <PinchoEffects />

      <nav id="main-nav" className="site-nav">
        <a href="#" className="nav-logo">
          <LogoMark />
          <span className="nav-logo-text">Pincho</span>
        </a>
        <ul className="nav-links">
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#how-we-work">How we work</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#" className="nav-cta">
              Let&apos;s talk
            </a>
          </li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-grain" />
        <div className="hero-orb" />
        <div className="hero-orb2" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <span className="hero-eyebrow">
            Technology partner · Buenos Aires
          </span>
          <div className="hero-rule" />
          <h1 className="hero-title">
            We build the
            <br />
            <em>
              software your
              <br />
              business needs
            </em>
          </h1>
          <p className="hero-sub">
            From embedding senior engineers into your team to shipping full
            products with AI-powered speed — Pincho is the technology partner
            that grows with you.
          </p>
          <div className="hero-actions">
            <a href="#" className="btn-primary">
              Let&apos;s work together
            </a>
            <a href="#services" className="btn-ghost">
              See our services
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card-stack">
            <div className="hcard hcard-secondary">
              <div className="card-label">Projects delivered</div>
              <div className="card-metric">
                180+ <span>since 2019</span>
              </div>
              <div className="card-row">
                <div
                  className="card-avatar"
                  style={{ background: "var(--brown-500)", fontSize: "0.55rem" }}
                >
                  12 IND
                </div>
                <div className="card-caption">Across 12 industries</div>
              </div>
            </div>
            <div className="hcard hcard-main">
              <div className="card-label">Engineers on demand</div>
              <div className="card-metric">
                40+ <span>ready to embed</span>
              </div>
              <div className="card-bar">
                <div className="card-bar-fill" />
              </div>
              <div className="card-row">
                <div
                  className="card-avatar"
                  style={{ background: "var(--green-600)", fontSize: "0.55rem" }}
                >
                  AI
                </div>
                <div className="card-caption">
                  AI-augmented · 3× faster delivery
                </div>
              </div>
            </div>
            <div className="hcard hcard-tertiary">
              <div className="card-label">Client retention</div>
              <div
                className="card-metric"
                style={{ fontSize: "1.6rem", color: "var(--green-800)" }}
              >
                94%
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="logos reveal">
        <p className="logos-label">Trusted by teams at</p>
        <div className="logos-row">
          <span className="logo-item">Fieldstone</span>
          <span className="logo-item">Verdera</span>
          <span className="logo-item">Capibara Labs</span>
          <span className="logo-item">Nordsea</span>
          <span className="logo-item">Grünwald</span>
        </div>
      </div>

      <section className="section" id="services">
        <div className="section-header reveal">
          <span className="section-eyebrow">What we do</span>
          <h2 className="section-title">
            One partner.
            <br />
            Every technology need.
          </h2>
          <p className="section-sub">
            Whether you need one great engineer or a full product team, we bring
            the skills, the speed and the calm to make it happen.
          </p>
        </div>

        <div className="svc-grid-top">
          <div className="svc-card svc-card-light reveal reveal-left">
            <span className="svc-num svc-num-light">01 — Staff Augmentation</span>
            <h3 className="svc-title svc-title-lg">
              Your team,
              <br />
              instantly expanded
            </h3>
            <p className="svc-body svc-body-lg">
              We embed senior engineers, designers and architects directly into
              your squad — on your tools, your timezone, your culture. No
              ramp-up drag, no agency overhead. Just great people who get
              things done.
            </p>
            <div className="tags">
              <span className="tag tag-light">Full-stack engineers</span>
              <span className="tag tag-light">DevOps &amp; cloud</span>
              <span className="tag tag-light">UX/UI designers</span>
              <span className="tag tag-light">Tech leads</span>
              <span className="tag tag-light">Architects</span>
            </div>
          </div>

          <div className="svc-card svc-card-dark reveal reveal-right">
            <span className="svc-num svc-num-dark">
              02 — Product Development
            </span>
            <h3 className="svc-title svc-title-lg">
              From napkin sketch
              <br />
              to live product
            </h3>
            <p className="svc-body svc-body-lg">
              We handle discovery, design, architecture and delivery end to end
              — so you focus on your business while we build your technology.
              Transparent, agile and relentlessly focused on shipping.
            </p>
            <div className="tags">
              <span className="tag tag-dark">Discovery &amp; scoping</span>
              <span className="tag tag-dark">MVP to scale</span>
              <span className="tag tag-dark">Web &amp; mobile</span>
              <span className="tag tag-dark">Ongoing ownership</span>
            </div>
          </div>
        </div>

        <div className="svc-grid-mid">
          <div className="svc-card svc-card-green svc-card-sm reveal d1">
            <span className="svc-num svc-num-green">03 — AI Integration</span>
            <h3 className="svc-title svc-title-md">
              AI for speed
              <br />
              &amp; reliability
            </h3>
            <p className="svc-body svc-body-sm">
              We integrate AI into your development workflow and your product —
              cutting delivery time, reducing errors and building systems that
              keep improving on their own.
            </p>
          </div>
          <div className="svc-card svc-card-sand svc-card-sm reveal d2">
            <span className="svc-num svc-num-sand">04 — New Technologies</span>
            <h3 className="svc-title svc-title-md">
              Stay at the
              <br />
              cutting edge
            </h3>
            <p className="svc-body svc-body-sm">
              We evaluate, prototype and implement what&apos;s actually worth
              adopting — from LLM-powered workflows to edge computing,
              WebAssembly and beyond. No hype, just results.
            </p>
          </div>
          <div className="svc-card svc-card-light svc-card-sm reveal d3">
            <span className="svc-num svc-num-light">05 — Architecture</span>
            <h3 className="svc-title svc-title-md">
              Decisions that
              <br />
              prevent years of pain
            </h3>
            <p className="svc-body svc-body-sm">
              Our senior architects help you design systems that are scalable
              and maintainable — built for where you want to be, not just where
              you are today.
            </p>
          </div>
        </div>

        <div className="svc-grid-bot">
          <div className="svc-row-card reveal reveal-left">
            <div className="svc-row-num">06</div>
            <div>
              <h3
                className="svc-title svc-title-md"
                style={{ color: "var(--brown-900)" }}
              >
                Legacy Modernization
              </h3>
              <p
                className="svc-body svc-body-sm"
                style={{ color: "var(--text-mid)" }}
              >
                That 15-year-old monolith doesn&apos;t have to be a prison. We
                migrate, refactor and re-architect legacy systems with zero
                disruption — incremental, safe and properly tested at every
                step.
              </p>
            </div>
          </div>
          <div className="svc-row-card reveal reveal-right">
            <div className="svc-row-num">07</div>
            <div>
              <h3
                className="svc-title svc-title-md"
                style={{ color: "var(--brown-900)" }}
              >
                Data &amp; Analytics Engineering
              </h3>
              <p
                className="svc-body svc-body-sm"
                style={{ color: "var(--text-mid)" }}
              >
                We design and build data infrastructure — warehouses, ETL
                pipelines, dashboards and ML-ready datasets — that turn raw
                information into the decisions that move your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="process-section" id="how-we-work">
        <div style={{ maxWidth: "580px" }} className="reveal">
          <span
            className="section-eyebrow"
            style={{ color: "var(--brown-300)" }}
          >
            Our approach
          </span>
          <h2
            className="section-title"
            style={{ color: "var(--cream)" }}
          >
            Calm, structured,
            <br />
            relentlessly effective
          </h2>
          <p
            className="section-sub"
            style={{ color: "rgba(240,221,208,0.6)" }}
          >
            We don&apos;t do chaos. Every engagement follows a clear process
            that keeps you informed, in control and never surprised.
          </p>
        </div>
        <div className="process-steps">
          <div className="process-step reveal d1">
            <div className="step-num">01</div>
            <h4 className="step-title">Discover</h4>
            <p className="step-body">
              We listen before we build. Deep-dive sessions to understand your
              goals, constraints, users and existing systems — nothing is
              assumed.
            </p>
          </div>
          <div className="process-step reveal d2">
            <div className="step-num">02</div>
            <h4 className="step-title">Design</h4>
            <p className="step-body">
              Architecture, roadmap and UX before a single line of code. We make
              decisions with your team, not for them.
            </p>
          </div>
          <div className="process-step reveal d3">
            <div className="step-num">03</div>
            <h4 className="step-title">Build</h4>
            <p className="step-body">
              Agile sprints, weekly demos, full transparency. AI-assisted
              development keeps delivery fast without cutting corners.
            </p>
          </div>
          <div className="process-step reveal d4">
            <div className="step-num">04</div>
            <h4 className="step-title">Evolve</h4>
            <p className="step-body">
              We don&apos;t disappear after launch. Ongoing support, monitoring
              and iteration — growing the product alongside your business.
            </p>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div style={{ maxWidth: "600px" }} className="reveal">
          <span className="section-eyebrow">By the numbers</span>
          <h2 className="section-title">
            The partner your
            <br />
            business deserves
          </h2>
          <p className="section-sub">
            Proven track record. Real engineers. Argentinian roots, global
            reach.
          </p>
        </div>
        <div className="about-grid">
          <div className="about-tile reveal d1">
            <div className="tile-label">Projects delivered</div>
            <div className="tile-big" style={{ color: "var(--brown-500)" }}>
              <span className="count-num" data-target="180">
                0
              </span>
              +
            </div>
            <div className="tile-body">
              Across startups, scale-ups and enterprise clients in 12+ industries
              worldwide.
            </div>
          </div>
          <div className="about-tile reveal d2">
            <div className="tile-label">Our origin</div>
            <div className="tile-story-title">
              Born in Argentina,
              <br />
              grown worldwide
            </div>
            <div className="tile-body">
              Like the capincho — Argentina&apos;s most beloved animal — Pincho
              is calm, communal and surprisingly strong. We started in Buenos
              Aires and built a team spread across LATAM and Europe, combining
              world-class engineering with genuine warmth.
            </div>
          </div>
          <div className="about-tile reveal d3">
            <div className="tile-label">Client retention</div>
            <div className="tile-big" style={{ color: "var(--green-600)" }}>
              <span className="count-num" data-target="94">
                0
              </span>
              %
            </div>
            <div className="tile-body">
              Clients keep coming back. That says everything.
            </div>
          </div>
          <div className="about-tile reveal d4">
            <div className="tile-label">Engineers available</div>
            <div className="tile-big" style={{ color: "var(--brown-500)" }}>
              <span className="count-num" data-target="40">
                0
              </span>
              +
            </div>
            <div className="tile-body">
              Senior talent ready to embed in your team within days.
            </div>
          </div>
          <div className="about-tile reveal d5">
            <div className="tile-label">AI speed boost</div>
            <div className="tile-big" style={{ color: "var(--green-600)" }}>
              3×
            </div>
            <div className="tile-body">
              Average delivery acceleration with our AI-integrated workflow.
            </div>
          </div>
        </div>
      </section>

      <section className="testi-section">
        <div className="section-header reveal">
          <span className="section-eyebrow">What clients say</span>
          <h2 className="section-title">Partners, not vendors</h2>
        </div>
        <div className="testi-grid">
          <div className="testi-card reveal d1">
            <p className="testi-quote">
              &ldquo;We needed three senior engineers embedded fast. Pincho had
              them in our Slack and standups within a week. They felt like team
              members from day one.&rdquo;
            </p>
            <div className="testi-author">
              <div className="testi-avatar">LR</div>
              <div>
                <div className="testi-name">Laura Reyes</div>
                <div className="testi-role">
                  CTO, Fieldstone Technologies
                </div>
              </div>
            </div>
          </div>
          <div className="testi-card reveal d2">
            <p className="testi-quote">
              &ldquo;They took our vague product idea and turned it into a
              shipped MVP in 10 weeks. The AI-assisted workflow they use is
              genuinely different — faster without feeling rushed.&rdquo;
            </p>
            <div className="testi-author">
              <div
                className="testi-avatar"
                style={{ background: "var(--green-600)" }}
              >
                MO
              </div>
              <div>
                <div className="testi-name">Matteo Olivieri</div>
                <div className="testi-role">Founder, Verdera</div>
              </div>
            </div>
          </div>
          <div className="testi-card reveal d3">
            <p className="testi-quote">
              &ldquo;Our legacy monolith was a nightmare. Pincho modernized it
              over six months while we kept shipping. Zero downtime, no drama. I
              still can&apos;t believe how smoothly it went.&rdquo;
            </p>
            <div className="testi-author">
              <div
                className="testi-avatar"
                style={{ background: "var(--brown-700)" }}
              >
                SK
              </div>
              <div>
                <div className="testi-name">Sara Kovács</div>
                <div className="testi-role">VP Engineering, Nordsea</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stack-section">
        <div className="section-header reveal">
          <span className="section-eyebrow">Our stack</span>
          <h2 className="section-title">We work with what works</h2>
          <p className="section-sub">
            Opinions on quality, not religion about tools. We choose the right
            technology for the job.
          </p>
        </div>
        <div className="stack-grid">
          <div className="stack-pill reveal d1">React / Next.js</div>
          <div className="stack-pill reveal d2">Python / FastAPI</div>
          <div className="stack-pill reveal d3">AWS · GCP · Azure</div>
          <div className="stack-pill reveal d4">LLMs &amp; AI Agents</div>
          <div className="stack-pill reveal d5">Docker / Kubernetes</div>
          <div className="stack-pill reveal d1">React Native</div>
          <div className="stack-pill reveal d2">Node.js / Go / Rust</div>
          <div className="stack-pill reveal d3">PostgreSQL / Redis</div>
          <div className="stack-pill reveal d4">GraphQL / REST</div>
          <div className="stack-pill reveal d5">Security &amp; Compliance</div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-orb cta-orb-1" />
        <div className="cta-orb cta-orb-2" />
        <div className="reveal">
          <div className="cta-eyebrow">Let&apos;s build something great</div>
          <h2 className="cta-title">
            Your next project starts
            <br />
            with a conversation
          </h2>
          <p className="cta-sub">
            Whether you need one engineer or a full team, a quick consult or an
            end-to-end product — we&apos;d love to hear what you&apos;re working
            on.
          </p>
          <div className="cta-actions">
            <a href="#" className="cta-btn-primary">
              Schedule a free call
            </a>
            <a href="#" className="cta-btn-outline">
              See our work
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <a
              href="#"
              className="nav-logo"
              style={{ textDecoration: "none" }}
            >
              <LogoMark />
              <span className="nav-logo-text">Pincho</span>
            </a>
            <p className="footer-tagline">
              Your technology partner.
              <br />
              Staff augmentation, product development
              <br />
              and AI — built with calm confidence.
            </p>
          </div>
          <div>
            <div className="footer-col-title">Services</div>
            <ul className="footer-links">
              <li>
                <a href="#">Staff Augmentation</a>
              </li>
              <li>
                <a href="#">Product Development</a>
              </li>
              <li>
                <a href="#">AI Integration</a>
              </li>
              <li>
                <a href="#">Tech Consulting</a>
              </li>
              <li>
                <a href="#">Legacy Modernization</a>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
              <li>
                <a href="#">About us</a>
              </li>
              <li>
                <a href="#">Our work</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Contact</div>
            <ul className="footer-links">
              <li>
                <a href="#">hello@pincho.dev</a>
              </li>
              <li>
                <a href="#">Schedule a call</a>
              </li>
              <li>
                <a href="#">LinkedIn</a>
              </li>
              <li>
                <a href="#">Privacy policy</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Pincho. All rights reserved.</span>
          <span>Made with care in Buenos Aires</span>
        </div>
      </footer>
    </>
  );
}
