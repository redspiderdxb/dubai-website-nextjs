const FALLBACK_MAP =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3610.086148810177!2d55.2695243!3d25.2003171!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f4349e79cb449%3A0xbe1560c25b3c0234!2sRedSpider%20Web%20%26%20Art%20Design%20LLC%20%7C%20Web%20Design%20Dubai!5e0!3m2!1sen!2sin!4v1796125136844!5m2!1sen!2sin";

export default function ContactMap({ data }) {
  const mapUrl = data?.map_url || FALLBACK_MAP;

  return (
    <section className="rs-contact-map-sec">
      <div className="container">
        <div className="rs-contact-map">
          <iframe
            title="RedSpider Web & Art Design LLC location on Google Maps"
            src={mapUrl}
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            allow="fullscreen"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
