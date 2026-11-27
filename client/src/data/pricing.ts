import { allServices } from "./serviceCatalog";

export const pricing = allServices.map(agent => ({
  id: agent.id,
  title: agent.label,
  price: agent.monthlyPrice,
  unit: agent.priceStatus,
  targetFit: agent.targetFit,
}));

export function invoiceEnquiry(subject: string) {
  return `mailto:info@finelybd.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Hello FinelyBD,\n\nI would like to enquire about early access to " + subject + ".\nMy requirements and expected usage volume: \n\nPlease confirm the proposed price, enabled features, subscription scope, applicable taxes, total payable and payment instructions before I subscribe or pay.\n\nName: \n")}`;
}
