import type { Metadata } from "next";
import { CategoryPage, OfferingStatus } from "../components/site-chrome";
import { getPublicSiteContent } from "../../lib/site-content";
import { getBmeWhatsAppUrl } from "../../lib/contact";

export const metadata: Metadata = {
  title: "Talk to a Coach | BME — Body Mind Energy",
};

export default async function CoachPage() {
  const { settings, catalogue } = await getPublicSiteContent();
  const coachingEnquiryUrl = getBmeWhatsAppUrl(
    settings.whatsapp,
    "Hello BME, I’d like to ask about coaching. My goal is [briefly describe your goal], and my preferred days/times are [add availability]. Please confirm the available coaching options and prices.",
  );
  return (
    <CategoryPage
      pageKey="coach"
      eyebrow="Personal support"
      title="Talk to a coach."
      lead="Personal coaching can help you create a more focused approach to training, movement, and healthy routines. Tell BME what you want to work on, and ask which services are currently available."
    >
      <section className="coach-preview-panel">
        <figure className="coach-preview-figure">
          <img src="/images/bme-coach-preview.svg" alt="Illustrative BME fitness coach concept, not a photograph of a real staff member" />
          <figcaption>Illustrative coach-profile preview · not a real staff photo</figcaption>
        </figure>
        <div className="coach-preview-copy">
          <OfferingStatus>Enquire</OfferingStatus>
          <p className="eyebrow"><span /> Coach availability</p>
          <h2>Support shaped around your goals.</h2>
          <p>Ask BME about one-to-one fitness training, assessments and goal setting, strength and conditioning, beginner guidance, or a suitable group activity. We’ll confirm the coach, location, timetable, session format, and price before you book.</p>
          <dl className="coach-availability">
            <div><dt>Current booking route</dt><dd>WhatsApp enquiry</dd></div>
            <div><dt>Coach schedule</dt><dd>Confirm with BME</dd></div>
            <div><dt>Session prices</dt><dd>Confirm before booking</dd></div>
          </dl>
          <div className="member-actions coach-primary-actions">
            <a
              className="button button-primary"
              href={coachingEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Start a WhatsApp conversation with the BME coaching team"
            >
              WhatsApp the coach team <b aria-hidden="true">↗</b>
            </a>
            <a className="button button-ghost" href={`mailto:${settings.email}?subject=Book%20a%20BME%20coach`}>Email BME</a>
          </div>
        </div>
      </section>
      <section className="coach-profile-section">
        <div className="coach-profile-heading">
          <p className="eyebrow"><span /> Coach profiles</p>
          <h2>Find the right kind of support.</h2>
          <p>These are role-based profile previews, not confirmed staff profiles. BME will confirm the assigned coach, qualifications, availability, and price when you enquire.</p>
        </div>
        <div className="coach-profile-grid">
          {catalogue.coachingRoles.map((profile) => (
            <article className="coach-profile-card" key={profile.id}>
              <div className={`coach-profile-visual coach-profile-visual--${profile.id}`} aria-hidden="true">
                <span>{profile.number}</span>
                <strong>{profile.label}</strong>
              </div>
              <div className="coach-profile-card-body">
                <OfferingStatus>{profile.status}</OfferingStatus>
                <h3>{profile.title}</h3>
                <p>{profile.description}</p>
                <p className="coach-profile-focus"><strong>Focus</strong>{profile.focus}</p>
                <a
                  className="coach-profile-button"
                  href={getBmeWhatsAppUrl(settings.whatsapp, profile.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask about this coach <b aria-hidden="true">↗</b>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <div className="content-card-grid">
        <article className="content-card">
          <OfferingStatus>Enquire</OfferingStatus>
          <span>01 — BODY</span>
          <h2>Personal fitness coaching</h2>
          <p>Ask about one-to-one training, strength and conditioning, fitness assessments, goal setting, and progress reviews. BME can confirm the format, location, coach availability, and pricing.</p>
        </article>
        <article className="content-card">
          <OfferingStatus>Enquire</OfferingStatus>
          <span>02 — MIND</span>
          <h2>Wellbeing and habits</h2>
          <p>Discuss yoga, stress-management education, recovery, healthy routines, and conscious-living consultations. These areas are enquiry-based; confirm what is currently offered before making plans.</p>
        </article>
        <article className="content-card">
          <OfferingStatus>Enquire</OfferingStatus>
          <span>03 — GROUPS</span>
          <h2>Group and specialist sessions</h2>
          <p>Ask about group fitness, beginner support, accountability, and specialised training options such as weight management, muscle building, or conditioning programmes.</p>
        </article>
      </div>
      <section className="category-subsection">
        <p className="eyebrow"><span /> Training and movement interests</p>
        <h2>Tell us what you’d like to explore.</h2>
        <p className="category-subsection-copy">The BME brief includes individual training, strength and conditioning, fitness assessments, yoga and movement, and group activities. Boxing and chess are included here as interests to ask about; neither is a confirmed timetable or booking.</p>
        <ul className="catalogue-list">
          {[
            "Personal training, fitness assessment, goal setting, and progress reviews",
            "Strength and conditioning, weightlifting, endurance, and mobility",
            "Boxing, aerobics, HIIT, dance fitness, circuit training, and boot camps",
            "Yoga, breathwork, meditation, jogging, walking, and outdoor fitness",
            "Chess and community games",
          ].map((activity) => (
            <li key={activity}>{activity}<OfferingStatus>Enquire</OfferingStatus></li>
          ))}
        </ul>
      </section>
      <section className="category-subsection">
        <p className="eyebrow"><span /> How to enquire</p>
        <h2>Start with your goals.</h2>
        <div className="prose-columns">
          <p>When you contact BME, you can share the kind of support you are looking for, your preferred training times, and whether you are interested in one-to-one or group guidance. No health information is needed for an initial enquiry.</p>
          <p>BME will confirm service availability, session details, and pricing directly. No coach schedule or service price has been published on this page.</p>
        </div>
      </section>
      <p className="scope-note">Coaching is educational and fitness-focused, not medical diagnosis or treatment. Clinical services require appropriately qualified professionals.</p>
      <div className="category-cta">
        <p>Share your goals and preferred time. BME will confirm service availability and pricing.</p>
        <div className="member-actions">
          <a className="button button-primary" href={coachingEnquiryUrl} target="_blank" rel="noopener noreferrer">Ask on WhatsApp <b>↗</b></a>
          <a className="button button-ghost" href={`mailto:${settings.email}?subject=Book%20a%20BME%20coach`}>Email BME</a>
        </div>
      </div>
    </CategoryPage>
  );
}
