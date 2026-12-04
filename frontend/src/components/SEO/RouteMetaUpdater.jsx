import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_SEO_DATA = {
  '/': {
    title: 'Victoria Diagnostic Supplies (VDS) | Medical & Radiology Equipment Australia',
    description: 'Victoria Diagnostic Supplies (VDS) supplies Australian hospitals, imaging centers, and clinics with TGA-compliant diagnostic equipment, ultrasound consumables, and medical essentials. Fast Australia-wide dispatch.'
  },
  '/products': {
    title: 'Medical Consumables & Diagnostic Catalogue | Victoria Diagnostic Supplies',
    description: 'Browse our complete catalogue of medical imaging consumables, ultrasound gel, examination couch paper, PPE, and clinical equipment.'
  },
  '/catalog': {
    title: 'Medical Consumables & Diagnostic Catalogue | Victoria Diagnostic Supplies',
    description: 'Browse our complete catalogue of medical imaging consumables, ultrasound gel, examination couch paper, PPE, and clinical equipment.'
  },
  '/request-quote': {
    title: 'Request a Clinical Supply Quote | Victoria Diagnostic Supplies',
    description: 'Get custom pricing and quotes for diagnostic equipment, ultrasound consumables, and bulk clinical supplies across Australia.'
  },
  '/about': {
    title: 'About Victoria Diagnostic Supplies | Australian Medical Distributor',
    description: 'Learn about Victoria Diagnostic Supplies Pty Ltd — Australian owned distributor of premium medical consumables, radiology tools, and diagnostic gear.'
  },
  '/why-vds': {
    title: 'Why Choose VDS | Trusted Healthcare Supply Partner Australia',
    description: 'Discover why Australian clinics and radiology centers trust VDS for reliable dispatch, transparent pricing, and direct manufacturer relationships.'
  },
  '/industries': {
    title: 'Clinical Industries Served | Radiology & Healthcare Diagnostic Supplies',
    description: 'Tailored medical supplies and equipment for radiology, ultrasound clinics, cardiology, general practice, and hospital departments.'
  },
  '/quality': {
    title: 'Quality & ARTG Compliance | Victoria Diagnostic Supplies',
    description: 'VDS is dedicated to certified medical standards and full Australian Therapeutic Goods Administration (TGA) ARTG regulatory compliance.'
  },
  '/procurement': {
    title: 'Smart Medical Procurement Solutions | Victoria Diagnostic Supplies',
    description: 'Streamline your clinic procurement workflow with consolidated orders, predictable replenishment, and dedicated trade account support.'
  },
  '/support': {
    title: 'Ordering, Delivery & Support | Victoria Diagnostic Supplies',
    description: 'Delivery timeframes, Melbourne and nationwide Australia dispatch guidelines, payment methods, and clinic customer service.'
  },
  '/insights': {
    title: 'Clinical Insights & Healthcare Guides | Victoria Diagnostic Supplies',
    description: 'Read the latest industry guides, regulatory updates, and clinical procurement advice from Victoria Diagnostic Supplies.'
  },
  '/insights/artg-guide': {
    title: 'Australian ARTG Regulatory Guide | Victoria Diagnostic Supplies',
    description: 'Comprehensive guide to understanding TGA ARTG registration for medical consumables and imaging devices in Australia.'
  },
  '/account': {
    title: 'Trade Account Registration | Victoria Diagnostic Supplies',
    description: 'Open a B2B trade account with Victoria Diagnostic Supplies for 30-day payment terms, dedicated account pricing, and streamlined ordering.'
  },
  '/terms': {
    title: 'Terms and Conditions | Victoria Diagnostic Supplies Pty Ltd',
    description: 'Terms and conditions governing the supply, distribution, and delivery of medical consumables and diagnostic equipment by Victoria Diagnostic Supplies Pty Ltd.'
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | Victoria Diagnostic Supplies Pty Ltd',
    description: 'Terms and conditions governing the supply, distribution, and delivery of medical consumables and diagnostic equipment by Victoria Diagnostic Supplies Pty Ltd.'
  },
  '/delivery-supply-continuity-guide': {
    title: 'Delivery and Supply Continuity Guide | Victoria Diagnostic Supplies',
    description: 'Customer service guide for arranging routine replenishment, urgent local after-hours delivery, and managing backorders or disruptions.'
  },
  '/healthcare-supply-capability-statement': {
    title: 'Healthcare Supply Capability Statement | Victoria Diagnostic Supplies',
    description: 'Capability statement for Victoria Diagnostic Supplies Pty Ltd covering ultrasound, examination room, clinical paper supplies, and tender enquiries.'
  },
  '/product-quality-complaints-and-recalls-policy': {
    title: 'Product Quality and Recall Policy | Victoria Diagnostic Supplies',
    description: 'Product safety policy explaining how to report product issues, how VDS investigates suspected defects, and TGA market action coordination.'
  },
  '/supplier-code-and-ethical-sourcing-policy': {
    title: 'Supplier Code of Conduct & Ethical Sourcing | Victoria Diagnostic Supplies',
    description: 'Supplier requirements covering labour rights, workplace safety, integrity, product compliance, and Victorian health procurement standards.'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Victoria Diagnostic Supplies Pty Ltd',
    description: 'Customer privacy policy explaining how Victoria Diagnostic Supplies Pty Ltd collects, uses, shares and protects personal and business contact information.'
  },
  '/privacy': {
    title: 'Privacy Policy | Victoria Diagnostic Supplies Pty Ltd',
    description: 'Customer privacy policy explaining how Victoria Diagnostic Supplies Pty Ltd collects, uses, shares and protects personal and business contact information.'
  }
};

export default function RouteMetaUpdater() {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname;
    const matched = ROUTE_SEO_DATA[pathname] || {
      title: 'Victoria Diagnostic Supplies (VDS) | Medical Equipment Australia',
      description: 'Supplying Australian hospitals, clinics, and imaging centers with premium medical consumables and diagnostic equipment.'
    };

    // Update document title
    document.title = matched.title;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', matched.description);
    }

    // Update canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', `https://vdsupplies.com.au${pathname === '/' ? '' : pathname}`);
    }
  }, [location.pathname]);

  return null;
}

