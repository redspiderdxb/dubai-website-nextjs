import ServiceCTA from "../services/ServiceCTA";
import ServiceFaqs from "../services/ServiceFaqs";
import GoogleReviews from "../ui/GoogleReviews";
import WebDevelopmentPortfolio from "../services/WebDevelopmentPortfolio";
import WebDevelopmentServices from "../services/WebDevelopmentServices";

const SERVICE_ICONS = [
  "bi-code-slash",
  "bi-wordpress",
  "bi-phone",
  "bi-gear",
  "bi-diagram-3",
  "bi-shield-check",
];

const ADVANTAGE_CARDS = [
  {
    number: "01",
    title: "Industry Experience Across the UAE",
    description:
      "We've developed websites for real estate, corporate, healthcare, education, retail, and service businesses in Dubai and across the UAE.",
    icon: "/assets/img/web-development/advantage/1.webp",
  },
  {
    number: "02",
    title: "Clear Site Structure and Navigation",
    description:
      "We organise pages and navigation so visitors can find the information they need on desktop and mobile.",
    icon: "/assets/img/web-development/advantage/2.webp",
  },
  {
    number: "03",
    title: "Enquiry Forms and Lead Capture",
    description:
      "We build and test enquiry forms so visitors can submit their details and your team can receive them.",
    icon: "/assets/img/web-development/advantage/3.webp",
  },
  {
    number: "04",
    title: "SEO-Friendly Foundation",
    description:
      "We build around clear page URLs, a logical site structure, and performance checks to support search visibility.",
    icon: "/assets/img/web-development/advantage/4.webp",
  },
  {
    number: "05",
    title: "Custom Features and Integrations",
    description:
      "We develop the features your website needs and use APIs to connect compatible third-party systems where the project calls for it.",
    icon: "/assets/img/web-development/advantage/5.webp",
  },
  {
    number: "06",
    title: "Built for Updates and Growth",
    description:
      "We plan the build so new pages, features, and integrations can be added as your requirements change.",
    icon: "/assets/img/web-development/advantage/6.webp",
  },
  {
    number: "07",
    title: "Transparent Workflow & Timelines",
    description:
      "We outline the scope, key stages, and expected timeline from technical planning to deployment.",
    icon: "/assets/img/web-development/advantage/7.webp",
  },
];

const WORKFLOW_STEPS = [
  {
    number: "01",
    title: "Requirements Analysis",
    description:
      "We review your business goals, who will use the website, and the features and systems it needs to support.",
    icon: "/assets/img/web-development/workflow/1.webp",
  },
  {
    number: "02",
    title: "Website Structure Planning",
    description:
      "We define user flow, content hierarchy, and navigation structure.",
    icon: "/assets/img/web-development/workflow/2.webp",
  },
  {
    number: "03",
    title: "Technical Planning",
    description:
      "We select the CMS or development approach and plan how the main features and integrations will work together.",
    icon: "/assets/img/web-development/workflow/3.webp",
  },
  {
    number: "04",
    title: "Development & Integration",
    description:
      "We build responsive pages, develop the agreed features, and connect the required third-party systems.",
    icon: "/assets/img/web-development/workflow/4.webp",
  },
  {
    number: "05",
    title: "Testing & Optimisation",
    description:
      "Before launch, we check pages, forms, and key functions across devices. We review page speed and resolve issues found during testing.",
    icon: "/assets/img/web-development/workflow/5.webp",
  },
];

const PROJECT_CONSIDERATIONS = [
  {
    title: "Content Management",
    description:
      "We plan how your team will add and edit pages, blog posts and images. Depending on the project, we build on WordPress or a custom content management system.",
  },
  {
    title: "User Experience and Enquiries",
    description:
      "Navigation, calls to action and enquiry forms are part of the page structure from the start, so visitors can find information and contact you on any device.",
  },
  {
    title: "Growth and Integrations",
    description:
      "We plan the build so new pages, features and integrations can be added later. We connect payment gateways and other business tools where the project needs them.",
  },
  {
    title: "Performance, Security and Support",
    description:
      "We check page speed, forms and key functions before launch. Routine maintenance, security updates and technical support are available after launch.",
  },
];

const WEB_DEVELOPMENT_EXTRA_FAQS = [
  {
    question: "Which content management system will my website use?",
    answer:
      "We build on WordPress or a custom content management system. We choose the option that fits how your team needs to manage pages, posts and images, and we explain the trade-offs before the build starts.",
  },
  {
    question: "Can my website connect to payment gateways and business systems?",
    answer:
      "Yes. We connect payment gateways, booking tools and CRM or other business systems when the project requires them, and we test those connections before launch.",
  },
];

