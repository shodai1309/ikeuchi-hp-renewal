import site from '../data/site.json';
import navigation from '../data/navigation.json';
import company from '../data/company.json';
import history from '../data/history.json';
import businesses from '../data/businesses.json';
import production from '../data/production.json';
import wguardFeatures from '../data/wguard-features.json';
import wguardFaq from '../data/wguard-faq.json';
import flow from '../data/flow.json';
import works from '../data/works.json';
import downloads from '../data/downloads.json';
import roof from '../data/roof.json';
import miele from '../data/miele.json';
import recruit from '../data/recruit.json';
import contact from '../data/contact.json';
import news from '../data/news.json';
import home from '../data/home.json';
import productIndex from '../data/products/index.json';

export interface Product {
  id: string; name: string; kind: 'fire' | 'interior' | 'exterior'; summary: string; image: string;
  description?: string; features: string[]; specs: { label: string; value: string | null }[]; certifications: string[];
  order: { leadTime: string; note: string }; pdf: string | null; pending: boolean;
}

const productModules = import.meta.glob<Product>('../data/products/*.json', { eager: true, import: 'default' });
const allProducts: Product[] = Object.entries(productModules)
  .filter(([k]) => !k.endsWith('/index.json')).map(([, v]) => v);

export const getProduct = (id: string): Product => {
  const p = allProducts.find((x) => x.id === id);
  if (!p) throw new Error(`product not found: ${id}`);
  return p;
};
export const getProductGroups = () => ({
  fire: getProduct(productIndex.fire),
  insulation: {
    interior: productIndex.insulation.interior.map(getProduct),
    exterior: productIndex.insulation.exterior.map(getProduct),
  },
});

export { site, navigation, company, history, businesses, production, wguardFeatures, wguardFaq, flow, works, downloads, roof, miele, recruit, contact, news, home };
export type Office = (typeof company.offices)[number];
