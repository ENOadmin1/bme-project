import Link from "next/link";

const programs = [
  { number: "01", title: "Yoga", text: "Build mobility, balance, and calm through guided practice.", link: "Explore yoga" },
  { number: "02", title: "Training", text: "Strength and conditioning designed around your goals.", link: "Explore training" },
  { number: "03", title: "Programs", text: "Structured plans that unite movement, recovery, and habit.", link: "View programs" },
];

export default function Home() {
  return (
    <main>
      <header className="nav-shell">
        <Link className="brand" href="/" aria-label="BME home">BME<span>.</span></Link>
        <nav aria-label="Primary navigation">
          <Link href="#programs">Programs</Link>
          <Link href="#coaches">Coaches</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/talks">BME Talks</Link>
          <Link href="#about">About</Link>
        </nav>
        <div className="nav-actions">
          <Link className="login" href="/login">Log in</Link>
          <Link className="nav-cta" href="/sign-up">Join now</Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu"><span /><span /><span /></summary>
          <nav className="mobile-links" aria-label="Mobile navigation">
            <Link href="#programs">Programs</Link>
            <Link href="#coaches">Coaches</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/talks">BME Talks</Link>
            <Link href="#about">About</Link>
            <Link href="/login">Log in / Sign up</Link>
          </nav>
        </details>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Body · Mind · Energy</p>
          <h1>Move with<br /><em>purpose.</em></h1>
          <p className="hero-text">Build a stronger body, clearer mind, and lasting energy—with expert coaching made for real life.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#programs">Explore programs <b>↗</b></Link>
            <Link className="button button-ghost" href="#coaches">Find a coach</Link>
          </div>
        </div>
        <div className="hero-visual" role="img" aria-label="Athlete training in a modern gym">
          <div className="hero-badge"><strong>30+</strong><span>Expert-led<br />sessions</span></div>
        </div>
      </section>

      <section className="pillars" id="programs">
        <div className="section-heading">
          <p>Choose your focus</p>
          <h2>One energy.<br />Three ways to move.</h2>
        </div>
        <div className="program-grid">
          {programs.map((program) => (
            <article className="program-card" key={program.number}>
              <span className="program-number">{program.number}</span>
              <div>
                <h3>{program.title}</h3>
                <p>{program.text}</p>
                <Link href="/programs">{program.link} <span>→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="coaches" id="coaches">
        <div>
          <p className="eyebrow"><span /> Personal guidance</p>
          <h2>Coaching that<br />moves with you.</h2>
        </div>
        <div className="coach-copy">
          <p>Every goal is personal. Train with a coach who listens, adapts, and helps you build momentum that lasts.</p>
          <Link className="button button-primary" href="/coaches">Meet the coaches <b>↗</b></Link>
        </div>
      </section>

      <footer>
        <Link className="brand brand-footer" href="/">BME<span>.</span></Link>
        <p>Body Mind Energy</p>
        <p>© {new Date().getFullYear()} BME</p>
      </footer>
    </main>
  );
}
