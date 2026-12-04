import { Link } from 'react-router-dom';
import { POLICIES_DATA, PROCUREMENT_POLICY_LINKS } from './policiesData';
import './PolicyPage.css';

function CalloutBox({ heading, text, showContact, variant }) {
  return (
    <div className={`policy-callout ${variant === 'neutral' ? 'policy-callout--neutral' : ''}`}>
      <h4>{heading}</h4>
      <p>{text}</p>
      {showContact && (
        <div className="policy-callout-contact">
          <a href="tel:0422228496">0422 228 496</a>
          <span className="policy-callout-divider">|</span>
          <a href="mailto:info@vdsupplies.com.au">info@vdsupplies.com.au</a>
        </div>
      )}
    </div>
  );
}

function renderBlock(block, idx) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={idx} className="policy-paragraph">
          {block.text}
        </p>
      );

    case 'subheading':
      return (
        <h3 key={idx} className="policy-subheading">
          {block.text}
        </h3>
      );

    case 'table':
      return (
        <div key={idx} className="policy-table-wrap">
          <table className="policy-table">
            <thead>
              <tr>
                {block.headers.map((header, hIdx) => (
                  <th key={hIdx}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'numbered':
    case 'subitems':
      return (
        <div key={idx} className="policy-subitems">
          {block.items.map((item, iIdx) => (
            <div key={iIdx} className="policy-subitem">
              <h4>{item.heading}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      );

    case 'list':
      return (
        <ul key={idx} className="policy-list">
          {block.items.map((item, iIdx) => (
            <li key={iIdx}>{item}</li>
          ))}
        </ul>
      );

    case 'callout':
      return (
        <CalloutBox
          key={idx}
          heading={block.heading}
          text={block.text}
          showContact={block.showContact}
          variant={block.variant}
        />
      );

    default:
      return null;
  }
}

export default function PolicyPage({ policyKey }) {
  const policy = POLICIES_DATA[policyKey];
  if (!policy) return null;

  return (
    <main className="policy-page">
      <header className="policy-hero">
        <div className="container">
          <div className="crumbs">
            <Link to="/">Home</Link>
            {policyKey !== 'privacy-policy' && (
              <>
                <span>/</span>
                <Link to="/procurement">Procurement &amp; Tenders</Link>
              </>
            )}
            <span>/</span>
            <span>{policy.title}</span>
          </div>
          <span className="policy-badge">{policy.badge}</span>
          <h1 className="policy-title">{policy.title}</h1>
          <p className="policy-lead">{policy.lead}</p>
          <div className="policy-meta">
            <span><strong>Entity:</strong> Victoria Diagnostic Supplies Pty Ltd</span>
            <span><strong>Document:</strong> {policy.version}</span>
            <span><strong>Website:</strong> vdsupplies.com.au</span>
          </div>
        </div>
      </header>

      <div className="container policy-content-wrapper">
        {/* Sticky Sidebar: Sections & Related Policies */}
        <aside className="policy-sidebar" aria-label="Document navigation">
          <div className="policy-sidebar-card policy-sidebar-card--sections">
            <div className="policy-sidebar-title">On This Page</div>
            <nav className="policy-sidebar-nav">
              {policy.sections.map((sec) => (
                <a key={sec.id} href={`#${sec.id}`}>
                  {sec.title}
                </a>
              ))}
            </nav>
          </div>

          <div className="policy-sidebar-card">
            <div className="policy-sidebar-title">Procurement &amp; Tenders</div>
            <nav className="policy-sidebar-nav">
              {PROCUREMENT_POLICY_LINKS.map((link) => (
                <Link
                  key={link.key}
                  to={link.to}
                  className={link.key === policyKey ? 'is-active' : ''}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/terms">Terms &amp; Conditions</Link>
              <Link to="/privacy-policy" className={policyKey === 'privacy-policy' ? 'is-active' : ''}>
                Privacy Policy
              </Link>
            </nav>
          </div>
        </aside>

        {/* Main Policy Document Body */}
        <article className="policy-body">
          {policy.topCallout && (
            <CalloutBox
              heading={policy.topCallout.heading}
              text={policy.topCallout.text}
              showContact={policy.topCallout.showContact}
              variant={policy.topCallout.variant}
            />
          )}

          {policy.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="policy-section">
              <h2 className="policy-section-title">{sec.title}</h2>
              {sec.blocks.map((block, idx) => renderBlock(block, idx))}
            </section>
          ))}

          <div className="policy-doc-footer">
            <span>Victoria Diagnostic Supplies Pty Ltd · vdsupplies.com.au</span>
            <span>{policy.badge} · {policy.version}</span>
          </div>
        </article>
      </div>
    </main>
  );
}
