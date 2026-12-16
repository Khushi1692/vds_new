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
import './ProductDetail.css';

const PRODUCT_ALT_TEXT = {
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
  'zd-1-patient-transfer-stretcher': {
    title: 'MR Safe Stretcher (ZD-1) | VDS Australia',
    description: 'Explore the MR Safe Stretcher (ZD-1) with an aluminium alloy frame, manual height adjustment, 180 kg capacity, and four swivel castors. Order online or request a quote from VDS.',
  },
  'vds-medical-trolley': {
    title: 'VDS Medical Trolley | SUS304 Stainless Steel Clinical Trolley',
    description: 'Discover the VDS Medical Trolley featuring SUS304 stainless steel, dual drawers, hygienic construction and smooth mobility for Australian healthcare facilities.',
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
      document.title = customSeo?.title || `${product.name} | VDS — Victoria Diagnostic Supplies`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute(
          'content',
          customSeo?.description || `${product.tagline || ''} Available through VDS (Victoria Diagnostic Supplies) Australia.`
        );
      }
    } else if (!loading) {
      document.title = "Product Not Found | VDS — Victoria Diagnostic Supplies";
    }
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
