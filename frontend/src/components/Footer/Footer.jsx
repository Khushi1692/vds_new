import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import logoImg from '../../assets/logo.webp';
import './Footer.css';

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={props.style}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={props.style}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const WhatsappIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={props.style}
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const FacebookIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={props.style}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main container">
        <div className="footer__brand">
          <Link to="/" className="footer__logo" aria-label="Victoria Diagnostic Supplies Home">
            <img src={logoImg} alt="Victoria Diagnostic Supplies" className="footer__logo-img" />
            <div className="footer__brand-text">
              <span className="footer__brand-title">VICTORIA DIAGNOSTIC SUPPLIES</span>
              <span className="footer__brand-subtitle">AUSTRALIA</span>
            </div>
          </Link>
          <p className="footer__tagline">
            Victoria Diagnostic Supplies acknowledge the Traditional Owners of Country throughout Australia and recognise their continuing connection to land, waters and community. We pay our respect to them and their cultures and to Elders past and present.
          </p>
          <div className="footer__social">
            <a
              href="https://www.linkedin.com/company/victoria-diagnostic-supplies-pty-ltd/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="LinkedIn"
            >
              <LinkedinIcon style={{ width: 16, height: 16 }} />
            </a>
            <a
              href="https://www.instagram.com/victoria_diagnostic_supplies?cplk=MTV4OXY2bW5qajMzeg%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="Instagram"
            >
              <InstagramIcon style={{ width: 16, height: 16 }} />
            </a>
            <a
              href="https://www.facebook.com/share/16MVeFJgTSq/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="Facebook"
            >
              <FacebookIcon style={{ width: 16, height: 16 }} />
            </a>
            <a
              href="https://wa.me/61422228496"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="WhatsApp"
            >
              <WhatsappIcon style={{ width: 16, height: 16 }} />
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h5 className="footer__col-title">PROCUREMENT AND TENDERS</h5>
          <ul className="footer__list">
            <li><Link to="/delivery-supply-continuity-guide">Delivery &amp; Supply Continuity Guide</Link></li>
            <li><Link to="/healthcare-supply-capability-statement">Healthcare Supply Capability Statement</Link></li>
            <li><Link to="/product-quality-complaints-and-recalls-policy">Product Quality &amp; Recall Policy</Link></li>
            <li><Link to="/supplier-code-and-ethical-sourcing-policy">Supplier Code &amp; Ethical Sourcing</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h5 className="footer__col-title">COMPANY</h5>
          <ul className="footer__list">
            <li><Link to="/about">About VDS</Link></li>
            <li><Link to="/why-vds">Why VDS</Link></li>
            <li><Link to="/quality">Quality &amp; ARTG</Link></li>
            <li><Link to="/procurement">Smart procurement</Link></li>
            <li><Link to="/insights">Insights</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h5 className="footer__col-title">GET IN TOUCH</h5>
          <ul className="footer__list">
            <li><Link to="/request-quote">Contact &amp; quotes</Link></li>
            <li><Link to="/support">Ordering &amp; delivery</Link></li>
            <li><Link to="/account">Trade account</Link></li>
          </ul>
          <ul className="footer__list footer__list--contact">
            <li>
              <Phone size={14} />
              <a href="tel:0422228496" className="footer__contact-mono">0422 228 496</a>
            </li>
            <li>
              <Mail size={14} />
              <a href="mailto:info@vdsupplies.com.au" className="footer__contact-mono">info@vdsupplies.com.au</a>
            </li>
            <li className="footer__contact-address">
              <MapPin size={14} />
              <span>16 Welsh Cres, Clyde North VIC 3978</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© 2026 Victoria Diagnostic Supplies Pty Ltd · Melbourne, Victoria · Australian owned</p>
          <div className="footer__bottom-links">
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
