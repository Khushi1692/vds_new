import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Truck,
  ChevronRight,
  ShoppingCart
} from 'lucide-react';
import Button from '../../components/Button/Button';
import ProductCard from '../../components/ProductCard/ProductCard';
import { fetchProductById, fetchRelatedProducts } from '../../data/products';
import { CartContext } from '../../context/CartContext';
import './ProductDetail.css';

const ZD1_ALT_TEXT = [
  'ZD-1 stretcher with raised backrest and IV pole',
  'Flat stretcher with the side rail lowered',
  'Padded deck separated from the wheeled base',
  'Backrest support and red adjustment lever',
  'Grey swivel castor on the lower frame'
];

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
      if (product.id === 'zd-1-patient-transfer-stretcher') {
        document.title = 'ZD-1 Patient Transfer Stretcher | VDS Australia';
      } else {
        document.title = `${product.name} | VDS — Victoria Diagnostic Supplies`;
      }
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        if (product.id === 'zd-1-patient-transfer-stretcher') {
          meta.setAttribute(
            'content',
            'Explore the ZD-1 patient transfer stretcher with an aluminium alloy frame, manual height adjustment and four swivel castors. Request a quote from VDS.'
          );
        } else {
          meta.setAttribute(
            'content',
            `${product.tagline || ''} Available through VDS (Victoria Diagnostic Supplies) Australia.`
          );
        }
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
                      alt={product.id === 'zd-1-patient-transfer-stretcher' ? (ZD1_ALT_TEXT[idx] || product.name) : `${product.name} view ${idx + 1}`}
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
                  alt={product.id === 'zd-1-patient-transfer-stretcher' ? (ZD1_ALT_TEXT[activeImage] || product.name) : product.name} 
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
                  <div style={{ fontWeight: '600' }}>Box of 100 bedsheets</div>
                  <div>10 packs × 10 bedsheets · 240 × 70 cm · Dark blue</div>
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
