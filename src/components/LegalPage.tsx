import SectionTag from './SectionTag';
import Button from './Button';

export type LegalPageType = 'privacy-policy' | 'terms-conditions';

interface LegalPageProps {
  type: LegalPageType;
  onNavigate: (
    path: 'home' | 'training-development' | 'privacy-policy' | 'terms-conditions',
    hash?: string
  ) => void;
  onOpenContactModal: () => void;
}

interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: '1. Introduction & Scope',
    paragraphs: [
      'kRa Life Sciences ("we", "our", or "us") is committed to safeguarding the privacy and confidentiality of visitors, sponsors, partners, and professionals who interact with our website and clinical research consulting services.',
      'This Privacy Policy explains how we collect, use, store, and protect information submitted through our website, contact forms, and direct business communications.',
    ],
  },
  {
    title: '2. Information We Collect',
    paragraphs: [
      'We collect only the information necessary to respond to your enquiries and deliver professional clinical development and training consultations:',
    ],
    bullets: [
      'Business Contact Information: Full name, organisation or company name, business email address, and optional telephone number.',
      'Enquiry & Programme Details: Area of interest, study phase, therapeutic focus, training needs, or operational requirements voluntarily shared in your message.',
      'Technical & Usage Information: Standard browser type, device viewport, and basic server access logs required to maintain website security and performance.',
    ],
  },
  {
    title: '3. How We Use Your Information',
    paragraphs: [
      'Information provided to kRa Life Sciences is processed strictly for legitimate business and communication purposes:',
    ],
    bullets: [
      'Responding to consultation requests, technical enquiries, and Training & Development programme proposals.',
      'Coordinating exploratory discussions with our clinical operations and leadership team.',
      'Improving our website experience, service clarity, and communication responsiveness.',
      'Complying with applicable legal, regulatory, or professional record-keeping obligations.',
    ],
  },
  {
    title: '4. Clinical Data & Patient Confidentiality Notice',
    paragraphs: [
      'In alignment with Good Clinical Practice (ICH-GCP) and global data protection principles, our public website forms are intended strictly for business and service enquiries.',
      'Please do not submit patient-identifiable information, Protected Health Information (PHI), subject records, or confidential clinical trial protocols through public web forms. Formal study-specific exchanges occur only under executed Non-Disclosure Agreements (NDAs) and secure project channels.',
    ],
  },
  {
    title: '5. Information Sharing & Disclosure',
    paragraphs: [
      'kRa Life Sciences does not sell, rent, or trade your personal or business contact information to third parties.',
      'We may share limited enquiry details solely with trusted service providers (such as secure email or hosting infrastructure) operating under confidentiality obligations, or when required by applicable law or regulatory authority.',
    ],
  },
  {
    title: '6. Data Security & Retention',
    paragraphs: [
      'We implement appropriate administrative, technical, and organisational safeguards to protect submitted information against unauthorised access, alteration, or disclosure.',
      'Business enquiry records are retained only for as long as necessary to fulfil the purpose for which they were collected or to satisfy applicable legal and operational requirements.',
    ],
  },
  {
    title: '7. Your Rights & Choices',
    paragraphs: [
      'Depending on your jurisdiction, you may request access to, correction of, or deletion of the business contact details you have shared with us, or withdraw consent for follow-up communications at any time by writing to contact@kralifesciences.com.',
    ],
  },
  {
    title: '8. Policy Updates & Contact',
    paragraphs: [
      'We may update this Privacy Policy periodically to reflect operational, legal, or regulatory developments. Any revisions will be posted on this page with an updated effective date.',
      'For privacy-related questions, please contact kRa Life Sciences at contact@kralifesciences.com or +91 (0) 80 4123 4567 (Bengaluru, India).',
    ],
  },
];

