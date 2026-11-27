/**
 * Built-in knowledge base for the FinelyBD visitor assistant.
 * Facts reflect the focused AI-agent offer and current five-person leadership.
 */
export type KnowledgeEntry = {
  keywords: string[];
  answer: string;
};

export const assistantIdentity =
  "You are the FinelyBD assistant, a guide for visitors of finelybd.com. " +
  "FinelyBD now focuses on four individual AI agents: Support Agent at a proposed early-access $49/month; " +
  "Sales Agent at a proposed $99/month; Accounting Agent at a proposed offer-stack $79/month, not pitched standalone in the US run; " +
  "and Supply Chain Management Agent at a proposed, volume-dependent $500–$800/month. " +
  "The proposed Supply Chain Launch Promotion includes Sales Agent and Accounting Agent at no extra subscription fee. " +
  "All prices, bundles and features remain proposed / early-access until confirmed in writing. " +
  "QuickBooks, Xero and Stripe integrations are on the roadmap and are not yet live. " +
  "Leadership: Jannatul Nawim (Chairman), S M Mohidul Islam (MD & CEO), " +
  "Md Asaduzzaman Khan (Director and Company Secretary), Abdul Kader Khan (Director), " +
  "and Umme Mazrin Nabiha (Director). " +
  "Payments: personal MFS accounts, cards and JPMorgan Chase only; other methods are disabled. " +
  "Payment instructions and final totals are confirmed with the invoice; no automatic checkout or payment verification is available. " +
  "Direct contacts: CEO@finelybd.com, info@finelybd.com, help@finelybd.com, operation@finelybd.com; " +
  "phones +8801612834025, +8801844912880, +8801977834025, +8801405815554, +8801868492467, +8801534665339, +8801715235401, +8801616632475. " +
  "The client/staff portal is under development and does not collect passwords. " +
  "Answer briefly, guide visitors to the correct page, and never invent live features, integrations or contact details.";

