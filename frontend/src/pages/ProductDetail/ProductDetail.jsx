import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Truck,
  ChevronRight,
  ShoppingCart,
  CheckCircle2
} from 'lucide-react';
import Button from '../../components/Button/Button';
import ProductCard from '../../components/ProductCard/ProductCard';
import { fetchProductById, fetchRelatedProducts } from '../../data/products';
import { CartContext } from '../../context/CartContext';
import {
  SITE_URL,
  upsertMetaTag,
  upsertCanonical,
  upsertJsonLd,
  removeJsonLd,
  buildAbsoluteUrl
} from '../../components/SEO/seoHelpers';
import { getCategorySlugByName, getCategoryConfigBySlug } from '../../components/SEO/categoryConfig';
import './ProductDetail.css';

const PRODUCT_ALT_TEXT = {
  'us-gel-5l': [
    'Ultrasound Gel 5L box of 4 containers for diagnostic imaging clinics',
    'Ultrasound Gel 5L acoustically correct hypoallergenic coupling gel',
    'Ultrasound Gel 5L bulk container close-up label view',
    'Ultrasound Gel 5L clinic dispensing view'
  ],
  'us-gel-250ml': [
    'Ultrasound Gel 250ml dispenser bottle carton of 12',
    'Ultrasound Gel 250ml hypoallergenic water-soluble coupling gel',
    'Ultrasound Gel 250ml ergonomic bottle side view',
    'Ultrasound Gel 250ml cap and dispenser nozzle detail'
  ],
  'thermasonic-gel-warmer': [
    'Thermasonic Ultrasound Gel Warmer countertop unit for diagnostic clinics',
    'Thermasonic Ultrasound Gel Warmer bottle heating view',
    'Thermasonic Ultrasound Gel Warmer control and cord detail',
    'Thermasonic Ultrasound Gel Warmer side profile'
  ],
  'sony-upp-110hg': [
    'Sony UPP-110HG high-density glossy ultrasound thermal paper rolls',
    'Sony UPP-110HG 110mm x 18m A6 ultrasound print media box of 10',
    'Sony UPP-110HG Type II ultrasound printer roll packaging',
    'Sony UPP-110HG thermal recording paper compatibility view'
  ],
  'us-positioning-pad': [
    'VDS Ultrasound Positioning Pad sloped wedge with central U-shaped cut-out',
    'VDS Ultrasound Positioning Pad blue waterproof antibacterial covering',
    'VDS Ultrasound Positioning Pad dimensions 150 x 550 x 500 mm',
    'VDS Ultrasound Positioning Pad anti-slip base and water-repellent zip'
  ],
  'uv-probe-disinfector': [
    'UV-C LED Ultrasound Probe Disinfector chamber for chemical-free disinfection',
    'UV-C LED Ultrasound Probe Disinfector interior LED array view'
  ],
  'ultra-med-roll': [
    'Ultra Medical Roll 2-ply 25 cm x 50 m ultrasound wipe and clinic roll',
    'Ultra Medical Roll perforated virgin wood pulp sheets',
    'Ultra Medical Roll box of 20 rolls for imaging clinics'
  ],
  'xray-protective-apron': [
    'X-Ray Lead Protective Gown 0.5 mm Pb equivalent XL front shielding apron',
    'X-Ray Lead Protective Gown cross-over back strap ergonomic design',
    'X-Ray Lead Protective Gown chest dosimeter pocket detail',
    'X-Ray Lead Protective Gown wipe-clean coated exterior'
  ],
  'mri-safe-wheelchair': [
    'MR SAFE Non-Metal Wheelchair 150 kg capacity for MRI suites',
    'MR SAFE Non-Metal Wheelchair rotomolded PE frame side view',
    'MR SAFE Non-Metal Wheelchair PU tubeless tyres and nylon rims',
    'MR SAFE Non-Metal Wheelchair footrest and ergonomic seat'
  ],
  'med-warming-cabinet': [
    'Medical Warming Cabinet stainless steel for blankets, IV fluids and contrast',
    'Medical Warming Cabinet digital temperature display view',
    'Medical Warming Cabinet interior shelving configuration',
    'Medical Warming Cabinet side profile'
  ],
  'exam-couch-hilo': [
    'Premium Hi-Lo Examination Couch two-motor electric lift in navy vinyl',
    'Premium Hi-Lo Examination Couch adjustable head section profile',
    'Premium Hi-Lo Examination Couch steel frame and lockable castors',
    'Premium Hi-Lo Examination Couch 70 cm wide padded surface',
    'Premium Hi-Lo Examination Couch clinical treatment position'
  ],
  'exam-bed-sheet-10': [
    'Disposable Examination Bedsheets 240 x 70 cm dark blue non-woven box of 200',
    'Disposable Examination Bedsheets rolled hygienic clinic cover',
    'Disposable Examination Bedsheets pack of 10 fluid-resistant sheets',
    'Disposable Examination Bedsheets texture and barrier detail'
  ],
  'exam-gown-regular': [
    'Disposable Patient Examination Gowns dark blue non-woven carton of 100',
    'Disposable Patient Examination Gown 105 x 140 cm breathable design',
    'Disposable Patient Examination Gown shoulder sleeves and waist ties',
    'Disposable Patient Examination Gowns packs of 10 clinic packaging'
  ],
  'tisora-facial-tissue': [
    'Tisora Facial Tissue 2-ply ultra-soft hypoallergenic box of 50',
    'Tisora Facial Tissue clinical examination room dispenser pack',
    'Tisora Facial Tissue absorbent 2-ply sheet detail',
    'Tisora Facial Tissue bulk healthcare carton view'
  ],
  'tisora-toilet-tissue': [
    'Tisora Toilet Tissue Paper 48-roll carton for healthcare clinics',
    'Tisora Toilet Tissue Paper soft absorbent roll detail',
    'Tisora Toilet Tissue Paper rapid-disintegration plumbing-safe design',
    'Tisora Toilet Tissue Paper bulk clinic washroom supply',
    'Tisora Toilet Tissue Paper packaging view'
  ],
  'zd-1-patient-transfer-stretcher': [
    'ZD-1 stretcher with raised backrest and IV pole',
    'Flat stretcher with the side rail lowered',
    'Padded deck separated from the wheeled base',
    'Backrest support and red adjustment lever',
    'Grey swivel castor on the lower frame'
  ],
  'vds-medical-trolley': [
    'VDS Medical Trolley three-quarter front view with dual open drawers and stainless steel frame',
    'VDS Medical Trolley overall dimensions 800 mm L × 480 mm W × 920 mm H',
    'VDS Medical Trolley side profile showing three-stage ball-bearing drawers and lockable castors'
  ],
  'mobile-xray-lead-screen': [
    'VDS FG01 Mobile X-Ray Lead Screen with 304 stainless steel exterior, integrated lead glass viewing window and swivel castors',
    'VDS FG01 Mobile X-Ray Lead Screen dimensions 600 × 1,920 mm, 300 × 300 mm lead-glass window and wheel brakes'
  ],
};

