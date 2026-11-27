/**
 * FinelyBD's focused offer: four individual AI agents.
 * Prices and launch terms are proposed / early-access until confirmed in writing.
 */
import {
  Bot,
  CalendarCheck,
  Headphones,
  ReceiptText,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type ServiceCategory = {
  id: string;
  title: string;
  short: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
};

export type CatalogService = {
  id: string;
  category: string;
  number: string;
  icon: LucideIcon;
  color: string;
  title: string;
  label: string;
  tagline: string;
  description: string;
  examples: string[];
  commitments: string[];
  capabilities: string[];
  monthlyPrice: string;
  priceStatus: string;
  targetFit: string;
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "ai-agents",
    title: "Individual AI Agents",
    short: "AI Agents",
    tagline: "Choose the work. Put an agent on it.",
    description:
      "Four focused agents for customer support, sales, bookkeeping and supply-chain communication. Every price, bundle and feature is proposed for early access and confirmed before subscription.",
    image: "/assets/cat-ai-digital.png",
    accent: "cyan",
  },
];

export const allServices: CatalogService[] = [
  {
    id: "support-agent",
    category: "ai-agents",
    number: "01",
    icon: Headphones,
    color: "cyan",
    title: "Support Agent",
    label: "Support Agent",
    tagline: "Instant customer answers, around the clock.",
    description:
      "A proposed early-access support agent for online stores that need dependable after-hours responses. It handles routine sizing, fit, stock and order-status questions so customers are not left waiting.",
    examples: [
      "Answer sizing and fit questions at any hour",
      "Share live stock-availability alerts",
      "Respond to order-status inquiries",
      "Give after-hours customers an immediate first response",
    ],
    commitments: [
      "Early-access scope agreed before activation",
      "Replies limited to the agreed support workflows",
      "Escalation path confirmed for questions outside that scope",
      "No live integration is implied before it is expressly enabled",
    ],
    capabilities: [
      "24/7 automated customer replies",
      "Sizing and fit guidance",
      "Live stock-availability alerts",
      "Order-status inquiries",
      "After-hours first response",
    ],
    monthlyPrice: "$49 / month",
    priceStatus: "Proposed early-access price",
    targetFit:
      "Boutiques, micro-roasteries and online stores needing instant after-hours responses.",
  },
  {
    id: "sales-agent",
    category: "ai-agents",
    number: "02",
    icon: CalendarCheck,
    color: "indigo",
    title: "Sales Agent",
    label: "Sales Agent",
    tagline: "Capture the enquiry while you are on the job.",
    description:
      "A proposed sales agent for owner-operated and family service businesses. It captures leads, confirms customers and schedules appointments when the owner cannot stop work to answer every inquiry.",
    examples: [
      "Capture a new lead from an incoming inquiry",
      "Send an automated customer confirmation",
      "Schedule or book an appointment",
      "Keep responding while the owner is on-site",
    ],
    commitments: [
      "Lead fields and confirmation messages agreed in advance",
      "Booking rules and availability confirmed before launch",
      "Proposed price and enabled channels confirmed in writing",
      "Roadmap integrations are never presented as live",
    ],
    capabilities: [
      "Automated lead capture",
      "Customer confirmations",
      "Appointment scheduling",
      "Appointment booking",
      "After-hours inquiry response",
    ],
    monthlyPrice: "$99 / month",
    priceStatus: "Proposed early-access price",
    targetFit:
      "Owner-operated or family service businesses—such as mobile detailing or house cleaning—that miss inquiries while on the job.",
  },
  {
    id: "accounting-agent",
    category: "ai-agents",
    number: "03",
    icon: ReceiptText,
    color: "green",
    title: "Accounting Agent",
    label: "Accounting Agent",
    tagline: "Bookkeeping and payment follow-ups through WhatsApp.",
    description:
      "A proposed accounting agent included in the offer stack at $79 per month and not pitched standalone in the US run. It supports WhatsApp-based bookkeeping, invoice generation and payment reminders for SMEs in markets where WhatsApp business usage is high.",
    examples: [
      "Receive bookkeeping entries through WhatsApp",
      "Generate an invoice automatically",
      "Send a payment reminder",
      "Support routine invoice and payment follow-ups",
    ],
    commitments: [
      "Offer-stack price is proposed, not a confirmed standalone US offer",
      "Bookkeeping workflow and review responsibilities agreed before launch",
      "Invoice and reminder formats approved before use",
      "QuickBooks, Xero and Stripe remain roadmap integrations",
    ],
    capabilities: [
      "WhatsApp-based bookkeeping",
      "Automated invoice generation",
      "Payment reminders",
      "Invoice follow-ups",
      "Payment follow-ups",
    ],
    monthlyPrice: "$79 / month",
    priceStatus: "Proposed offer-stack price · not standalone in the US run",
    targetFit:
      "SMEs outside the US where WhatsApp business usage is high, including Asian and Bangladesh markets.",
  },
  {
    id: "supply-chain-agent",
    category: "ai-agents",
    number: "04",
    icon: Workflow,
    color: "amber",
    title: "Supply Chain Management Agent",
    label: "Supply Chain Management Agent",
    tagline: "Keep stock, suppliers and wholesale buyers informed.",
    description:
      "A proposed, volume-dependent supply-chain agent for producers and distributors. It coordinates low-stock reorder messages, delayed-delivery notices, weekly WhatsApp summaries and invoice or payment follow-ups across direct-to-consumer and wholesale work.",
    examples: [
      "Message a supplier when stock runs low",
      "Notify a wholesale buyer about a delayed delivery",
      "Send a weekly WhatsApp summary of sales, stock and action items",
      "Automate invoice and payment follow-ups",
    ],
    commitments: [
      "Final monthly price depends on agreed volume",
      "Supplier and buyer communication rules approved before activation",
      "Weekly summary fields and recipients agreed in advance",
      "Proposed launch bundle confirmed before subscription",
    ],
    capabilities: [
      "Automated low-stock reorder messages",
      "Delayed-delivery notices to wholesale buyers",
      "Weekly WhatsApp sales and stock summaries",
      "Weekly action-item summaries",
      "Automated invoice and payment follow-ups",
    ],
    monthlyPrice: "$500–$800 / month",
    priceStatus: "Proposed · volume-dependent",
    targetFit:
      "Small producers, coffee roasters and distributors managing both direct-to-consumer and wholesale accounts.",
  },
];

// Backward-compatible export name used by shared components.
export const serviceCatalog = allServices;

export function getService(id: string) {
  return allServices.find(service => service.id === id);
}

export function getCategory(id: string) {
  return serviceCategories.find(category => category.id === id);
}

export function servicesByCategory(categoryId: string) {
  return allServices.filter(service => service.category === categoryId);
}

export const offerIcon = Bot;
