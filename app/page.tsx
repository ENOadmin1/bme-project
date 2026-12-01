import Link from "next/link";

const programs = [
  { number: "01", title: "Aerobics", text: "Get your heart moving, build stamina, and find joy in moving together.", link: "Move with us" },
  { number: "02", title: "Strength", text: "Build practical strength at your pace, with guidance for every level.", link: "Build strength" },
  { number: "03", title: "Yoga", text: "Make time for mobility, balance, breath, and a calmer mind.", link: "Find your balance" },
  { number: "04", title: "BME Talks", text: "Learn the essentials of training, recovery, and habits that support wellbeing.", link: "Learn with BME" },
];

export default function Home() {
  return (
    <main>
      <header className="nav-shell">
        <Link className="brand" href="/" aria-label="BME home">BME<span>.</span></Link>
        <nav aria-label="Primary navigation">
          <Link href="#programs">Programs</Link>
          <Link href="#approach">Our approach</Link>
          <Link href="#education">BME Talks</Link>
          <Link href="#shop">Shop</Link>
          <Link href="#about">About</Link>
          <Link href="#contact">Contact</Link>
        </nav>
        <div className="nav-actions">
          <Link className="login" href="/login">Log in</Link>
          <Link className="nav-cta" href="/sign-up">Join BME</Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu"><span /><span /><span /></summary>
          <nav className="mobile-links" aria-label="Mobile navigation">
            <Link href="#programs">Programs</Link>
            <Link href="#approach">Our approach</Link>
            <Link href="#education">BME Talks</Link>
            <Link href="#shop">Shop</Link>
            <Link href="#about">About</Link>
            <Link href="#contact">Contact</Link>
            <Link href="/login">Log in</Link>
            <Link href="/sign-up">Join BME</Link>
          </nav>
        </details>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Body · Mind · Energy</p>
          <h1>Move with<br /><em>purpose.</em></h1>
          <p className="hero-text">Fitness and wellbeing for real life. Move more, feel stronger, ease your mind, and build healthy habits that stay with you.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#programs">Explore BME <b>↗</b></Link>
            <Link className="button button-ghost" href="#approach">Our approach</Link>
          </div>
        </div>
        <div className="hero-visual" role="img" aria-label="People moving and training in a gym">
          <div className="hero-badge"><strong>BME</strong><span>Strength for<br />all of life</span></div>
        </div>
      </section>

      <section className="pillars" id="programs">
        <div className="section-heading">
          <p>Find your way in</p>
          <h2>Move more.<br />Feel more you.</h2>
        </div>
        <div className="program-grid">
          {programs.map((program) => (
            <article className="program-card" key={program.number}>
              <span className="program-number">{program.number}</span>
              <div>
                <h3>{program.title}</h3>
                <p>{program.text}</p>
                <Link href={program.number === "04" ? "#education" : "#approach"}>{program.link} <span>→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="coaches" id="approach">
        <div>
          <p className="eyebrow"><span /> Progress for real life</p>
          <h2>Small steps.<br />Stronger habits.</h2>
        </div>
        <div className="coach-copy">
          <p>There is no one-size-fits-all path to feeling well. Start where you are, learn what works for you, and keep building a routine that can grow with your life.</p>
          <Link className="button button-primary" href="#programs">Find your starting point <b>↗</b></Link>
        </div>
      </section>

      <section className="pillars" id="education">
        <div className="section-heading">
          <p>Knowledge you can use</p>
          <h2>Good health grows<br />with understanding.</h2>
        </div>
        <p className="education-copy">BME Talks and practical gym education make it easier to understand your training, care for your wellbeing, and make informed choices—one useful lesson at a time.</p>
        <Link className="education-link" href="#about">Discover what BME stands for <span>↗</span></Link>
      </section>

      <section className="coaches" id="shop">
        <div>
          <p className="eyebrow"><span /> The BME shop</p>
          <h2>Tools for your<br />wellbeing journey.</h2>
        </div>
        <div className="coach-copy">
          <p>We’re putting together a collection of practical BME gear and resources to support your movement, training, and healthy habits. The shop is coming soon.</p>
          <Link className="button button-primary" href="#programs">Explore BME programs <b>↗</b></Link>
        </div>
      </section>

      <section className="pillars member-section" id="members">
        <div className="section-heading">
          <p>Your BME community</p>
          <h2>Your BME<br />account.</h2>
        </div>
        <p className="education-copy">Create an account to access your private member area, or log in if you’re already part of BME.</p>
        <div className="member-actions">
          <Link className="button button-primary" href="/sign-up">Create an account <b>↗</b></Link>
          <Link className="button button-ghost" href="/login">Log in</Link>
        </div>
      </section>

      <section className="about" id="about">
        <p className="eyebrow"><span /> Body · Mind · Energy</p>
        <div className="about-grid">
          <h2>Wellbeing is<br />the <em>whole picture.</em></h2>
          <div className="about-copy">
            <p><strong>Body.</strong> Build strength, improve mobility, and support your fitness through aerobics and strength training.</p>
            <p><strong>Mind.</strong> Reduce stress, find balance through yoga, and learn practical ways to care for your wellbeing.</p>
            <p><strong>Energy.</strong> Develop healthy habits and sustainable routines that help you feel ready for everyday life.</p>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow"><span /> Start a conversation</p>
          <h2>We’re here to help<br />you find your next step.</h2>
        </div>
        <div className="contact-copy">
          <p>Whether you’re new to fitness or building on what you already know, explore BME programs and wellness talks to find a place to begin.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#programs">Explore programs <b>↗</b></Link>
            <Link className="button button-ghost" href="#education">Explore BME Talks</Link>
          </div>
        </div>
      </section>

      <footer>
        <Link className="brand brand-footer" href="/">BME<span>.</span></Link>
        <p>Move well. Feel well. Live well.</p>
        <p>© {new Date().getFullYear()} BME</p>
      </footer>
    </main>
  );
}