const PRODUCT_SEO = {
  'us-gel-5l': {
    title: 'Ultrasound Gel 5L (Box of 4) Australia | VDS — Victoria Diagnostic Supplies',
    description: 'Buy bulk 5L ultrasound coupling gel (Box of 4 × 5L) in Australia. Acoustically correct, hypoallergenic, fragrance-free, paraben-free, and water-soluble for imaging clinics. Fast Victoria & nationwide delivery.',
  },
  'us-gel-250ml': {
    title: 'Ultrasound Gel 250ml (Carton of 12) Australia | VDS',
    description: 'Order 250ml ultrasound gel dispenser bottles (Carton of 12) across Australia. Hypoallergenic, water-soluble, fragrance-free, and paraben-free coupling gel supplied direct by VDS Melbourne.',
  },
  'thermasonic-gel-warmer': {
    title: 'Thermasonic Ultrasound Gel Warmer Australia | VDS',
    description: 'Shop the Thermasonic Ultrasound Gel Warmer in Australia. Rapid microprocessor-controlled heating with thermal cutoff safety and hospital-grade plug for ultrasound clinics and hospitals.',
  },
  'sony-upp-110hg': {
    title: 'Sony UPP-110HG Thermal Paper | Ultrasound Consumables Australia | VDS',
    description: 'Genuine Sony UPP-110HG ultrasound thermal paper (Box of 10, 110mm × 18m Type II glossy). Essential ultrasound consumables compatible with UP-X898MD & UP-D898MD printers. Fast Australia-wide delivery.',
  },
  'us-positioning-pad': {
    title: 'Ultrasound Positioning Pad (Pelvic & TV) Australia | VDS',
    description: 'Sloped wedge VDS Ultrasound Positioning Pad (150 × 550 × 500 mm) with central U-shaped cut-out, waterproof antibacterial cover, and anti-slip base for pelvic and transvaginal scans.',
  },
  'uv-probe-disinfector': {
    title: 'UV-C Ultrasound Probe Disinfector | Ultrasound Consumables & Equipment | VDS',
    description: 'Chemical-free UV-C LED ultrasound probe disinfector for fast, high-level transducer disinfection. Mercury-free, low-temperature, no cartridges or ventilation needed. Request a quote from VDS Australia.',
  },
  'ultra-med-roll': {
    title: 'Ultra Medical Roll 2-Ply (25cm × 50m, Box of 20) | VDS Australia',
    description: 'High-absorbency 2-ply Ultra Medical Roll (25 cm × 50 m, 150 perforated sheets) made from 100% virgin wood pulp for removing ultrasound gel and clinical wipe-downs. Supplied Australia-wide.',
  },
  'xray-protective-apron': {
    title: 'X-Ray Lead Protective Apron (0.5 mm Pb, XL) Australia | VDS',
    description: 'XL X-Ray Lead Protective Gown with 0.5 mm Pb equivalent front shielding, ergonomic cross-over back straps, dosimeter pocket, and wipe-clean shell for radiology departments across Australia.',
  },
  'mri-safe-wheelchair': {
    title: 'MRI Chair — MR Safe Non-Metal Wheelchair | MRI Equipment Australia | VDS',
    description: 'Shop our 100% non-metal MRI chair (MR SAFE wheelchair, 150 kg capacity) built for MRI suites & hospitals. EN12183 & ISO 7176 approved MRI equipment supplied across Victoria & Australia.',
  },
  'med-warming-cabinet': {
    title: 'Medical Warming Cabinet | Blanket, Fluid & Contrast Warmer Australia | VDS',
    description: 'Hospital-grade stainless steel Medical Warming Cabinet with digital temperature control for warming blankets, IV fluids, and contrast media. Order online or request a bulk quote from VDS Australia.',
  },
  'exam-couch-hilo': {
    title: 'Hi-Lo Examination Bed & Couch | Medical Furniture Australia | VDS',
    description: 'Two-motor electric Hi-Lo Examination Couch / medical bed (70 cm wide, navy PVC vinyl, lockable castors). Durable medical furniture for Australian clinics, imaging centres & allied health.',
  },
  'exam-bed-sheet-10': {
    title: 'Disposable Examination Bedsheets (Box of 200) Australia | VDS',
    description: 'Fluid-resistant dark blue non-woven disposable examination bedsheets (240 × 70 cm, Box of 200). Hygienic barrier for couches, stretchers, and clinic beds across Victoria & Australia.',
  },
  'exam-gown-regular': {
    title: 'Disposable Patient Gowns (Carton of 100) Australia | VDS',
    description: 'Breathable non-woven disposable patient examination gowns (105 × 140 cm, Carton of 100, dark blue). Single-use clinical coverage supplied direct by VDS Melbourne.',
  },
  'tisora-facial-tissue': {
    title: 'Tisora Facial Tissue 2-Ply (Box of 50) Australia | VDS',
    description: 'Ultra-soft, hypoallergenic 2-ply Tisora Facial Tissues (Box of 50 packs) for medical clinics, exam rooms, and healthcare waiting areas. Fast Australia-wide delivery.',
  },
  'tisora-toilet-tissue': {
    title: 'Tisora Toilet Tissue Paper (Box of 48 Rolls) Australia | VDS',
    description: 'Facility-grade Tisora Toilet Tissue Paper (Box of 48 rolls) with quick disintegration to help prevent plumbing blockages in busy Australian healthcare clinics.',
  },
  'zd-1-patient-transfer-stretcher': {
    title: 'MR Safe Stretcher (ZD-1) | MRI Equipment Australia | VDS',
    description: 'Non-magnetic aviation aluminium MR Safe Stretcher (ZD-1) with hand-crank scissor lift, 180 kg capacity, and fold-down side rails. MRI equipment supplied across Melbourne & Australia by VDS.',
  },
  'vds-medical-trolley': {
    title: 'VDS Medical Trolley | SUS304 Medical Furniture Australia',
    description: 'Discover the VDS Medical Trolley — SUS304 stainless steel medical furniture with dual 98%-extension drawers, seamless interiors, and quiet lockable castors for Australian clinics.',
  },
  'mobile-xray-lead-screen': {
    title: 'Mobile X-Ray Lead Screen (FG01) | VDS — Victoria Diagnostic Supplies',
    description: 'Explore the VDS FG01 Mobile X-Ray Lead Screen featuring 2.2 mm Pb lead equivalence, 304 stainless steel exterior, 300 × 300 mm lead glass window and swivel castors. Request a quote from VDS.',
  },
};