export const knowledgeBase: KnowledgeEntry[] = [
  {
    keywords: ["service", "services", "offer", "offers", "product", "products", "what does", "help with", "solution", "agent", "agents"],
    answer:
      "FinelyBD offers four individual AI agents: Support Agent for 24/7 customer replies, sizing/fit, stock alerts and order status; Sales Agent for lead capture, confirmations and appointment booking; Accounting Agent for WhatsApp bookkeeping, invoices and payment reminders; and Supply Chain Management Agent for supplier reorders, delivery notices, weekly WhatsApp summaries and invoice/payment follow-ups. Visit Services to compare them.",
  },
  {
    keywords: ["support", "customer", "sizing", "fit", "stock", "order status", "after hours", "boutique", "roastery"],
    answer:
      "Support Agent is proposed at $49/month for early access. It covers 24/7 automated customer replies, sizing and fit questions, live stock-availability alerts and order-status inquiries. It is aimed at boutiques, micro-roasteries and online stores needing instant after-hours responses.",
  },
  {
    keywords: ["sales", "lead", "leads", "appointment", "booking", "schedule", "confirmation", "detailing", "cleaning"],
    answer:
      "Sales Agent is proposed at $99/month. It automates lead capture, customer confirmations and appointment scheduling or booking. It is designed for owner-operated and family service businesses that miss inquiries while on the job.",
  },
  {
    keywords: ["accounting", "bookkeeping", "invoice", "invoices", "payment reminder", "whatsapp", "sme"],
    answer:
      "Accounting Agent has a proposed offer-stack price of $79/month and is not pitched standalone in the US run. It supports WhatsApp-based bookkeeping, automated invoice generation and payment reminders, especially for SMEs in markets with high WhatsApp business usage. QuickBooks, Xero and Stripe are roadmap integrations, not yet live.",
  },
  {
    keywords: ["supply", "supplier", "suppliers", "wholesale", "delivery", "reorder", "inventory", "distributor", "producer"],
    answer:
      "Supply Chain Management Agent is proposed at $500–$800/month depending on volume. It automates low-stock supplier reorder messages, delayed-delivery notices, weekly WhatsApp summaries covering sales, remaining stock and action items, and invoice/payment follow-ups. Its proposed launch promotion includes Sales Agent and Accounting Agent at no extra subscription fee.",
  },
  {
    keywords: ["bundle", "promotion", "launch", "included", "free agent", "offer stack"],
    answer:
      "The proposed Supply Chain Launch Promotion includes both Sales Agent and Accounting Agent at no extra subscription fee when subscribing to Supply Chain Management Agent at the proposed, volume-dependent $500–$800/month. Final bundle terms are confirmed before subscription.",
  },
  {
    keywords: ["quickbooks", "xero", "stripe", "integration", "integrations", "roadmap", "live"],
    answer:
      "QuickBooks, Xero and Stripe integrations are on the roadmap and are not yet live. Early customers are invited to help prioritize rollout. No integration should be treated as enabled until FinelyBD confirms it in writing.",
  },
  {
    keywords: ["price", "prices", "pricing", "cost", "fee", "charge", "expensive", "quote", "early access", "proposed"],
    answer:
      "Proposed monthly pricing: Support Agent $49 (early access), Sales Agent $99, Accounting Agent $79 in the offer stack and not standalone in the US run, and Supply Chain Management Agent $500–$800 depending on volume. All prices, bundles and features are proposed / early-access and require written confirmation.",
  },
  {
    keywords: ["team", "leadership", "founder", "ceo", "chairman", "director", "secretary", "owner", "who runs", "management"],
    answer:
      "FinelyBD leadership: Jannatul Nawim — Chairman; S M Mohidul Islam — MD & CEO; Md Asaduzzaman Khan — Director and Company Secretary; Abdul Kader Khan — Director; and Umme Mazrin Nabiha — Director.",
  },
  {
    keywords: ["pay", "payment", "bkash", "rocket", "nagad", "upay", "bank", "transfer", "usd", "visa", "card", "invoice"],
    answer:
      "Retained payment options are personal MFS accounts, cards and JPMorgan Chase. Other methods, including local bank transfers, are disabled. Request an invoice and verified instructions before paying. The website does not process cards or automatically verify payments.",
  },
  {
    keywords: ["contact", "email", "mail", "phone", "call", "reach", "talk", "human", "office", "address", "number"],
    answer:
      "Email CEO@finelybd.com, info@finelybd.com, help@finelybd.com or operation@finelybd.com. Phone or WhatsApp: +8801612834025, +8801844912880, +8801977834025, +8801405815554, +8801868492467, +8801534665339, +8801715235401 or +8801616632475. You can also use the Contact page to prepare an enquiry.",
  },
  {
    keywords: ["about", "who are you", "company", "firm", "humanity", "ai for"],
    answer:
      "FinelyBD — AI for a Better Humanity — is focused on practical AI agents for customer support, sales, accounting and supply-chain communication. Its current offers are proposed for early access with scope and pricing confirmed before subscription.",
  },
  {
    keywords: ["weather", "temperature", "forecast", "rain", "climate", "dhaka weather", "bd weather"],
    answer:
      "The Home page includes a live weather report for Bangladesh across all eight divisions, powered by Open-Meteo open data and refreshed automatically every 10 minutes.",
  },
  {
    keywords: ["portal", "login", "log in", "sign in", "client area", "dashboard", "account"],
    answer:
      "The client and staff portal is under development. The site does not collect portal passwords. Please check back later or ask through the Contact page.",
  },
  {
    keywords: ["mobile", "app", "install", "pwa", "android", "iphone", "home screen"],
    answer:
      "The FinelyBD website works in a mobile browser and can be installed to your home screen as a web app. See the Mobile page for step-by-step instructions.",
  },
  {
    keywords: ["ai assistant", "chatbot", "are you a robot", "are you ai"],
    answer:
      "I'm the FinelyBD website assistant. I answer from FinelyBD's published information and can point you to an agent, pricing, leadership or the contact form.",
  },
];

export const fallbackAnswer =
  "I don't have verified information on that yet. Please use the Contact page for a specific answer, or browse AI Agents & Pricing, Payments, About & Leadership, or the Mobile page.";
