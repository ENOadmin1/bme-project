import type { Metadata } from "next";
import Link from "next/link";
import GymSchedule from "../components/gym-schedule";
import { CategoryPage } from "../components/site-chrome";
import { getBmeMapDirectionsUrl, getBmeMapEmbedUrl, getBmeWhatsAppUrl } from "../../lib/contact";
import { getPublicSiteContent } from "../../lib/site-content";



export const metadata: Metadata = {
  title: "Contact BME | Body Mind Energy",
};

export default async function ContactPage() {
  const { settings } = await getPublicSiteContent();
  const phone = settings.phone.trim();
  const email = settings.email.trim();
  const directionsUrl = getBmeMapDirectionsUrl(settings.address);
  const mapEmbedUrl = getBmeMapEmbedUrl(settings.address);
  const whatsappUrl = getBmeWhatsAppUrl(
    settings.whatsapp,
    "Hello BME, I’d like to make an enquiry. I’m interested in [membership / fitness / wellness / coaching / shop / partnership]. Please share the current details and next steps.",
  );
  return (
    <CategoryPage
      pageKey="contact"
      eyebrow="Start a conversation"
      title="Contact BME."
      lead="Have a question about joining a class, becoming a member, coaching, products, or the wider BME ecosystem? Contact the team and they can help confirm what is available and what to do next."
    >
      <section className="location-section" aria-labelledby="location-heading">
        <div className="location-details">
          <h2 id="location-heading">Visit the BME gym.</h2>
          <address className="contact-details contact-page-details">
            {phone && <div><span className="contact-label">Phone</span><a href={`tel:${phone}`}>{phone}</a></div>}
            {email && <div><span className="contact-label">Email</span><a href={`mailto:${email}`}>{email}</a></div>}
            <div><span className="contact-label">Address</span><span>{settings.address}</span></div>
          </address>
          <a className="button button-ghost" href={directionsUrl} target="_blank" rel="noopener noreferrer">
            Get directions <b>↗</b>
          </a>
        </div>
        <iframe
          className="location-map"
          src={mapEmbedUrl}
          title={`Map showing the BME gym at ${settings.address}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
      <GymSchedule />
      <section className="category-subsection">
        <p className="eyebrow"><span /> Enquiries</p>
        <h2>Tell us what you’re looking for.</h2>
        <p className="category-subsection-copy">Message BME on WhatsApp about membership, classes, coaching, wellness, products, or a partnership. Say which service interests you and include any preferred dates or times so the team can respond with useful next steps.</p>
        <div className="prose-columns">
          <p>For class or membership questions, confirm the schedule, access details, availability, and booking requirements with BME before travelling.</p>
          <p>For products, include the item you are interested in and ask about current stock and delivery. Delivery fees are confirmed before dispatch. Prices and services not listed on the site are confirmed directly with BME.</p>
        </div>
        <div className="member-actions">
          <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Chat with BME on WhatsApp <b>↗</b></a>
          {email && <a className="button button-primary" href={`mailto:${email}?subject=BME%20enquiry`}>Email BME <b>↗</b></a>}
          <Link className="button button-ghost" href="/corporate-wellness">Corporate wellness</Link>
        </div>
      </section>
      {phone && (
        <section className="category-feature">
          <h2>Prefer to call?</h2>
          <p>Call <a href={`tel:${phone}`}>{phone}</a> for enquiries.</p>
        </section>
      )}
    </CategoryPage>
  );
}
