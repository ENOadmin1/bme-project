import { getBmeWhatsAppUrl } from "../../lib/contact";

const yogaMatDesigns = [
  {
    src: "/images/yoga-mats/bme-orange-mat-white-logo.jpg",
    alt: "Orange BME yoga mat with white logo",
    caption: "Orange · white logo",
  },
  {
    src: "/images/yoga-mats/bme-white-mat-black-logo.jpg",
    alt: "White BME yoga mat with black logo",
    caption: "White · black logo",
  },
  {
    src: "/images/yoga-mats/bme-orange-mat-black-logo.jpg",
    alt: "Orange BME yoga mat with black logo",
    caption: "Orange · black logo",
  },
];

export default function YogaMatGallery({ whatsappNumber }: { whatsappNumber: string }) {
  const enquiryUrl = getBmeWhatsAppUrl(
    whatsappNumber,
    "Hello BME, I’m interested in the yoga mat designs. Please confirm the available design, size, material, price, and stock.",
  );

  return (
    <section className="category-subsection" aria-labelledby="yoga-mat-designs">
      <p className="eyebrow"><span /> BME yoga essentials</p>
      <h2 id="yoga-mat-designs">Find your flow with BME.</h2>
      <p className="category-subsection-copy">
        Explore the proposed BME yoga mat colourways. These are design concepts, not confirmation of current stock; ask BME to confirm the material, size, availability, and price.
      </p>
      <div className="yoga-mat-gallery">
        {yogaMatDesigns.map((design) => (
          <figure className="yoga-mat-card" key={design.src}>
            <img src={design.src} alt={design.alt} loading="lazy" />
            <figcaption>{design.caption} · design concept</figcaption>
          </figure>
        ))}
      </div>
      <a className="button button-primary yoga-mat-enquiry" href={enquiryUrl} target="_blank" rel="noopener noreferrer">
        Ask about BME yoga mats <b aria-hidden="true">↗</b>
      </a>
    </section>
  );
}