const PRODUCT_HIGHLIGHTS = {
  'zd-1-patient-transfer-stretcher': {
    heading: 'Product Structure & Core Features',
    items: [
      {
        title: 'Non-Magnetic Special Aviation Material',
        text: 'Made of non-magnetic high-quality aviation aluminium alloy — does not interfere with MRI imaging, lightweight, rustproof, easy to clean and disinfect, with a stable and attractive structure.',
        featured: true,
      },
      {
        title: 'Cross Scissor Supports & Hand Crank Lift',
        text: 'Manual hand-cranked lifting mechanism provides smooth height adjustment to match different diagnostic equipment and enable seamless height-difference docking with hospital beds, operating tables, and MRI/nuclear magnetic resonance scanners.',
      },
      {
        title: 'Thick Orange Soft Pad & Side Guardrails',
        text: 'Thick orange soft pad (with matching head pad and adjustable backrest) maximises patient comfort, while metal guardrails on both sides fold down for side access, prevent falls, and enhance transfer safety.',
      },
      {
        title: 'Four Universal Castors & Integrated Frame',
        text: 'Four universal swivel castors allow flexible, effortless manoeuvrability. Integrated frame requires no assembly and is operable by one person to reduce clinical workload.',
      },
      {
        title: 'Maximum Load Capacity: 180 kg',
        text: 'Heavy-duty aviation alloy frame engineered to safely support patients up to 180 kg across a compact 190 × 55 × 88 cm expanded footprint.',
      },
    ],
  },
  'vds-medical-trolley': {
    heading: 'Key Features',
    items: [
      {
        title: 'SUS304 Stainless Steel Construction',
        text: 'Built from medical-grade SUS304 stainless steel with 0.8 mm sandblasted brushed panels and Ø25 × 0.8 mm tubing — engineered for everyday clinical workflows.',
        featured: true,
      },
      {
        title: 'Dual Drawers (Up to 98% Extension)',
        text: 'Two spacious 388 × 120 × 360 mm drawers fitted with smooth 14-inch, three-stage ball-bearing slides.',
      },
      {
        title: 'Hygienic Seamless Construction',
        text: 'Integrated U-shaped drawer cores with no internal weld marks support rapid cleaning and infection control.',
      },
      {
        title: 'Burr-Free Edges & Triple-Layer Reinforcement',
        text: 'Rolled and pressed shelf edges provide safe, smooth contact paired with triple-layer shelf and frame reinforcement.',
      },
      {
        title: 'Double-Layer Shelving & Easy Mobility',
        text: 'Upper and lower shelves with three-sided protective railings on 75 mm quiet-rolling castors (two with brakes).',
      },
    ],
  },
  'mobile-xray-lead-screen': {
    heading: 'Key Features',
    items: [
      {
        title: '2.2 mm Pb Panel Lead Equivalence',
        text: '99.99% pure internal lead sheet providing 2.2 mm Pb radiation shielding for healthcare professionals in diagnostic imaging environments.',
        featured: true,
      },
      {
        title: 'Integrated Lead Glass Viewing Window',
        text: '300 × 300 mm viewing window with 10 mm lead glass thickness allows staff to maintain visual contact with patients while positioned behind the barrier.',
      },
      {
        title: '304 Stainless Steel Exterior',
        text: 'Smooth, easy-to-clean 304 stainless steel exterior engineered for durability in diagnostic imaging centres, hospital radiology departments and X-ray rooms.',
      },
      {
        title: 'Quiet-Running Castors & Wheel Brakes',
        text: 'Quiet-running swivel castors with two wheel brakes provide effortless manoeuvrability and stable positioning during clinical procedures.',
      },
      {
        title: 'Customised to Your Requirements',
        text: 'VDS offers custom panel dimensions, viewing window sizes and lead equivalence to suit your facility (configurations without a viewing window are subject to confirmation).',
      },
    ],
  },
};

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetchProductById(id),
      fetchRelatedProducts(id, 4)
    ]).then(([prod, rel]) => {
      setProduct(prod);
      setRelated(rel);
      setActiveImage(0); // Reset on product load
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  useEffect(() => {
    if (product) {
      const customSeo = PRODUCT_SEO[product.id];
      const title = customSeo?.title || `${product.name} | VDS — Victoria Diagnostic Supplies`;
      const description =
        customSeo?.description ||
        `${product.tagline || product.description?.slice(0, 140) || ''} Available through VDS (Victoria Diagnostic Supplies) Australia.`.trim();
      const canonicalUrl = buildAbsoluteUrl(`/product/${product.id}`);
      const rawImage = (product.images && product.images.length > 0 ? product.images[0] : product.image) || '/images/interactive-clinic-room.jpg';
      const imagePath = rawImage.replace(/\.(png|jpe?g)$/i, '.webp');
      const imageUrl = imagePath.startsWith('http') ? imagePath : `${SITE_URL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
      const availabilityUrl =
        product.stockStatus === 'Out of Stock'
          ? 'https://schema.org/OutOfStock'
          : product.stockStatus === 'Limited Stock'
          ? 'https://schema.org/LimitedAvailability'
          : 'https://schema.org/InStock';

      document.title = title;
      upsertMetaTag('name', 'description', description);
      upsertMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      upsertCanonical(canonicalUrl);

      upsertMetaTag('property', 'og:type', 'product');
      upsertMetaTag('property', 'og:url', canonicalUrl);
      upsertMetaTag('property', 'og:title', title);
      upsertMetaTag('property', 'og:description', description);
      upsertMetaTag('property', 'og:image', imageUrl);

      upsertMetaTag('name', 'twitter:url', canonicalUrl);
      upsertMetaTag('name', 'twitter:title', title);
      upsertMetaTag('name', 'twitter:description', description);
      upsertMetaTag('name', 'twitter:image', imageUrl);

      const allImages = (product.images && product.images.length > 0 ? product.images : [rawImage])
        .filter((img) => img && img !== '/images/placeholder.jpg')
        .map((img) => {
          const normalized = img.replace(/\.(png|jpe?g)$/i, '.webp');
          return normalized.startsWith('http') ? normalized : `${SITE_URL}${normalized.startsWith('/') ? '' : '/'}${normalized}`;
        });

      const productSchema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description || description,
        sku: product.sku || undefined,
        category: product.category || undefined,
        image: allImages.length > 0 ? allImages : [imageUrl],
        url: canonicalUrl,
        brand: {
          '@type': 'Brand',
          name: product.name.toLowerCase().includes('sony')
            ? 'Sony'
            : product.name.toLowerCase().includes('tisora')
            ? 'Tisora'
            : product.id === 'thermasonic-gel-warmer'
            ? 'Thermasonic'
            : 'Victoria Diagnostic Supplies'
        }
      };

      if (typeof product.price === 'number' && product.price > 0) {
        productSchema.offers = {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'AUD',
          price: product.price.toFixed(2),
          availability: availabilityUrl,
          itemCondition: 'https://schema.org/NewCondition',
          seller: {
            '@type': 'Organization',
            name: 'Victoria Diagnostic Supplies Pty Ltd',
            url: `${SITE_URL}/`
          }
        };
      }

      const catSlug = getCategorySlugByName(product.category);
      const catConfig = getCategoryConfigBySlug(catSlug);
      const breadcrumbItems = [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
      ];
      if (catConfig) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 3,
          name: catConfig.heading,
          item: `${SITE_URL}/products/${catConfig.slug}`,
        });
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 4,
          name: product.name,
          item: canonicalUrl,
        });
      } else {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 3,
          name: product.name,
          item: canonicalUrl,
        });
      }

      upsertJsonLd('product-schema', productSchema);
      upsertJsonLd('breadcrumb-schema', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems
      });
    } else if (!loading) {
      document.title = 'Product Not Found | VDS — Victoria Diagnostic Supplies';
      upsertMetaTag('name', 'robots', 'noindex, follow');
      removeJsonLd('product-schema');
      removeJsonLd('breadcrumb-schema');
    }

    return () => {
      removeJsonLd('product-schema');
    };
  }, [product, loading]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  if (loading) {
    return (
      <main className="pd">
        <div className="container pd__not-found">
          <h2>Loading...</h2>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="pd">
        <div className="container pd__not-found">
          <h2>Product not found</h2>
          <Button as={Link} to="/products" variant="primary" icon={ArrowLeft}>
            Back to Products
          </Button>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="pd">
        {/* Breadcrumb */}
        <div className="container pd__breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products">Products</Link>
          {(() => {
            const catSlug = getCategorySlugByName(product.category);
            if (!catSlug) return null;
            return (
              <>
                <ChevronRight size={14} />
                <Link to={`/products/${catSlug}`}>{product.category}</Link>
              </>
            );
          })()}
          <ChevronRight size={14} />
          <span>{product.name}</span>
        </div>

        {/* Product Hero */}
        <section className="container pd__hero">
          <div className="pd__hero-image" style={{ display: 'flex', flexDirection: 'column-reverse', gap: '16px', alignItems: 'center', width: '100%' }}>
            {/* Gallery Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="pd__gallery-thumbs" style={{ display: 'flex', flexDirection: 'row', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    onMouseEnter={() => setActiveImage(idx)}
                    style={{
                      border: activeImage === idx ? '2px solid var(--cyan)' : '2px solid transparent',
                      padding: '2px',
                      background: '#ffffff',
                      cursor: 'pointer',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      width: '80px',
                      height: '80px',
                      flexShrink: 0
                    }}
                  >
                    <img 
                      src={img.replace(/\.(png|jpe?g)$/i, '.webp')} 
                      alt={PRODUCT_ALT_TEXT[product.id]?.[idx] || `${product.name} view ${idx + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '4px' }}
                    />
                  </button>
                ))}
              </div>
            )}
            
            {/* Main Image */}
            <div className="pd__main-image" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ffffff', borderRadius: '8px', padding: '8px' }}>
              {(product.images && product.images.length > 0 ? product.images[activeImage] : product.image) && (product.images && product.images.length > 0 ? product.images[activeImage] : product.image) !== '/images/placeholder.jpg' ? (
                <img 
                  src={(product.images && product.images.length > 0 ? product.images[activeImage] : product.image).replace(/\.(png|jpe?g)$/i, '.webp') + '?v=4'} 
                  alt={PRODUCT_ALT_TEXT[product.id]?.[activeImage] || product.name} 
                  className="pd__hero-img" 
                  decoding="async" 
                  fetchPriority="high"
                  style={{ width: '100%', maxHeight: '450px', objectFit: 'contain', display: 'block', borderRadius: '8px', transform: (product.id === 'us-gel-250ml' && product.images && activeImage === product.images.length - 1) ? 'rotate(90deg)' : 'none' }}
                />
              ) : (
                <div className="pd__hero-image-placeholder">
                  <ShieldCheck size={72} color="#9ca3af" />
                </div>
              )}
            </div>
          </div>

          <div className="pd__hero-info">
            {product.heroQuote && (
              <blockquote className="pd__quote">"{product.heroQuote}"</blockquote>
            )}

            <span className="pd__sku-badge">{product.sku}</span>
            <h1 className="pd__title">{product.name}</h1>
            <p className="pd__tagline">{product.tagline}</p>
            {product.id === 'zd-1-patient-transfer-stretcher' && (
              <div style={{
                display: 'inline-block',
                marginTop: '6px',
                marginBottom: '12px',
                padding: '6px 12px',
                borderRadius: '6px',
                background: 'rgba(143, 179, 223, 0.1)',
                border: '1px solid rgba(143, 179, 223, 0.25)',
                color: '#e2e8f0',
                fontSize: '13.5px',
                fontWeight: 600
              }}>
                Always read the label and follow the directions for use.
              </div>
            )}

            <div className="pd__price-row" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="pd__price">{product.priceLabel?.split(' / ')[0]?.replace(/\s*Ex GST/i, '')}</span>
              {product.id === 'exam-bed-sheet-10' && (
                <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px', lineHeight: '1.5' }}>
                  <div style={{ fontWeight: '600' }}>Box of 200 bedsheets</div>
                  <div>20 packs × 10 bedsheets · 240 × 70 cm · Dark blue</div>
                </div>
              )}
              {product.id === 'exam-gown-regular' && (
                <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px', lineHeight: '1.5' }}>
                  <div style={{ fontWeight: '600' }}>Box of 100 gowns</div>
                  <div>10 packs × 10 gowns · 105 cm × 140 cm</div>
                </div>
              )}
              {product.id === 'tisora-facial-tissue' && (
                <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px', lineHeight: '1.5' }}>
                  <div style={{ fontWeight: '600' }}>Box of 50 tissues</div>
                  <div>$1.09 per pack</div>
                </div>
              )}
              {product.id === 'tisora-toilet-tissue' && (
                <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px', lineHeight: '1.5' }}>
                  <div style={{ fontWeight: '600' }}>Box of 48 rolls</div>
                  <div>$1.04 per roll</div>
                </div>
              )}
              {product.id === 'ultra-med-roll' && (
                <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px', lineHeight: '1.5' }}>
                  <div style={{ fontWeight: '600' }}>Box of 20 rolls</div>
                  <div>$2.95 per roll</div>
                </div>
              )}
              {product.id === 'us-gel-250ml' && (
                <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px', lineHeight: '1.5' }}>
                  <div style={{ fontWeight: '600' }}>Carton of 12 bottles</div>
                  <div>$5.33 per bottle</div>
                </div>
              )}
              {product.id === 'sony-upp-110hg' && (
                <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px', lineHeight: '1.5' }}>
                  <div style={{ fontWeight: '600' }}>Box of 10 rolls</div>
                  <div>$10.00 per roll</div>
                </div>
              )}
              {product.id === 'us-gel-5l' && (
                <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px', lineHeight: '1.5' }}>
                  <div style={{ fontWeight: '600' }}>Box of 4 (4 × 5L)</div>
                  <div>$47.75 per 5L · 5+ boxes: 10% off – $171.90</div>
                </div>
              )}
              {product.id === 'med-warming-cabinet' && (
                <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px', lineHeight: '1.5' }}>
                  5+ units: 10% off – $2,249.10
                </div>
              )}
            </div>

            <div className="pd__meta-row">
              {product.liveStock > 0 && (
                <span className="pd__meta-tag pd__meta-tag--stock">
                  🟢 {product.liveStock} units physically in stock
                </span>
              )}
              {product.price === 0 && (
                <span className="pd__meta-tag pd__meta-tag--stock">
                  Contact Victoria Diagnostic Supplies for pricing and availability
                </span>
              )}
            </div>

            <div className="pd__actions-wrapper">
              <div className="pd__purchase-flow">
                <div className="pd__qty-selector">
                  <label htmlFor="qty-select">Qty:</label>
                  <select
                    id="qty-select"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="pd__qty-input"
                  >
                    {[...Array(10).keys()].map((n) => (
                      <option key={n + 1} value={n + 1}>
                        {n + 1}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="pd__buttons-row" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {product.price > 0 && (
                    <Button
                      onClick={handleAddToCart}
                      variant="primary"
                      size="lg"
                      iconRight={ShoppingCart}
                    >
                      Add to Cart
                    </Button>
                  )}
                  <Button
                    as={Link}
                    to={`/request-quote?product=${encodeURIComponent(product.name)}&qty=${quantity}`}
                    variant={product.price > 0 ? 'secondary' : 'primary'}
                    size="lg"
                    iconRight={ArrowRight}
                  >
                    {product.price > 0 ? 'Request B2B Quote' : 'Request a quote'}
                  </Button>
                </div>
              </div>
            </div>

            {product.badges && (
              <div className="pd__badges">
                {product.badges.map((b) => (
                  <div key={b.label} className="pd__badge">
                    {b.icon === 'Truck' ? <Truck size={20} /> : <ShieldCheck size={20} />}
                    <div>
                      <strong>{b.label}</strong>
                      <span>{b.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </section>

        {/* Highlighted Core Features */}
        {PRODUCT_HIGHLIGHTS[product.id] && (
          <section className="pd__highlights-section">
            <div className="container">
              <h2 className="pd__section-title">{PRODUCT_HIGHLIGHTS[product.id].heading}</h2>
              <div className="pd__highlights-grid">
                {PRODUCT_HIGHLIGHTS[product.id].items.map((item) => (
                  <div
                    key={item.title}
                    className={`pd__highlight-card${item.featured ? ' pd__highlight-card--featured' : ''}`}
                  >
                    <CheckCircle2 size={22} className="pd__highlight-icon" />
                    <div>
                      <h3 className="pd__highlight-title">{item.title}</h3>
                      <p className="pd__highlight-text">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              {product.id === 'vds-medical-trolley' && (
                <div style={{
                  marginTop: '24px',
                  padding: '16px 20px',
                  borderRadius: '10px',
                  background: 'rgba(28, 77, 128, 0.22)',
                  borderLeft: '4px solid #8fb3df',
                  color: '#e2e8f0',
                  fontSize: '14.5px',
                  lineHeight: 1.6
                }}>
                  <strong style={{ color: '#ffffff', display: 'block', marginBottom: '4px' }}>
                    Ideal for
                  </strong>
                  Diagnostic imaging centres, hospitals, general practices, treatment and procedure rooms, allied health clinics and specialist medical facilities. More than a trolley — a smarter clinical workspace.
                </div>
              )}
              {product.id === 'mobile-xray-lead-screen' && (
                <div style={{
                  marginTop: '24px',
                  padding: '16px 20px',
                  borderRadius: '10px',
                  background: 'rgba(28, 77, 128, 0.22)',
                  borderLeft: '4px solid #8fb3df',
                  color: '#e2e8f0',
                  fontSize: '14.5px',
                  lineHeight: 1.6
                }}>
                  <strong style={{ color: '#ffffff', display: 'block', marginBottom: '4px' }}>
                    Quality &amp; compliance documentation
                  </strong>
                  Suitable for diagnostic imaging centres, hospital radiology departments, X-ray examination rooms and specialist healthcare facilities. Manufacturer-reported documentation includes ISO 9001, ISO 13485, CE marking and protective material testing. VDS can assist with relevant certification and technical documentation to support assessment against applicable Australian radiation protection requirements; Australian compliance and window lead equivalence must be verified for the selected configuration.
                </div>
              )}
            </div>
          </section>
        )}

        {/* Technical Specs */}
        {product.specs && product.specs.length > 0 && (
          <section className="pd__specs-section">
            <div className="container">
              <h2 className="pd__section-title">Technical Specifications</h2>
              {product.description && (
                <p className="pd__specs-desc">{product.description}</p>
              )}
              <div className="pd__specs-grid">
                {product.specs.map((spec, i) => (
                  <div key={i} className="pd__spec-item">
                    <span className="pd__spec-label">{spec.label}</span>
                    <span className="pd__spec-value">{spec.value}</span>
                    {spec.detail && (
                      <span className="pd__spec-detail">{spec.detail}</span>
                    )}
                  </div>
                ))}
              </div>
              {product.id === 'zd-1-patient-transfer-stretcher' && (
                <div style={{
                  marginTop: '24px',
                  padding: '16px 20px',
                  borderRadius: '10px',
                  background: 'rgba(28, 77, 128, 0.22)',
                  borderLeft: '4px solid #8fb3df',
                  color: '#e2e8f0',
                  fontSize: '14.5px',
                  lineHeight: 1.6
                }}>
                  <strong style={{ color: '#ffffff', display: 'block', marginBottom: '4px' }}>
                    Planning for an MRI suite?
                  </strong>
                  Ask VDS for the manufacturer’s MR safety labelling and any conditions of use for this model.
                </div>
              )}
            </div>
          </section>
        )}

        {/* Related Products */}
        {related && related.length > 0 && (
          <section className="pd__related">
            <div className="container">
              <div className="pd__related-header">
                <h2 className="pd__section-title">Related Equipment</h2>
                <Button as={Link} to="/products" variant="ghost" size="sm" iconRight={ArrowRight}>
                  View All Products
                </Button>
              </div>
              <div className="pd__related-grid">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} compact />
                ))}
              </div>
              {product.id === 'zd-1-patient-transfer-stretcher' && (
                <div style={{
                  marginTop: '24px',
                  padding: '16px 20px',
                  borderRadius: '10px',
                  background: 'rgba(28, 77, 128, 0.22)',
                  borderLeft: '4px solid #8fb3df',
                  color: '#e2e8f0',
                  fontSize: '14.5px',
                  lineHeight: 1.6
                }}>
                  <strong style={{ color: '#ffffff', display: 'block', marginBottom: '4px' }}>
                    Planning for an MRI suite?
                  </strong>
                  Ask VDS for the manufacturer’s MR safety labelling and any conditions of use for this model.
                </div>
              )}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
