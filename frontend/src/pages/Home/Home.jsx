import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Button from '../../components/Button/Button';
import ProductCard from '../../components/ProductCard/ProductCard';
import { fetchFeaturedProducts, fetchProducts } from '../../data/products';
import './Home.css';

import { INDS } from '../../data/industries';
const ART = {
  gel: '<path d="M44 46h32v52a6 6 0 0 1-6 6H50a6 6 0 0 1-6-6z"/><path d="M48 46l3-8h18l3 8"/><path d="M55 38l2-12h6l2 12"/><circle class="accf" cx="60" cy="18" r="3.2"/><path class="dim" d="M32 46v58M29 46h6M29 104h6"/><path class="acc" d="M48 70h24"/>',
  apron: '<path d="M40 32q20 8 40 0l6 14-4 56q-22 6-44 0l-4-56z"/><path d="M48 32q12-14 24 0"/><path class="acc" d="M37 66h46"/><path class="dim" d="M94 46v56M91 46h6M91 102h6"/>',
  uvc: '<rect x="30" y="20" width="60" height="84" rx="4"/><rect x="40" y="30" width="40" height="52" rx="2"/><path d="M60 36v28M55 64h10l-2 9h-6z"/><path class="acc" d="M46 34v44M74 34v44" stroke-dasharray="3 4"/><circle class="accf" cx="60" cy="94" r="3"/>',
  warmer: '<rect x="24" y="48" width="72" height="40" rx="4"/><rect x="34" y="60" width="40" height="14" rx="2"/><path d="M74 67h10M30 67h4"/><rect x="80" y="54" width="10" height="6" rx="1"/><path class="warm" d="M40 40q4-7 8 0t8 0t8 0t8 0"/><path class="dim" d="M24 96h72M24 93v6M96 93v6"/>',
  mri: '<circle cx="48" cy="86" r="18"/><circle cx="48" cy="86" r="3"/><circle cx="88" cy="98" r="6"/><path d="M38 34l10 38h38v20"/><path d="M48 72l-4-26"/><path d="M60 72V56h24"/><rect class="acc" x="78" y="22" width="22" height="16" rx="2"/><text x="81.5" y="34.5">MR</text>',
  couch: '<rect x="18" y="62" width="84" height="12" rx="3"/><path d="M22 62l12-22h22v22"/><path d="M28 74v22M92 74v22M24 86h72"/><circle class="accf" cx="28" cy="98" r="3"/><circle class="accf" cx="92" cy="98" r="3"/>',
  gown: '<path d="M42 28l12-6q6 7 12 0l12 6 14 18-10 6-4-6 2 58H40l2-58-4 6-10-6z"/><path d="M54 22v16q6 4 12 0V22"/><path class="acc" d="M46 62h28"/>',
  paper: '<rect x="30" y="24" width="60" height="30" rx="4"/><circle cx="60" cy="39" r="7"/><path d="M38 54v46h44V54"/><path class="acc" d="M42 82l6-10 5 16 6-22 5 18 5-8 5 6"/>'
};