const TERMS_SECTIONS: LegalSection[] = [
  {
    title: '1. Acceptance of Terms',
    paragraphs: [
      'By accessing, browsing, or submitting an enquiry through the kRa Life Sciences website, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions and our Privacy Policy.',
      'If you do not agree with any part of these terms, please refrain from using this website or submitting information through its forms.',
    ],
  },
  {
    title: '2. Scope of Website & Services',
    paragraphs: [
      'This website provides an overview of kRa Life Sciences, our clinical trial consulting, clinical operations, specialist advisory, and Training & Development solutions.',
      'All content is provided for general informational and business evaluation purposes and may be updated, refined, or modified without prior notice.',
    ],
  },
  {
    title: '3. No Formal Engagement or Medical Advice',
    paragraphs: [
      'Submitting an enquiry or requesting a consultation through this website does not create a client-consultant relationship, fiduciary duty, or binding service commitment.',
      'Formal advisory, clinical operations, or training engagements take effect only upon execution of a mutually signed Master Services Agreement (MSA), Statement of Work (SOW), or written engagement contract. Nothing on this website constitutes medical, clinical, or legal advice.',
    ],
  },
  {
    title: '4. Acceptable Use & Confidentiality of Submissions',
    paragraphs: [
      'When using our website and contact forms, you agree to:',
    ],
    bullets: [
      'Provide accurate, truthful business contact and enquiry information.',
      'Refrain from transmitting patient-identifiable data, Protected Health Information (PHI), or proprietary third-party clinical trial data without a prior written confidentiality agreement.',
      'Avoid automated scraping, unauthorised access attempts, or any activity that could disrupt website availability or security.',
    ],
  },
  {
    title: '5. Intellectual Property Rights',
    paragraphs: [
      'All text, graphics, logos, service frameworks, training descriptions, layout designs, and trademarks displayed on this website are the intellectual property of kRa Life Sciences or its licensors.',
      'You may view and print materials solely for internal business evaluation. Any reproduction, redistribution, or commercial exploitation without prior written permission is prohibited.',
    ],
  },
  {
    title: '6. Third-Party Links & External Tools',
    paragraphs: [
      'Our website may include links to external communication platforms (such as WhatsApp or LinkedIn) for your convenience. kRa Life Sciences does not control and is not responsible for the content, security, or privacy practices of third-party services.',
    ],
  },
  {
    title: '7. Limitation of Liability & Disclaimers',
    paragraphs: [
      'While we strive to ensure all information on this website is accurate and up to date, the website and its content are provided on an "as is" and "as available" basis without warranties of any kind, express or implied.',
      'To the fullest extent permitted by law, kRa Life Sciences shall not be liable for any direct, indirect, incidental, or consequential damages arising from your access to or reliance upon website materials.',
    ],
  },
  {
    title: '8. Governing Law & Contact Information',
    paragraphs: [
      'These Terms & Conditions are governed by and construed in accordance with the laws of India, with courts in Bengaluru, Karnataka having jurisdiction over any disputes arising in connection with this website.',
      'For questions regarding these Terms & Conditions, please contact us at contact@kralifesciences.com or +91 (0) 80 4123 4567.',
    ],
  },
];

export default function LegalPage({
  type,
  onNavigate,
  onOpenContactModal,
}: LegalPageProps) {
  const isPrivacy = type === 'privacy-policy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <div className="w-full bg-[#FAFCFE] text-slate-900 font-sans selection:bg-[#0078B8] selection:text-white">
      {/* ── Hero Header Banner ── */}
      <section className="relative overflow-hidden py-10 sm:py-14 bg-gradient-to-b from-[#F0F7FA] via-white to-[#FAFCFE] border-b border-slate-200/80">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-200/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-100/25 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0078B8] hover:text-[#061C3D] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </button>

            <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white border border-slate-200/90 shadow-2xs">
              <button
                type="button"
                onClick={() => onNavigate('privacy-policy')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  isPrivacy
                    ? 'bg-[#0078B8] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0078B8]'
                }`}
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onNavigate('terms-conditions')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  !isPrivacy
                    ? 'bg-[#0078B8] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0078B8]'
                }`}
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>

          <SectionTag
            text={isPrivacy ? 'DATA & CONFIDENTIALITY' : 'WEBSITE GOVERNANCE'}
            variant="green"
            className="mb-3"
          />

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-serif text-[#061C3D] tracking-tight leading-tight">
            {isPrivacy ? (
              <>
                Privacy{' '}
                <span className="bg-gradient-to-r from-[#0078B8] via-[#0094C6] to-[#00A8CC] bg-clip-text text-transparent">
                  Policy
                </span>
              </>
            ) : (
              <>
                Terms &amp;{' '}
                <span className="bg-gradient-to-r from-[#0078B8] via-[#0094C6] to-[#00A8CC] bg-clip-text text-transparent">
                  Conditions
                </span>
              </>
            )}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 mt-3 max-w-2xl leading-relaxed">
            {isPrivacy
              ? 'How kRa Life Sciences collects, safeguards, and handles business enquiry information with clinical-grade discretion.'
              : 'Governing terms for accessing the kRa Life Sciences website and submitting clinical development or training enquiries.'}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-xs font-medium text-slate-700">
            <span className="w-2 h-2 rounded-full bg-[#0078B8]" />
            <span>Effective Date: 2026 &bull; kRa Life Sciences (Bengaluru, India)</span>
          </div>
        </div>
      </section>

      {/* ── Main Content Sections ── */}
      <section className="py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_4px_20px_rgba(0,40,80,0.04)] p-6 sm:p-8"
            >
              <h2 className="text-lg sm:text-xl font-bold font-serif text-[#061C3D] mb-3">
                {section.title}
              </h2>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {section.bullets && (
                <ul className="mt-3.5 space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0078B8] shrink-0 mt-2" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          {/* ── Bottom CTA Card ── */}
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#EBF5FA] via-white to-[#EBF5FA] border border-sky-200/90 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
            <div>
              <h3 className="text-base sm:text-lg font-bold font-serif text-[#061C3D]">
                Need further clarification or wish to discuss a programme?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Reach out to our leadership team directly at{' '}
                <a
                  href="mailto:contact@kralifesciences.com"
                  className="font-semibold text-[#0078B8] hover:underline"
                >
                  contact@kralifesciences.com
                </a>
                .
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => onNavigate('home')}
              >
                Back to Home
              </Button>
              <Button
                type="button"
                size="compact"
                variant="primary"
                onClick={onOpenContactModal}
              >
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
