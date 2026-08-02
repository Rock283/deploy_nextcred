export const publicPages: Record<string, { eyebrow: string; title: string; subtitle: string; sections: { heading: string; items: { title: string; desc: string }[] }[] }> = {
  about: {
    eyebrow: "About", title: "Building the trust layer for hiring",
    subtitle: "Nextcred Global was founded to bring speed, transparency and integrity to enterprise background verification.",
    sections: [
      { heading: "Our mission", items: [
        { title: "Reduce time-to-hire", desc: "Cut BGV turnaround from weeks to hours with automation and vendor orchestration." },
        { title: "Elevate candidate experience", desc: "A modern, consent-first portal that respects the candidate's time." },
        { title: "Give enterprises full control", desc: "Configurable workflows, packages, and audit trails on every check." },
      ]},
    ],
  },
  services: {
    eyebrow: "Services", title: "20+ modular verification services",
    subtitle: "Compose the right package for each role, geography and risk tier.",
    sections: [
      { heading: "Identity & documents", items: [
        { title: "Identity Verification", desc: "PAN, Aadhaar, Passport, Voter ID, DL with liveness." },
        { title: "Document Verification", desc: "OCR + tamper detection across 100+ formats." },
        { title: "Face Match & Liveness", desc: "Selfie vs ID biometric match with anti-spoof." },
      ]},
      { heading: "History & background", items: [
        { title: "Education Verification", desc: "Direct university, board and institution APIs." },
        { title: "Employment Verification", desc: "EPFO, UAN, offer letters, prior employer HR." },
        { title: "Reference Verification", desc: "Structured, recorded interviews with references." },
        { title: "Address Verification", desc: "Digital + geo-tagged physical vendor visits." },
        { title: "Court & Criminal", desc: "District, high, supreme court, police records." },
        { title: "Global Watchlists", desc: "OFAC, UN, Interpol, PEP, adverse media." },
      ]},
      { heading: "Company intelligence", items: [
        { title: "GST / MCA / ROC", desc: "Filings, directors, CIN/DIN, compliance status." },
        { title: "Financial health", desc: "Annual returns, ratios, red flags." },
        { title: "Web & tech footprint", desc: "WHOIS, SSL, tech stack, social presence." },
      ]},
    ],
  },
  industries: {
    eyebrow: "Industries", title: "Purpose-built for regulated hiring at scale",
    subtitle: "Every industry has its own risk profile, compliance surface and TAT expectations.",
    sections: [
      { heading: "Where Nextcred Global is deployed", items: [
        { title: "IT & ITES", desc: "Bulk onboarding pipelines with ATS-integrated flows." },
        { title: "Banking & NBFC", desc: "KYC + BGV with CKYC, RBI-grade audit trails." },
        { title: "Healthcare", desc: "License, registration, sanctions & drug tests." },
        { title: "Gig & Delivery", desc: "Rapid identity + address for hyperlocal fleets." },
        { title: "Manufacturing", desc: "Field verifications and blue-collar packages." },
        { title: "Staffing & RPO", desc: "White-labeled workflows per end-client." },
      ]},
    ],
  },
  pricing: {
    eyebrow: "Pricing", title: "Transparent per-check pricing",
    subtitle: "Start with Growth or Enterprise. Volume discounts kick in automatically.",
    sections: [
      { heading: "Plans", items: [
        { title: "Starter · ₹99/check", desc: "For teams verifying up to 500 profiles/month. Identity + documents + address." },
        { title: "Growth · ₹79/check", desc: "For teams verifying 500–5,000 profiles/month. All services, priority TAT." },
        { title: "Enterprise · Custom", desc: "SLA, SSO/SCIM, dedicated CSM, on-prem vendor network, custom workflows." },
      ]},
    ],
  },
  api: {
    eyebrow: "Developers", title: "REST APIs, webhooks & SDKs",
    subtitle: "Embed BGV inside your ATS, HRMS or onboarding app in a day.",
    sections: [
      { heading: "Endpoints", items: [
        { title: "/api/v1/auth", desc: "OAuth 2.0 + PATs. Rotate keys with a click." },
        { title: "/api/v1/candidate", desc: "Create candidates, upload consent, poll status." },
        { title: "/api/v1/workflow", desc: "Kick off packages, receive stage-level webhooks." },
        { title: "/api/v1/report", desc: "Fetch signed PDF/JSON reports with QR verification." },
        { title: "/api/v1/company", desc: "Company Intelligence lookups by GST/PAN/CIN." },
      ]},
    ],
  },
  careers: {
    eyebrow: "Careers", title: "Build the trust layer of hiring",
    subtitle: "We're hiring across engineering, operations and design.",
    sections: [
      { heading: "Open roles", items: [
        { title: "Senior Backend Engineer", desc: "Node/PostgreSQL · Bangalore / Remote" },
        { title: "Product Designer", desc: "Enterprise UX · Bangalore / Remote" },
        { title: "Verification Operations Lead", desc: "BGV Ops · Delhi NCR" },
      ]},
    ],
  },
  blog: {
    eyebrow: "Blog", title: "Notes on hiring, trust and compliance",
    subtitle: "Playbooks, product updates and regulatory deep-dives.",
    sections: [
      { heading: "Latest posts", items: [
        { title: "The 2026 BGV playbook", desc: "How the top 100 employers rebuilt onboarding around trust." },
        { title: "Making sense of DPDP for HR", desc: "A practical guide to India's new data protection act." },
        { title: "From weeks to hours: automating court checks", desc: "Behind the scenes on our court-record integrations." },
      ]},
    ],
  },
  faqs: {
    eyebrow: "FAQs", title: "Everything you'd want to ask",
    subtitle: "Can't find your answer? Ping support — we respond within 2 business hours.",
    sections: [
      { heading: "Popular questions", items: [
        { title: "How long does a typical BGV take?", desc: "Median 4 hours for digital checks; 24–72h when vendor field verification is included." },
        { title: "Do you support consent-first candidate flows?", desc: "Yes — DPDP & GDPR compliant e-consent with audit trail." },
        { title: "Which ATS integrations are supported?", desc: "Greenhouse, Lever, SAP SuccessFactors, Workday, Darwinbox and REST/webhooks." },
      ]},
    ],
  },
  contact: {
    eyebrow: "Contact", title: "Talk to a specialist",
    subtitle: "Share a few details — we'll respond within one business day.",
    sections: [
      { heading: "Reach us", items: [
        { title: "Sales", desc: "sales@nextcredglobal.com · +91 80 4718 2200" },
        { title: "Support", desc: "support@nextcredglobal.com · 24×7 for Enterprise" },
        { title: "Partnerships", desc: "partners@nextcredglobal.com · Vendor & channel program" },
      ]},
    ],
  },
  privacy: {
    eyebrow: "Legal", title: "Privacy Policy",
    subtitle: "How Nextcred Global collects, uses and safeguards personal information.",
    sections: [
      { heading: "Highlights", items: [
        { title: "Purpose limitation", desc: "We process personal data solely for the verification purposes disclosed at consent." },
        { title: "Retention", desc: "Verification data is retained per client policy and applicable law, then securely erased." },
        { title: "Your rights", desc: "You can access, correct, or request deletion of your data at privacy@nextcredglobal.com." },
      ]},
    ],
  },
  terms: {
    eyebrow: "Legal", title: "Terms & Conditions",
    subtitle: "The agreement governing your use of Nextcred Global's platform and services.",
    sections: [
      { heading: "Sections", items: [
        { title: "Service description", desc: "Nextcred Global provides SaaS BGV and Company Intelligence tools to enterprise clients." },
        { title: "Acceptable use", desc: "Clients must obtain lawful consent from every candidate before initiating checks." },
        { title: "Liability & SLAs", desc: "Enterprise SLAs are defined in the Order Form; standard terms apply otherwise." },
      ]},
    ],
  },
};
