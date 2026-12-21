// Areas We Serve: location pills shown directly above the homepage FAQ.
// Styles live in public/assets/css/pages/home.css (.rs-areas-*).
// Entrance reveals use AOS (already initialised in pages/_app.js).
// Continuous motion is CSS-only and disabled under prefers-reduced-motion.

const AREAS = [
  "Business Bay",
  "Downtown Dubai",
  "Dubai Marina",
  "DIFC",
  "JLT",
  "Palm Jumeirah",
  "Dubai Hills Estate",
  "Jumeirah",
  "Arabian Ranches",
  "Sharjah",
  "Ajman",
  "Abu Dhabi",
  "Ras Al Khaimah",
];

export default function AreasWeServe() {
  return (
    <section className="rs-areas-sec" aria-labelledby="rs-areas-title">
      <div className="rs-areas-glow rs-areas-glow--left" aria-hidden="true"></div>
      <div className="rs-areas-glow rs-areas-glow--right" aria-hidden="true"></div>

      <div className="rs-areas-inner">
        <div className="rs-areas-card" data-aos="fade-up" data-aos-duration="900">
          <div className="rs-areas-head">
            <span className="rs-areas-icon" aria-hidden="true">
              <span className="rs-areas-icon-ring"></span>
              <i className="bi bi-globe2"></i>
            </span>

            <div className="rs-areas-heading">
              <p className="rs-areas-eyebrow" data-aos="fade-right" data-aos-delay="150">
                Areas We Serve
              </p>
              <h2
                id="rs-areas-title"
                className="rs-areas-title"
                data-aos="fade-right"
                data-aos-delay="250"
              >
                Across Dubai &amp; the UAE
              </h2>
            </div>
          </div>

          <ul className="rs-areas-list">
            {AREAS.map((area, index) => (
              <li
                key={area}
                className="rs-areas-item"
                data-aos="zoom-in"
                data-aos-delay={300 + index * 55}
                data-aos-duration="600"
              >
                <span className="rs-areas-pill">
                  <i className="bi bi-geo-alt-fill" aria-hidden="true"></i>
                  <span>{area}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