export default function WebDevelopmentTemplate({ data }) {
  if (!data) {
    return <div className="text-center py-5">Loading...</div>;
  }

  const isWebDevelopmentService = data.slug === "web-development";

  const {
    hero_description,
    hero_image,
    hero_background,
    intro_small_heading = "Web Development · Dubai, UAE",
    features = [],
    faqs = [],
    gallery = [],
    show_hero = true,
    show_intro = true,
    show_features = true,
    show_benefits = true,
    show_processes = true,
    show_faqs = true,
    show_gallery = true,
    show_cta = true,
    features_title = "Our Web Development Services",
    features_subtitle = "At RedSpider, we offer a wide range of web development services to cater to your needs.",
    faqs_title = "Frequently Asked Questions",
    faqs_subtitle = "Find quick answers to common questions about our services.",
    gallery_title = "Our Work",
    gallery_subtitle = "",
    section_order = [
      "hero",
      "intro",
      "features",
      "benefits",
      "processes",
      "gallery",
      "review",
      "faqs",
      "cta",
    ],
    custom_css = "",
    custom_js = "",
  } = data;

  const imageBase =
    process.env.NEXT_PUBLIC_IMAGE_URL || "http://localhost/redspider/public";

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "";
    const image = String(imagePath).trim();
    if (image.startsWith("https://") || image.startsWith("/")) return image;
    if (image.startsWith("http://") && !image.includes("localhost")) return image;
    if (image.includes("/storage/")) {
      return `${imageBase}${image.substring(image.indexOf("/storage/"))}`;
    }
    return `${imageBase}/storage/${image}`;
  };

  const servicesData =
    features.length > 0
      ? features
      : [
          {
            title: "Custom Website Development",
            description:
              "Bespoke websites built around your brand, content and business workflows.",
          },
          {
            title: "CMS & WordPress Development",
            description:
              "Easy-to-manage websites with clean structure, plugins and content workflows.",
          },
          {
            title: "Responsive Web Design",
            description:
              "Layouts that work clearly on desktop, tablet and mobile without compromise.",
          },
          {
            title: "Web Applications",
            description:
              "Custom functionality, dashboards and tools that support how your team works.",
          },
          {
            title: "Integrations & APIs",
            description:
              "Connect CRM, payment, booking and business systems to your website.",
          },
          {
            title: "Maintenance & Support",
            description:
              "Updates, security, backups and technical support after launch.",
          },
        ];

  const uniqueGallery = Array.from(
    new Map(
      (gallery || [])
        .filter((item) => item?.image)
        .map((item) => [item.image, item]),
    ).values(),
  ).slice(0, 9);

  const sectionMap = {
    hero: {
      component: (
        <section
          key="hero"
          className="design-developemnt-hero hero-marquee"
          style={{
            backgroundImage: hero_background
              ? `url(${getImageUrl(hero_background)})`
              : hero_image
                ? `url(${getImageUrl(hero_image)})`
                : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="container">
            <div className="rs-process-title-sec">
              <h1 className="rs-process-title mb-3">
                Web Development
                <span className="rs-process-highlight">
                  Company Dubai
                  <svg
                    className="rs-process-underline"
                    viewBox="0 0 320 22"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M5 16 C70 8,130 20,195 13 S270 10,315 14" />
                  </svg>
                </span>
              </h1>
              {hero_description ? (
                <p className="rs-process-text mb-3">
                  RedSpider is a website development company that builds custom
                  websites for businesses in Dubai and across the UAE. We develop
                  WordPress sites, set up content management systems, and connect
                  websites to payment gateways and other business tools.
                </p>
              ) : null}
            </div>
          </div>
        </section>
      ),
      show: show_hero,
    },
    intro: {
      component: (
        <section key="intro" className="rs-creative-intro">
          <div className="container">
            <div className="rs-creative-intro__grid">
              <div className="rs-creative-intro__meta">
                </div>
              <div className="rs-creative-intro__copy">
                <p className="rs-creative-intro__lead">
                  Our website developers in Dubai build and test responsive pages,
                  forms, and site features across devices.
                </p>
                <p className="rs-creative-intro__support">
                  From a straightforward business website to a custom platform, we
                  plan the content structure and technical requirements early so
                  your team can manage the site and add features as the business
                  grows.{" "}
                  <a href="/blog/responsive-web-design-why-your-dubai-business-needs-it/">
                    Read our guide to responsive web design for Dubai businesses.
                  </a>
                </p>
                <a className="rs-creative-link" href="#web-development-services">
                  Explore our services
                  <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                </a>
              </div>
            </div>
          </div>
        </section>
      ),
      show: show_intro,
    },
    features: {
      component: data.slug === "web-development" ? (
        <WebDevelopmentServices key="features" />
      ) : (
        <section
          key="features"
          id="web-development-services"
          className="rs-creative-services"
        >
          <div className="container">
            <div className="rs-creative-head">
              
              <h2>{features_title}</h2>
              <p>{features_subtitle}</p>
            </div>
            <div className="rs-creative-card-grid">
              {servicesData.map((item, index) => (
                <article
                  key={`${item.id || item.title}-${index}`}
                  className="rs-creative-card"
                >
                  <div className="rs-creative-card__top">
                    <span className="rs-creative-card__icon" aria-hidden="true">
                      <i
                        className={`bi ${
                          item.icon && String(item.icon).includes("bi")
                            ? item.icon
                            : SERVICE_ICONS[index % SERVICE_ICONS.length]
                        }`}
                      ></i>
                    </span>
                    <span className="rs-creative-card__num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{item.title || item.name}</h3>
                  {item.description ? <p>{item.description}</p> : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ),
      show: show_features,
    },
    benefits: {
      component: (
        <section key="benefits" className="rs-wd-advantage">
          <svg
            className="rs-wd-advantage__web"
            viewBox="0 0 480 360"
            aria-hidden="true"
          >
            <g
              fill="none"
              stroke="#f3b7bd"
              strokeWidth="1"
            >
              <path d="M250 20 C300 80 340 70 470 40" />
              <path d="M260 30 C320 120 360 150 470 120" />
              <path d="M270 40 C330 160 380 210 470 200" />
              <path d="M280 50 C340 190 390 250 460 280" />
              <path d="M300 18 C340 90 300 160 250 240" />
              <path d="M340 16 C390 100 410 180 390 280" />
              <path d="M390 14 C430 110 450 190 470 270" />
              <path d="M240 80 C320 90 380 70 460 90" />
              <path d="M250 140 C330 150 390 130 470 160" />
              <path d="M260 200 C340 190 400 210 470 230" />
            </g>
          </svg>
          <span className="rs-wd-advantage__wash rs-wd-advantage__wash--left" aria-hidden="true" />
          <span className="rs-wd-advantage__wash rs-wd-advantage__wash--right" aria-hidden="true" />
          <span className="rs-wd-advantage__orb rs-wd-advantage__orb--small" aria-hidden="true" />
          <span className="rs-wd-advantage__orb rs-wd-advantage__orb--large" aria-hidden="true" />

          <div className="container rs-wd-advantage__inner">
            <div className="rs-wd-advantage__intro" data-aos="fade-up">
              <p className="rs-wd-advantage__eyebrow">Our Advantage</p>
              <h2>
                Why Businesses Choose <span>RedSpider</span> for Web Development
              </h2>
              <p>
                RedSpider is a web development company Dubai businesses work with
                across a range of industries. We agree on what your website needs
                to do and build it so your team can manage content and add
                features as your business grows.
              </p>
            </div>

            <div className="rs-wd-advantage__grid">
              {ADVANTAGE_CARDS.map((card, index) => (
                <article
                  key={card.number}
                  className={`rs-wd-advantage__card${
                    index === ADVANTAGE_CARDS.length - 1
                      ? " rs-wd-advantage__card--wide"
                      : ""
                  }`}
                  data-aos="fade-up"
                  data-aos-delay={80 + index * 70}
                  data-aos-duration="750"
                >
                  <img
                    className="rs-wd-advantage__icon"
                    src={card.icon}
                    alt=""
                  />
                  <div className="rs-wd-advantage__copy">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                    <span className="rs-wd-advantage__rule" aria-hidden="true" />
                  </div>
                  <span className="rs-wd-advantage__num">{card.number}</span>
                  <span className="rs-wd-advantage__arrow" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>
      ),
      show: show_benefits,
    },
    processes: {
      component: (
        <section key="processes" className="rs-wd-workflow">
          <span className="rs-wd-workflow__arc" aria-hidden="true" />
          <span className="rs-wd-workflow__glow" aria-hidden="true" />
          <span className="rs-wd-workflow__glow rs-wd-workflow__glow--bottom" aria-hidden="true" />
          <span className="rs-wd-workflow__dots" aria-hidden="true" />

          <div className="rs-wd-workflow__inner">
            <div className="rs-wd-workflow__intro" data-aos="fade-up">
              <p className="rs-wd-workflow__eyebrow">How we work</p>
              <h2>Our Process for Web Development in Dubai</h2>
              <p>
                {"If you're planning web development in Dubai, tell us what your website needs to do and which tools it needs to connect to. We'll define the technical requirements before we build, integrate, and test your site."}
              </p>
            </div>

            <div className="rs-wd-workflow__track">
              {WORKFLOW_STEPS.map((step, index) => (
                <article
                  key={step.number}
                  className="rs-wd-workflow__card"
                  data-aos="fade-up"
                  data-aos-delay={60 + index * 80}
                  data-aos-duration="750"
                >
                  <div className="rs-wd-workflow__badge">
                    <span className="rs-wd-workflow__num">{step.number}</span>
                    <span className="rs-wd-workflow__ring">
                      <img src={step.icon} alt="" />
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index < WORKFLOW_STEPS.length - 1 ? (
                    <span className="rs-wd-workflow__link" aria-hidden="true">
                      <svg viewBox="0 0 12 12" fill="none">
                        <path
                          d="M3 2.5 7.5 6 3 9.5"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ),
      show: show_processes,
    },
    considerations: {
      component: (
        <section
          key="considerations"
          id="project-considerations"
          className="rs-creative-services"
        >
          <div className="container">
            <div className="rs-creative-head">
              <h2>Project Considerations for Web Development in Dubai</h2>
              <p>
                Decisions we agree on before the build starts, so your website
                can be managed and extended as the business grows.
              </p>
            </div>
            <div className="rs-creative-card-grid">
              {PROJECT_CONSIDERATIONS.map((item, index) => (
                <article key={item.title} className="rs-creative-card">
                  <div className="rs-creative-card__top">
                    <span className="rs-creative-card__num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            <p className="mt-4">
              Running an online store as well?{" "}
              <a href="/service/ecommerce-web-design-dubai/">
                See our ecommerce website development services in Dubai.
              </a>
            </p>
          </div>
        </section>
      ),
      show: isWebDevelopmentService,
    },
    gallery: {
      component: (
        <WebDevelopmentPortfolio
          key="gallery"
          title={gallery_title || "Our Work"}
          subtitle={gallery_subtitle}
          items={uniqueGallery}
          getImageSrc={getImageUrl}
        />
      ),
      show: show_gallery,
    },
    review: {
      component: <GoogleReviews key="review" />,
      show: true,
    },
    faqs: {
      component: (
        <ServiceFaqs
          key="faqs"
          faqs={
            isWebDevelopmentService
              ? [...faqs, ...WEB_DEVELOPMENT_EXTRA_FAQS]
              : faqs
          }
          title={faqs_title}
          subtitle={faqs_subtitle}
          idPrefix="webdev"
        />
      ),
      show: show_faqs,
    },
    cta: {
      component: <ServiceCTA service={data} key="cta" />,
      show: show_cta,
    },
  };

  const renderSections = () => {
    let order = section_order;
    if (typeof order === "string") {
      order = order.split(",").map((s) => s.trim());
    }
    if (!Array.isArray(order) || order.length === 0) {
      order = [
        "hero",
        "intro",
        "features",
        "benefits",
        "processes",
        "gallery",
        "review",
        "faqs",
        "cta",
      ];
    }
    if (!order.includes("intro") && order.includes("hero")) {
      order.splice(order.indexOf("hero") + 1, 0, "intro");
    }
    if (sectionMap.considerations.show && !order.includes("considerations")) {
      const processIndex = order.indexOf("processes");
      order =
        processIndex >= 0
          ? [
              ...order.slice(0, processIndex + 1),
              "considerations",
              ...order.slice(processIndex + 1),
            ]
          : [...order, "considerations"];
    }
    return order
      .map((key) => {
        const section = sectionMap[key];
        if (!section || !section.show) return null;
        return section.component;
      })
      .filter(Boolean);
  };

  return (
    <div>
      {custom_css ? <style dangerouslySetInnerHTML={{ __html: custom_css }} /> : null}
      <main className="service-template web-development-template rs-creative-page">
        {renderSections()}
      </main>
      {custom_js ? <script dangerouslySetInnerHTML={{ __html: custom_js }} /> : null}
    </div>
  );
}