const renderSVG = (key) => (
  <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ART[key] }} style={{ width: '100%', height: '100%' }} />
);

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeaturedProducts().then(setFeatured).catch(console.error);
    fetchProducts().then(setAllProducts).catch(console.error);
  }, []);

  const getCategoryLines = (catName, fallback) => {
    if (!allProducts || allProducts.length === 0) return fallback;
    const count = allProducts.filter(p => p.category?.toLowerCase() === catName.toLowerCase()).length;
    return `${count} line${count === 1 ? '' : 's'}`;
  };

  useEffect(() => {
    document.title = "VDS | Victoria Diagnostic Supplies — Medical Consumables & Radiology Equipment, Australia";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Medical consumables and radiology equipment supplied to Australian clinics, hospitals and imaging departments — with manufacturer relationships behind our products for anything more specific.'
      );
    }
  }, []);

  const canvasRef = useRef(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const full = true;
    const ctx = cv.getContext("2d");
    let W, H, dpr, dots = [];
    
    function rnd(s) {
      return () => {
        s = (s * 16807) % 2147483647;
        return s / 2147483647;
      };
    }
    
    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = cv.getBoundingClientRect();
      W = r.width;
      H = r.height;
      if (!W || !H) return;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const R = rnd(7);
      const ax = W / 2, ay = H * 0.06, rad = H * 0.9, half = 0.62, n = full ? 4200 : 2600;
      for (let k = 0; k < n; k++) {
        const a = (R() * 2 - 1) * half, rr = 0.08 + Math.sqrt(R()) * 0.92;
        let I = Math.pow(R(), 2.2);
        const x = ax + Math.sin(a) * rr * rad, y = ay + Math.cos(a) * rr * rad;
        if (rr < 0.16) I *= 1.7;
        const cx = 0.12, cy = 0.58, d = Math.hypot((a - cx) / 0.28, (rr - cy) / 0.14);
        if (d < 1) I *= 0.06;
        else if (d < 1.18) I = Math.min(1, I * 2.4 + 0.35);
        if (rr > cy + 0.12 && Math.abs(a - cx) < 0.22) I *= 1.5;
        const band = Math.abs(rr - (0.36 + 0.05 * Math.sin(a * 4)));
        if (band < 0.012) I = Math.min(1, I + 0.6);
        dots.push({ x, y, a, I, s: 0.6 + R() * 1.4 });
      }
    }
    
    build();
    let sweep = -0.62, dir = 1, last = performance.now();
    let animFrameId;
    
    function frame(now) {
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      if (!cv.isConnected) return;
      ctx.clearRect(0, 0, W, H);
      sweep += dir * dt * 0.5;
      if (sweep > 0.62) { sweep = 0.62; dir = -1; }
      if (sweep < -0.62) { sweep = -0.62; dir = 1; }
      for (const d of dots) {
        const lag = (sweep - d.a) * dir;
        let p = lag < 0 ? 0.25 : Math.max(0.25, 1 - lag * 0.9);
        const v = d.I * p;
        ctx.fillStyle = `rgba(${200 + 55 * v | 0},${210 + 45 * v | 0},${230 + 25 * v | 0},${Math.min(1, v * 0.95)})`;
        ctx.fillRect(d.x, d.y, d.s, d.s);
      }
      if (full) {
        const ax = W / 2, ay = H * 0.06, rad = H * 0.9;
        ctx.strokeStyle = "rgba(140,158,255,.55)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(ax + Math.sin(sweep) * rad, ay + Math.cos(sweep) * rad);
        ctx.stroke();
      }
      if (!reduced) animFrameId = requestAnimationFrame(frame);
    }
    
    animFrameId = requestAnimationFrame(frame);
    const ro = new ResizeObserver(() => {
      build();
      if (reduced) animFrameId = requestAnimationFrame(frame);
    });
    ro.observe(cv);
    
    return () => {
      cancelAnimationFrame(animFrameId);
      ro.disconnect();
    };
  }, []);

  return (
    <>
      <main className="home">


        {/* ── Hero Section ── */}
        <header className="home__hero">
          <div className="container">
            <div className="home__hero-inner">
            <div className="home__hero-content">
              <span className="section-badge" style={{ marginBottom: '16px', display: 'inline-block' }}>Direct importer · Medical consumables · Australia</span>
              <h1 className="home__hero-title">
                Diagnostic supplies, <br />
                <em style={{ fontStyle: 'normal', display: 'inline-block', background: 'linear-gradient(135deg, #ffffff 10%, #8fb3df 90%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>direct.</em>
              </h1>
              <p className="home__hero-subtitle">
               VDS imports radiology and clinical consumables straight from the manufacturer, holds the ARTG sponsorship , and supplies clinics across Australia. Put us next to your current supplier, line by line.
              </p>
              <div className="home__hero-actions">
                <Button as={Link} to="/request-quote" variant="primary" size="lg" iconRight={ArrowRight}>
                  Request a quote
                </Button>
                <Button as={Link} to="/products" variant="secondary" size="lg">
                  Browse Products
                </Button>
              </div>
              
              <form 
                className="hero-searchbar" 
                role="search" 
                onSubmit={async (e) => { 
                  e.preventDefault(); 
                  const q = document.getElementById('hq').value.trim();
                  if (!q) return;

                  try {
                    const allProds = await fetchProducts();
                    const exactMatch = allProds.find(p => 
                      p.name.toLowerCase() === q.toLowerCase() || 
                      p.sku.toLowerCase() === q.toLowerCase()
                    );
                    
                    if (exactMatch) {
                      navigate(`/product/${exactMatch.id}`);
                    } else {
                      navigate('/products?search=' + encodeURIComponent(q));
                    }
                  } catch (err) {
                    navigate('/products?search=' + encodeURIComponent(q));
                  }
                }}
              >
                <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6"/><path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6"/></svg>
                <label htmlFor="hq" className="sr-only">Search products</label>
                <input id="hq" type="text" placeholder="What do you need? Try “probe disinfection”" autoComplete="off" />
                <button type="submit" className="hero-search-btn">Search</button>
              </form>
            </div>

            {/* Premium 3D Disinfector Render Display */}
            <div className="home__hero-media">
              <div className="plate" role="img" aria-label="Animated ultrasound sector scan">
                <canvas ref={canvasRef} id="scan"></canvas>
                <div className="hud" aria-hidden="true">
                  <div className="hud-row">
                    <span>VDS · Direct supply<br /><span className="hud-dim">VIC</span></span>
                    <span style={{ textAlign: 'right' }}>Gain 62<br /><span className="hud-dim">Depth 14 cm</span></span>
                  </div>
                  <div className="hud-row" style={{ alignItems: 'flex-end' }}>
                    <span className="tag">Coupling gel · ARTG 530981</span>
                    <span className="hud-scale hud-dim"><span>0</span><span>5</span><span>10</span></span>
                  </div>
                </div>
              </div>
              </div>
            </div>

            <div className="home__hero-stats-banner">
              <div className="stat-item">
                <span className="stat-eyebrow">ARTG 530981</span>
                <strong>Coupling gel · VDS is sponsor</strong>
              </div>
              <div className="stat-item">
                <span className="stat-eyebrow">Direct import</span>
                <strong>Manufacturer → VDS → You</strong>
              </div>
              <div className="stat-item">
                <span className="stat-eyebrow">Nurse-founded</span>
                <strong>Clinical teams, hospitals & aged care</strong>
              </div>
              <div className="stat-item">
                <span className="stat-eyebrow">Australia-wide</span>
                <strong>Based in Melbourne, serving Australia.</strong>
              </div>
            </div>
          </div>
        </header>

        {/* ── Products (Categories) Section ── */}
        <section className="home__section featured-section">
          <div className="container">
            <div className="home__section-header">
              <div>
                <span className="section-badge">Products</span>
                <h2 className="home__section-title" style={{ marginBottom: 0 }}>What we supply</h2>
              </div>
              <Button as={Link} to="/products" variant="outline" size="sm" iconRight={ArrowRight}>
                {allProducts.length ? `All ${allProducts.length} product lines` : 'All product lines'}
              </Button>
            </div>

            <div className="home__categories-grid">
              {[
                { name: 'Ultrasound', defaultLines: '7 lines', desc: 'Gels, Gel Warmer, Sony Thermal Paper, Positioning Pad, Probe Disinfector & Medical Roll.', iconKey: 'gel' },
                { name: 'Xray', defaultLines: '2 lines', desc: 'X-Ray Lead Protective Gown & Mobile X-Ray Lead Screen.', iconKey: 'apron' },
                { name: 'MRI', defaultLines: '2 lines', desc: 'MR Safe Wheelchair & MR Safe Stretcher.', iconKey: 'mri' },
                { name: 'CT', defaultLines: '1 line', desc: 'Hospital Blanket & Fluid Warming Cabinet.', iconKey: 'warmer' },
                { name: 'Furniture', defaultLines: '2 lines', desc: 'Motorised Hi-Lo Examination Couch & Medical Trolley.', iconKey: 'couch' },
                { name: 'Consumables', defaultLines: '2 lines', desc: 'Disposable Patient Gowns & Examination Bedsheets.', iconKey: 'gown' },
                { name: 'Paper', defaultLines: '2 lines', desc: 'Tissue Paper & Clinical Facial Tissues.', iconKey: 'paper' }
              ].map((cat, idx) => {
                const linesCount = getCategoryLines(cat.name, cat.defaultLines);
                return (
                <Link to={`/products?cat=${encodeURIComponent(cat.name)}`} key={idx} style={{
                  padding: '1.4rem',
                  borderRight: '1px solid rgba(255,255,255,0.08)',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  display: 'grid',
                  gridTemplateColumns: '1fr 84px',
                  gap: '0.6rem 1rem',
                  alignItems: 'start',
                  textDecoration: 'none',
                  background: 'rgba(255, 255, 255, 0.012)',
                  transition: 'background 0.2s, border-color 0.2s',
                  position: 'relative'
                }} className="cat-card-hover">
                  <div style={{ gridColumn: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem', height: '100%' }}>
                    <span style={{ fontFamily: 'var(--font-family-mono)', fontSize: '0.75rem', color: 'var(--ink-soft)' }}>{linesCount}</span>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--ink)', margin: 0 }}>{cat.name}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)', flex: 1, margin: 0 }}>{cat.desc}</p>
                  </div>
                  <div className="cat-art-svg" style={{ gridColumn: 2, gridRow: '1 / 4', width: '84px', height: '84px', color: 'var(--cyan)' }}>
                    {renderSVG(cat.iconKey)}
                  </div>
                </Link>
                );
              })}
            </div>

            <p style={{ marginTop: '1.2rem', fontSize: '0.92rem', color: 'var(--ink-soft)' }}>
              Need something that isn't listed? We source from manufacturers, so <Link to="/request-quote?need=Product question" style={{ textDecoration: 'underline', color: 'var(--cyan)' }}>ask us</Link>.
            </p>
          </div>
        </section>

        {/* ── Ultrasound Probe Repair Showcase Section ── */}
        <section className="home__section probe-repair-section">
          <div className="container">
            <div className="home__section-header">
              <div>
                <span className="section-badge">Repair Service</span>
                <h2 className="home__section-title" style={{ marginBottom: 0 }}>Ultrasound probe repair</h2>
              </div>
              <Button as={Link} to="/probe-repair" variant="outline" size="sm" iconRight={ArrowRight}>
                How it works
              </Button>
            </div>

            <div className="probe-repair-card">
              <div className="probe-repair-card__content">
                <p className="probe-repair-card__lead">
                  Typical turnaround of <strong>2–3 weeks</strong>, with a warranty on every repair.
                  We collect directly from your clinic and deliver back to you — even after 5 pm.
                </p>

                <div className="probe-repair-card__stats">
                  <div className="probe-repair-stat">
                    <strong>2–3 weeks</strong>
                    <span>Estimated turnaround</span>
                  </div>
                  <div className="probe-repair-stat">
                    <strong>Warranty</strong>
                    <span>Included with every repair</span>
                  </div>
                  <div className="probe-repair-stat">
                    <strong>After 5 pm</strong>
                    <span>Clinic pickup &amp; delivery</span>
                  </div>
                </div>

                <div className="probe-repair-card__steps">
                  <div className="probe-repair-step-pill">
                    <span>01</span>
                    <strong>Collect</strong>
                  </div>
                  <div className="probe-repair-step-pill">
                    <span>02</span>
                    <strong>Assess</strong>
                  </div>
                  <div className="probe-repair-step-pill">
                    <span>03</span>
                    <strong>Approve</strong>
                  </div>
                  <div className="probe-repair-step-pill">
                    <span>04</span>
                    <strong>Return</strong>
                  </div>
                </div>

                <div className="probe-repair-card__actions">
                  <Button as={Link} to="/probe-repair" variant="primary" iconRight={ArrowRight}>
                    Explore probe repair
                  </Button>
                  <Button
                    as={Link}
                    to="/request-quote?product=Ultrasound%20Probe%20Repair"
                    variant="secondary"
                  >
                    Request a pickup
                  </Button>
                </div>
              </div>

              <Link to="/probe-repair" className="probe-repair-card__visual" aria-label="View Ultrasound Probe Repair service">
                <div className="probe-repair-visual-hud">
                  <span>VDS REPAIR LAB</span>
                  <span>PICKUP &amp; RETURN</span>
                </div>
                <svg viewBox="0 0 420 360" role="img" aria-label="Curved ultrasound probe repair illustration">
                  <defs>
                    <linearGradient id="home-prp-shell">
                      <stop stopColor="#7193af" />
                      <stop offset=".1" stopColor="#c6dae9" />
                      <stop offset=".32" stopColor="#ffffff" />
                      <stop offset=".65" stopColor="#e1edf8" />
                      <stop offset=".91" stopColor="#91aecb" />
                      <stop offset="1" stopColor="#516f95" />
                    </linearGradient>
                    <linearGradient id="home-prp-rubber">
                      <stop stopColor="#102640" />
                      <stop offset=".3" stopColor="#54708b" />
                      <stop offset=".75" stopColor="#263f5b" />
                      <stop offset="1" stopColor="#09172f" />
                    </linearGradient>
                  </defs>
                  <g fill="none" stroke="#8fb3df" strokeOpacity=".22">
                    <circle cx="210" cy="180" r="154" />
                    <circle cx="210" cy="180" r="120" />
                    <circle cx="210" cy="180" r="168" strokeDasharray="1 8" strokeWidth="4" />
                  </g>
                  <g transform="translate(208 188) rotate(34) scale(0.7)">
                    <path d="M0 -129 C-6 -246 118 -255 157 -348" fill="none" stroke="#829dbb" strokeWidth="17" />
                    <path d="M-3 -129 C-9 -246 115 -255 154 -348" fill="none" stroke="#d5e6f5" strokeWidth="8" />
                    <path d="M-12 -196 Q-18 -194 -19 -176 L-28 -103 H28 L19 -176 Q18 -194 12 -196Z" fill="url(#home-prp-shell)" />
                    <path d="M-22 -149H22M-23 -141H23M-24 -133H24M-25 -125H25" stroke="#708fad" strokeWidth="3" />
                    <path d="M-27 -115 Q-52 -107 -52 -70 L-49 48 Q-48 79 -92 121 Q-106 135 -96 155 Q0 120 96 155 Q106 135 92 121 Q48 79 49 48 L52 -70 Q52 -107 27 -115Z" fill="url(#home-prp-shell)" />
                    <path d="M-96 153 Q0 116 96 153 L88 176 Q0 143 -88 176Z" fill="url(#home-prp-rubber)" />
                    <path d="M-88 175 Q0 142 88 175 Q0 204 -88 175" fill="#7894ac" />
                    <path d="M-98 145 Q0 108 98 145" stroke="#8fb3df" strokeWidth="6" fill="none" />
                    <rect x="-13" y="-74" width="26" height="71" rx="13" fill="#94aec5" />
                    <rect x="-11" y="-72" width="22" height="67" rx="11" fill="#cdddea" />
                    <circle cy="-57" r="5" fill="#1c4d80" />
                    <text y="55" textAnchor="middle" fontFamily="Archivo, Arial, sans-serif" fontSize="17" fontWeight="bold" fontStyle="italic" fill="#3c6386">VDS</text>
                  </g>
                </svg>
                <div className="probe-repair-visual-footer">
                  <span>Curved · Linear · Phased Array · Endocavity</span>
                  <span>Warranty included ↗</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section id="customer-value" className="home__section switching-section">
          <div className="container">
            <div className="home__section-header">
              <div>
                <span className="section-badge">Why VDS</span>
                <h2 className="home__section-title" style={{ marginBottom: 0 }}>Three things that change what<br />you pay and who you deal with</h2>
              </div>
            </div>

            <div className="why-vds-pillars">
              {/* Step 1 */}
              <div className="why-vds-pillar">
                <span className="why-vds-eyebrow">FEWER HANDS</span>
                <h4>We import it ourselves</h4>
                <p>
                  Product comes from the manufacturer to us and then to you. No wholesaler in between taking a margin.
                </p>
              </div>

              {/* Step 2 */}
              <div className="why-vds-pillar">
                <span className="why-vds-eyebrow">ONE ACCOUNTABLE PARTY</span>
                <h4>We hold the sponsorship</h4>
                <p>
                  For lines we sponsor on the ARTG, regulatory questions and recalls come straight to us. The first, our coupling gel, is ARTG 530981.
                </p>
              </div>

              {/* Step 3 */}
              <div className="why-vds-pillar">
                <span className="why-vds-eyebrow">CLINICAL JUDGEMENT</span>
                <h4>Founded by a nurse</h4>
                <p>
                  VDS was started by healthcare professionals who led teams in clinical settings. We choose products the way a clinician would.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Industries Section ── */}
        <section className="home__section industries-section">
          <div className="container">
            <div className="home__section-header">
              <div>
                <span className="section-badge">Who we supply</span>
                <h2 className="home__section-title">Built for the people who keep clinics stocked</h2>
              </div>
            </div>

            <div className="inds-row">
              {INDS.map((ind) => (
                <div key={ind.code} className="ind-cell">
                  <span className="code">{ind.code}</span>
                  <div className="ind-body">
                    <h3>{ind.name}</h3>
                    <p>{ind.short}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* ── Price Check Section ── */}
        <section className="home__section price-check-section">
          <div className="container">
            <div className="price-check-card">
              <div className="price-check-left">
                <span className="price-check-eyebrow">Price check</span>
                <h2>Send us your last invoice.</h2>
                <p>We'll quote the same lines, in the same quantities, so you can compare without doing the legwork.</p>
                <div className="price-check-actions">
                  <Button as={Link} to="/request-quote?need=Price check" variant="primary" iconRight={ArrowRight}>Start a price check</Button>
                </div>
              </div>
              <div className="price-check-right">
                <div className="price-check-step">
                  <span className="step-number">01</span>
                  <div className="step-content">
                    <h4>Share what you buy now</h4>
                    <p>An invoice, a product list or a photo of the storeroom shelf.</p>
                  </div>
                </div>
                <div className="price-check-step">
                  <span className="step-number">02</span>
                  <div className="step-content">
                    <h4>We match it line by line</h4>
                    <p>Same product types and quantities, with the regulatory details attached.</p>
                  </div>
                </div>
                <div className="price-check-step">
                  <span className="step-number">03</span>
                  <div className="step-content">
                    <h4>You compare and decide</h4>
                    <p>No lock-in. Switch the lines that make sense.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>



      </main>
    </>
  );
}
