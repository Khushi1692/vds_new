import { Link } from 'react-router-dom';
import { ShieldCheck, ShoppingCart } from 'lucide-react';
import { useContext, useState } from 'react';
import { CartContext } from '../../context/CartContext';
import { QuoteContext } from '../../context/QuoteContext';
import QuickViewModal from '../QuickViewModal/QuickViewModal';
import './ProductCard.css';

export default function ProductCard({
  product,
  compact = false,
  showPrice = true,
  showBadge = true,
  showStock = true,
}) {
  const { addToCart } = useContext(CartContext);
  const { addToQuote } = useContext(QuoteContext);
  const [showModal, setShowModal] = useState(false);
  const [isQuoteAdded, setIsQuoteAdded] = useState(false);

  const stockClass =
    product.stockStatus === 'In Stock'
      ? 'product-card__stock--in'
      : product.stockStatus === 'Limited Stock'
      ? 'product-card__stock--limited'
      : 'product-card__stock--out';

  return (
    <div className={`product-card ${compact ? 'product-card--compact' : ''}`}>
      <Link to={`/product/${product.id}`} className="product-card__image" style={{ textDecoration: 'none' }}>
        {product.image && product.image !== '/images/placeholder.jpg' ? (
          <img 
            src={product.image.replace(/\.(png|jpe?g)$/i, '.webp') + '?v=4'} 
            alt={product.name} 
            className="product-card__img" 
            loading="lazy" 
            decoding="async" 
          />
        ) : (
          <div className="product-card__image-placeholder">
            <ShieldCheck size={compact ? 28 : 40} />
          </div>
        )}
        {showStock && (
          <span className={`product-card__stock ${stockClass}`}>
            {product.stockStatus}
          </span>
        )}
      </Link>

      <div className="product-card__body">
        <span className="product-card__sku">{product.sku}</span>
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h4 className="product-card__name">{product.name}</h4>
        </Link>

        {!compact && (
          <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <p className="product-card__desc">{product.description}</p>
          </Link>
        )}

        {!compact && showBadge && product.certifications && (
          <div className="product-card__tags">
            {product.certifications.slice(0, 3).map((cert) => (
              <span key={cert} className="product-card__tag">{cert}</span>
            ))}
          </div>
        )}

        <div className="product-card__bottom" style={{ paddingBottom: '12px' }}>
          {showPrice && (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="product-card__price">{product.priceLabel?.split(' / ')[0]?.replace(/\s*Ex GST/i, '')}</span>
              {product.id === 'exam-bed-sheet-10' && (
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', lineHeight: '1.4' }}>
                  <div style={{ fontWeight: '600' }}>Box of 100 bedsheets</div>
                  <div>10 packs × 10 bedsheets · 240 × 70 cm · Dark blue</div>
                </div>
              )}
              {product.id === 'exam-gown-regular' && (
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', lineHeight: '1.4' }}>
                  <div style={{ fontWeight: '600' }}>Box of 100 gowns</div>
                  <div>10 packs × 10 gowns · 105 cm × 140 cm</div>
                </div>
              )}
              {product.id === 'tisora-facial-tissue' && (
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', lineHeight: '1.4' }}>
                  <div style={{ fontWeight: '600' }}>Box of 50 tissues</div>
                  <div>$1.09 per pack</div>
                </div>
              )}
              {product.id === 'tisora-toilet-tissue' && (
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', lineHeight: '1.4' }}>
                  <div style={{ fontWeight: '600' }}>Box of 48 rolls</div>
                  <div>$1.04 per roll</div>
                </div>
              )}
              {product.id === 'ultra-med-roll' && (
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', lineHeight: '1.4' }}>
                  <div style={{ fontWeight: '600' }}>Box of 20 rolls</div>
                  <div>$2.95 per roll</div>
                </div>
              )}
              {product.id === 'us-gel-250ml' && (
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', lineHeight: '1.4' }}>
                  <div style={{ fontWeight: '600' }}>Carton of 12 bottles</div>
                  <div>$5.33 per bottle</div>
                </div>
              )}
              {product.id === 'sony-upp-110hg' && (
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', lineHeight: '1.4' }}>
                  <div style={{ fontWeight: '600' }}>Box of 10 rolls</div>
                  <div>$10.00 per roll</div>
                </div>
              )}
              {product.id === 'us-gel-5l' && (
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', lineHeight: '1.4' }}>
                  <div style={{ fontWeight: '600' }}>Box of 4 (4 × 5L)</div>
                  <div>$47.75 per 5L · 5+ boxes: 10% off – $171.90</div>
                </div>
              )}
              {product.id === 'med-warming-cabinet' && (
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', lineHeight: '1.4' }}>
                  5+ units: 10% off – $2,249.10
                </div>
              )}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
            <button 
              className="product-card__action"
              style={{ 
                background: isQuoteAdded ? 'var(--color-success-bg, #dcfce7)' : 'transparent', 
                border: isQuoteAdded ? '1px solid var(--color-success, #16a34a)' : '1px solid var(--color-primary-container, #2d5a88)', 
                cursor: 'pointer', 
                fontFamily: 'inherit', 
                fontSize: '0.9rem', 
                color: isQuoteAdded ? 'var(--color-success, #16a34a)' : 'var(--color-primary-container, #2d5a88)', 
                display: 'flex', 
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px 12px',
                borderRadius: '4px',
                fontWeight: '600',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease-in-out'
              }}
              onClick={(e) => {
                e.preventDefault();
                addToQuote(product, 1);
                setIsQuoteAdded(true);
                setTimeout(() => setIsQuoteAdded(false), 2000);
              }}
            >
              {isQuoteAdded ? 'Added ✓' : 'Quote'}
            </button>
            {product.price > 0 ? (
              <button 
                className="product-card__action product-card__add-btn"
                style={{ 
                  background: 'var(--color-primary-container, #2d5a88)', 
                  border: 'none', 
                  cursor: 'pointer', 
                  fontFamily: 'inherit', 
                  fontSize: '0.9rem', 
                  color: 'var(--color-on-primary, #ffffff)', 
                  display: 'flex', 
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '6px 12px',
                  borderRadius: '4px',
                  fontWeight: '600',
                  whiteSpace: 'nowrap',
                  gap: '6px'
                }}
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal(true);
                }}
              >
                Add to Cart <ShoppingCart size={16} />
              </button>
            ) : (
              <Link
                to={`/request-quote?product=${encodeURIComponent(product.name)}&qty=1`}
                className="product-card__action product-card__add-btn"
                style={{
                  background: 'var(--color-primary-container, #2d5a88)',
                  border: 'none',
                  fontFamily: 'inherit',
                  fontSize: '0.9rem',
                  color: 'var(--color-on-primary, #ffffff)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '6px 12px',
                  borderRadius: '4px',
                  fontWeight: '600',
                  whiteSpace: 'nowrap',
                  textDecoration: 'none'
                }}
              >
                Enquire for Pricing
              </Link>
            )}
          </div>
        </div>

      <QuickViewModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        product={product} 
      />
    </div>
  );
}
