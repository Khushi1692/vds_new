import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  upsertMetaTag,
  upsertCanonical,
  upsertJsonLd,
  removeJsonLd,
  buildAbsoluteUrl
} from './seoHelpers';
import { getCategoryConfigBySlug } from './categoryConfig';

const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

const ROUTE_SEO_DATA = {
  '/': {
    title: 'Victoria Diagnostic Supplies (VDS) | MRI Equipment, Ultrasound Consumables & Probe Repair',
    description: 'Victoria Diagnostic Supplies (VDS) supplies Australian clinics and hospitals with MRI equipment, ultrasound consumables, medical furniture, Sony thermal paper, warming cabinets, and ultrasound probe repair service. Fast Victoria & Australia-wide delivery.',
    crumb: null
  },
  '/products': {
    title: 'Ultrasound Consumables, MRI Equipment & Medical Furniture | VDS Australia',
    description: 'Shop radiology supplies, ultrasound consumables, MRI equipment (chairs & stretchers), medical furniture (hi-lo beds & trolleys), warming cabinets, Sony thermal paper, and diagnostic supplies across Australia.',
    crumb: 'Products'
  },
  '/catalog': {
    title: 'Ultrasound Consumables, MRI Equipment & Medical Furniture | VDS Australia',
    description: 'Shop radiology supplies, ultrasound consumables, MRI equipment (chairs & stretchers), medical furniture (hi-lo beds & trolleys), warming cabinets, Sony thermal paper, and diagnostic supplies across Australia.',
    canonicalPath: '/products',
    robots: 'noindex, follow',
    crumb: null
  },
  '/request-quote': {
    title: 'Request a Quote | Radiology & Medical Supplies Australia | VDS',
    description: 'Request custom clinic pricing, invoice price checks, or bulk quotes for radiology supplies, diagnostic equipment, and ultrasound probe repair across Victoria and Australia.',
    crumb: 'Request a Quote'
  },
  '/about': {
    title: 'About Victoria Diagnostic Supplies | Nurse-Founded Medical Importer',
    description: 'Meet the Melbourne team behind Victoria Diagnostic Supplies Pty Ltd — an Australian-owned, nurse-founded direct importer of radiology supplies, ultrasound consumables, and ARTG-sponsored products.',
    crumb: 'About VDS'
  },
  '/why-vds': {
    title: 'Why Choose VDS | Direct Medical & Radiology Supply Australia',
    description: 'A shorter medical supply line for Australian clinics: direct manufacturer importing, ARTG sponsorship accountability, transparent pricing, and clinician-led product selection.',
    crumb: 'Why VDS'
  },
  '/probe-repair': {
    title: 'Ultrasound Probe Repair Service Melbourne & Australia | VDS',
    description: 'Specialist ultrasound probe repair service for curved, linear, phased array & endocavity ultrasound probes. Estimated 2–3 week turnaround, warranty on every repair, and after-hours clinic pickup across Melbourne & Australia.',
    crumb: 'Ultrasound Probe Repair',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Ultrasound Probe Repair Service',
      serviceType: 'Ultrasound Probe Repair Service',
      description: 'Diagnostic assessment, repair report, cost estimate approval, warranty-backed ultrasound probe repair service, and after-hours clinic pickup and delivery for curved, linear, phased array, and endocavity ultrasound probes.',
      url: `${SITE_URL}/probe-repair`,
      areaServed: {
        '@type': 'Country',
        name: 'Australia'
      },
      provider: {
        '@type': 'MedicalBusiness',
        '@id': `${SITE_URL}/#organization`,
        name: 'Victoria Diagnostic Supplies Pty Ltd',
        url: `${SITE_URL}/`,
        telephone: '+61422228496'
      }
    }
  },
  '/quality': {
    title: 'Quality & TGA ARTG Compliance | Victoria Diagnostic Supplies',
    description: 'Verify VDS-sponsored ARTG entries on the public TGA register, including ultrasound coupling gel ARTG 530981. Transparent medical device compliance and documentation before you order.',
    crumb: 'Quality & ARTG'
  },
  '/procurement': {
    title: 'Medical Procurement Solutions for Clinics & Hospitals | VDS',
    description: 'Streamline clinical procurement with consolidated radiology and consumable orders, predictable replenishment, invoice price checks, and dedicated Australian trade account support.',
    crumb: 'Smart Procurement'
  },
  '/support': {
    title: 'Medical Supplies Delivery Victoria & Australia-Wide | VDS',
    description: 'Fast medical supplies delivery across Melbourne, Victoria, and Australia-wide. Check dispatch timeframes, after-hours local delivery support, ordering steps, and clinic payment options.',
    crumb: 'Ordering & Delivery'
  },
  '/insights': {
    title: 'Clinical Procurement Guides & ARTG Insights | VDS Australia',
    description: 'Practical guides for radiology managers, sonographers, and clinic buyers on ARTG checks, medical consumable procurement, compliance, and equipment care in Australia.',
    crumb: 'Insights'
  },
  '/insights/artg-guide': {
    title: 'How to Search the ARTG (TGA Register) Before You Buy | VDS Australia',
    description: 'Step-by-step guide to running a TGA ARTG search in 5 minutes — verify medical device registration, sponsor accountability, and legal supply in Australia before placing an order.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Insights', url: `${SITE_URL}/insights` },
      { name: 'How to Check an ARTG Entry', url: `${SITE_URL}/insights/artg-guide` }
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'How to check an ARTG entry before you buy',
      description: 'A five-minute check showing how to run a TGA ARTG search to verify whether a medical device is legally supplied in Australia and who the sponsor is.',
      url: `${SITE_URL}/insights/artg-guide`,
      mainEntityOfPage: `${SITE_URL}/insights/artg-guide`,
      inLanguage: 'en-AU',
      datePublished: '2026-11-26',
      dateModified: '2026-11-26',
      author: {
        '@type': 'Organization',
        name: 'Victoria Diagnostic Supplies Pty Ltd',
        url: `${SITE_URL}/`
      },
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Victoria Diagnostic Supplies Pty Ltd',
        url: `${SITE_URL}/`
      }
    }
  },
  '/account': {
    title: 'Open a B2B Medical Trade Account | Victoria Diagnostic Supplies',
    description: 'Apply for a B2B trade account with Victoria Diagnostic Supplies for agreed clinic pricing, invoice terms, and a dedicated Australian supply contact.',
    crumb: 'Trade Account'
  },
  '/terms': {
    title: 'Terms and Conditions | Victoria Diagnostic Supplies Pty Ltd',
    description: 'Terms and conditions governing the supply, distribution, and delivery of medical consumables and diagnostic equipment by Victoria Diagnostic Supplies Pty Ltd.',
    crumb: 'Terms and Conditions'
  },
  '/delivery-supply-continuity-guide': {
    title: 'Delivery & Supply Continuity Guide | Victoria Diagnostic Supplies',
    description: 'Guide to arranging routine medical supply replenishment, urgent local Victoria after-hours delivery, and managing backorders or supply disruptions.',
    crumb: 'Delivery & Supply Continuity Guide'
  },
  '/healthcare-supply-capability-statement': {
    title: 'Healthcare Supply Capability Statement | Victoria Diagnostic Supplies',
    description: 'Capability statement for Victoria Diagnostic Supplies Pty Ltd covering ultrasound consumables, examination room equipment, clinical paper supplies, and tender enquiries.',
    crumb: 'Healthcare Supply Capability Statement'
  },
  '/product-quality-complaints-and-recalls-policy': {
    title: 'Product Quality, Complaints & Recall Policy | Victoria Diagnostic Supplies',
    description: 'How to report medical product issues, how VDS investigates suspected defects, and how TGA market actions and recalls are coordinated in Australia.',
    crumb: 'Product Quality & Recall Policy'
  },
  '/supplier-code-and-ethical-sourcing-policy': {
    title: 'Supplier Code of Conduct & Ethical Sourcing | Victoria Diagnostic Supplies',
    description: 'Supplier requirements covering labour rights, workplace safety, integrity, product compliance, and Victorian health procurement standards.',
    crumb: 'Supplier Code & Ethical Sourcing Policy'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Victoria Diagnostic Supplies Pty Ltd',
    description: 'Customer privacy policy explaining how Victoria Diagnostic Supplies Pty Ltd collects, uses, shares, and protects personal and business contact information.',
    crumb: 'Privacy Policy'
  },
  '/login': {
    title: 'Login | Victoria Diagnostic Supplies',
    description: 'Sign in to your Victoria Diagnostic Supplies trade account.',
    robots: 'noindex, follow'
  },
  '/signup': {
    title: 'Create Account | Victoria Diagnostic Supplies',
    description: 'Register a clinic or hospital account with Victoria Diagnostic Supplies.',
    robots: 'noindex, follow'
  },
  '/cart': {
    title: 'Your Cart | Victoria Diagnostic Supplies',
    description: 'Review your selected radiology and clinical supplies.',
    robots: 'noindex, follow'
  },
  '/quote': {
    title: 'Quote List | Victoria Diagnostic Supplies',
    description: 'Review items in your quote request list.',
    robots: 'noindex, follow'
  },
  '/checkout': {
    title: 'Checkout | Victoria Diagnostic Supplies',
    description: 'Submit your order and tax invoice request.',
    robots: 'noindex, nofollow'
  },
  '/orders': {
    title: 'Order History | Victoria Diagnostic Supplies',
    description: 'View your past orders and invoices.',
    robots: 'noindex, nofollow'
  },
  '/profile': {
    title: 'Company Profile & Stores | Victoria Diagnostic Supplies',
    description: 'Manage your company details and clinic delivery locations.',
    robots: 'noindex, nofollow'
  },
  '/success': {
    title: 'Request Confirmed | Victoria Diagnostic Supplies',
    description: 'Confirmation page for Victoria Diagnostic Supplies.',
    robots: 'noindex, nofollow'
  }
};

