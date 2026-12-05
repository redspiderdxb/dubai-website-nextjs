import PolicyPage from "../../components/policy/PolicyPage";

const sections = [
  {
    id: "refund-policy-overview",
    heading: "1. Policy Overview",
    paragraphs: [
      "RedSpider Web & Art Design LLC is committed to delivering professional web design and development services while maintaining transparency, accountability and long-term working relationships with its clients.",
      "Every website project involves dedicated resources, including project planning, research, UI/UX design, software development, technical infrastructure and project management. This policy outlines the terms applicable to refund requests, project cancellations, payment transfers and project freezing.",
    ],
  },
  {
    id: "refund-non-refundable-payment",
    heading: "2. Non-Refundable Payment Policy",
    paragraphs: [
      "RedSpider maintains a strict no-refund policy for web design and development services, subject to applicable laws and the terms of the signed contract or agreement.",
      "All advance payments, milestone payments and other project-related payments are non-refundable, as these payments are allocated towards resource planning, manpower, operational expenses, design, development and project execution.",
      "If a client decides not to proceed with a confirmed project due to internal business decisions, management changes, financial circumstances or other reasons unrelated to RedSpider's contractual obligations, payments already made shall remain non-refundable.",
    ],
  },
  {
    id: "refund-added-value",
    heading: "3. Added-Value Services & Client Relationships",
    paragraphs: [
      "RedSpider values its clients and believes in maintaining positive, professional and long-term business relationships.",
      "Although refunds are not generally provided, RedSpider remains open to discussing reasonable added-value services that may benefit the client.",
      "Such services may include additional technical assistance, website enhancements, consultation or extended support, depending on the project status and circumstances.",
      "Any added-value services shall be subject to mutual discussion, management approval and written confirmation. These services are offered as a goodwill gesture and do not establish an entitlement to a refund or financial compensation.",
    ],
  },
  {
    id: "refund-non-transferability",
    heading: "4. Non-Transferability of Project Payments",
    paragraphs: [
      "Each website project is treated as an independent contractual engagement with its own scope of work, commercial terms, resource allocation and delivery schedule.",
      "Payments made towards one website project cannot be transferred, adjusted, credited or offset against another website project, invoice, outstanding payment or unrelated service provided by RedSpider.",
      "This applies even when multiple projects are commissioned by the same client, organisation or group of companies.",
    ],
  },
  {
    id: "refund-project-freeze",
    heading: "5. Project Freeze Policy",
    paragraphs: [
      "If a client decides not to continue with an ongoing website project, RedSpider reserves the right to freeze the project instead of processing a refund.",
      "During the freeze period, all design, development and project-related activities will be suspended.",
      "The client may request to resume the frozen project within 12 months from the officially confirmed project freeze date, under the original signed contract and agreement.",
      "All previously received payments will remain allocated exclusively to the respective project.",
    ],
  },
  {
    id: "refund-reactivation",
    heading: "6. Project Reactivation",
    paragraphs: [
      "To reactivate a frozen project, the client must submit a written request to RedSpider.",
      "Project reactivation will be subject to the original agreed scope of work, outstanding contractual payment obligations and resource availability. A revised delivery schedule will be communicated upon reactivation.",
      "Any additional requirements, scope modifications or new third-party expenses may be quoted separately and will require client approval.",
    ],
  },
  {
    id: "refund-freeze-expiry",
    heading: "7. Expiry of Project Freeze Period",
    paragraphs: [
      "If the client does not request project reactivation within the 12-month freeze period, RedSpider reserves the right to close and archive the project, subject to applicable contractual and legal obligations.",
      "Any subsequent request to resume the project may require a new commercial proposal and agreement.",
    ],
  },
  {
    id: "refund-client-satisfaction",
    heading: "8. Commitment to Client Satisfaction",
    paragraphs: [
      "RedSpider remains committed to resolving project-related concerns through professional communication, mutual understanding and commercially reasonable solutions.",
      "Our objective is to protect the interests of both parties while maintaining service quality, business integrity and sustainable client relationships.",
    ],
  },
];

export default function RefundProjectFreezePolicy() {
  return (
    <PolicyPage
      seo={{
        title: "Web Design & Development Refund & Project Freeze Policy | RedSpider",
        description:
          "Read RedSpider’s website design and development policy covering non-refundable payments, project freezing, payment non-transferability and project reactivation within 12 months.",
        canonical: "https://www.redspider.ae/refund-project-freeze-policy/",
      }}
      brand="RedSpider.ae"
      label="Refund & Project Freeze Policy"
      title="Web Design & Development – Refund & Project Freeze Policy"
      sections={sections}
    />
  );
}