export default function RouteMetaUpdater() {
  const location = useLocation();

  useEffect(() => {
    const rawPath = location.pathname;
    const pathname = rawPath !== '/' ? rawPath.replace(/\/+$/, '') : '/';
    const isAdminRoute = pathname.startsWith('/admin') || pathname.startsWith('/vds-internal-ops');
    const isProductRoute = pathname.startsWith('/product/');

    if (isAdminRoute) {
      document.title = 'Admin Portal | Victoria Diagnostic Supplies';
      upsertMetaTag('name', 'robots', 'noindex, nofollow');
      upsertCanonical(buildAbsoluteUrl(pathname));
      removeJsonLd('route-schema');
      removeJsonLd('breadcrumb-schema');
      removeJsonLd('product-schema');
      return;
    }

    if (isProductRoute) {
      const canonicalUrl = buildAbsoluteUrl(pathname);
      upsertMetaTag('name', 'robots', INDEX_ROBOTS);
      upsertCanonical(canonicalUrl);
      upsertMetaTag('property', 'og:type', 'product');
      upsertMetaTag('property', 'og:url', canonicalUrl);
      upsertMetaTag('name', 'twitter:url', canonicalUrl);
      removeJsonLd('route-schema');
      return;
    }

    const categoryMatch = pathname.match(/^\/products\/([^/]+)$/);
    const categoryConfig = categoryMatch ? getCategoryConfigBySlug(categoryMatch[1]) : null;

    if (categoryConfig) {
      const canonicalUrl = buildAbsoluteUrl(`/products/${categoryConfig.slug}`);
      document.title = categoryConfig.title;
      upsertMetaTag('name', 'description', categoryConfig.description);
      upsertMetaTag('name', 'robots', INDEX_ROBOTS);
      upsertCanonical(canonicalUrl);

      upsertMetaTag('property', 'og:type', 'website');
      upsertMetaTag('property', 'og:url', canonicalUrl);
      upsertMetaTag('property', 'og:title', categoryConfig.title);
      upsertMetaTag('property', 'og:description', categoryConfig.description);
      upsertMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);

      upsertMetaTag('name', 'twitter:url', canonicalUrl);
      upsertMetaTag('name', 'twitter:title', categoryConfig.title);
      upsertMetaTag('name', 'twitter:description', categoryConfig.description);
      upsertMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);

      removeJsonLd('product-schema');
      upsertJsonLd('route-schema', {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: categoryConfig.heading,
        description: categoryConfig.description,
        url: canonicalUrl,
        isPartOf: {
          '@id': `${SITE_URL}/#website`
        }
      });
      upsertJsonLd('breadcrumb-schema', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
          { '@type': 'ListItem', position: 3, name: categoryConfig.heading, item: canonicalUrl }
        ]
      });
      return;
    }

    const matched = ROUTE_SEO_DATA[pathname] || {
      title: 'Victoria Diagnostic Supplies (VDS) | Radiology & Diagnostic Supplies Australia',
      description: 'Supplying Australian hospitals, clinics, and imaging centres with radiology supplies, diagnostic equipment, and ultrasound consumables.'
    };

    const canonicalUrl = buildAbsoluteUrl(matched.canonicalPath || pathname);
    const robots = matched.robots || INDEX_ROBOTS;
    const ogType = matched.ogType || 'website';

    document.title = matched.title;
    upsertMetaTag('name', 'description', matched.description);
    upsertMetaTag('name', 'robots', robots);
    upsertCanonical(canonicalUrl);

    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', matched.title);
    upsertMetaTag('property', 'og:description', matched.description);
    upsertMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);

    upsertMetaTag('name', 'twitter:url', canonicalUrl);
    upsertMetaTag('name', 'twitter:title', matched.title);
    upsertMetaTag('name', 'twitter:description', matched.description);
    upsertMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);

    removeJsonLd('product-schema');

    if (matched.schema) {
      upsertJsonLd('route-schema', matched.schema);
    } else {
      removeJsonLd('route-schema');
    }

    if (matched.breadcrumbs) {
      upsertJsonLd('breadcrumb-schema', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: matched.breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: b.url
        }))
      });
    } else if (matched.crumb) {
      upsertJsonLd('breadcrumb-schema', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: matched.crumb, item: canonicalUrl }
        ]
      });
    } else {
      removeJsonLd('breadcrumb-schema');
    }
  }, [location.pathname]);

  return null;
}
