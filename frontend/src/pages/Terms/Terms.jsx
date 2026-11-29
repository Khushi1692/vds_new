import { Link } from 'react-router-dom';
import './Terms.css';

const SECTIONS = [
  { id: 'sec-1', num: '1', title: 'Introduction and scope' },
  { id: 'sec-2', num: '2', title: 'Applicable legislation' },
  { id: 'sec-3', num: '3', title: 'Product information and specifications' },
  { id: 'sec-4', num: '4', title: 'Medical devices and regulatory compliance' },
  { id: 'sec-5', num: '5', title: 'Clinical use and professional responsibility' },
  { id: 'sec-6', num: '6', title: 'Quotations and pricing' },
  { id: 'sec-7', num: '7', title: 'Orders and acceptance' },
  { id: 'sec-8', num: '8', title: 'Payment terms and credit accounts' },
  { id: 'sec-9', num: '9', title: 'Retention of title and security interests' },
  { id: 'sec-10', num: '10', title: 'Shipping and delivery' },
  { id: 'sec-11', num: '11', title: 'After-hours and urgent delivery services' },
  { id: 'sec-12', num: '12', title: 'Transfer of risk' },
  { id: 'sec-13', num: '13', title: 'Inspection and reporting of discrepancies' },
  { id: 'sec-14', num: '14', title: 'Special orders and imported equipment' },
  { id: 'sec-15', num: '15', title: 'Returns and refunds' },
  { id: 'sec-16', num: '16', title: 'Product warranties' },
  { id: 'sec-17', num: '17', title: 'Australian Consumer Law guarantees' },
  { id: 'sec-18', num: '18', title: 'Installation, servicing and maintenance' },
  { id: 'sec-19', num: '19', title: 'Product safety, recalls and adverse events' },
  { id: 'sec-20', num: '20', title: 'Storage, handling and infection control' },
  { id: 'sec-21', num: '21', title: 'International manufacturers and supply chain' },
  { id: 'sec-22', num: '22', title: 'Limitation of liability' },
  { id: 'sec-23', num: '23', title: 'Intellectual property' },
  { id: 'sec-24', num: '24', title: 'Website use and availability' },
  { id: 'sec-25', num: '25', title: 'Privacy and confidentiality' },
  { id: 'sec-26', num: '26', title: 'Third-party websites and software' },
  { id: 'sec-27', num: '27', title: 'Force majeure' },
  { id: 'sec-28', num: '28', title: 'Suspension and termination' },
  { id: 'sec-29', num: '29', title: 'Complaints and dispute resolution' },
  { id: 'sec-30', num: '30', title: 'Governing law and jurisdiction' },
  { id: 'sec-31', num: '31', title: 'Amendments to these Terms' },
  { id: 'sec-32', num: '32', title: 'Severability' },
  { id: 'sec-33', num: '33', title: 'Contact information' },
];

export default function Terms() {
  return (
    <main className="terms-page">
      <header className="terms-hero">
        <div className="container">
          <div className="crumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Terms and Conditions</span>
          </div>
          <span className="terms-header-badge">Legal Documentation</span>
          <h1 className="terms-title">Terms and Conditions</h1>
          <div className="terms-meta">
            <span><strong>Entity:</strong> Victoria Diagnostic Supplies Pty Ltd</span>
            <span><strong>Jurisdiction:</strong> Victoria, Australia</span>
            <span><strong>Website:</strong> www.vdsupplies.com.au</span>
          </div>
        </div>
      </header>

      <div className="container terms-content-wrapper">
        {/* Sticky Table of Contents */}
        <aside className="terms-sidebar" aria-label="Table of contents">
          <div className="terms-sidebar-title">Quick Navigation</div>
          <nav className="terms-sidebar-nav">
            {SECTIONS.map((sec) => (
              <a key={sec.id} href={`#${sec.id}`} title={`${sec.num}. ${sec.title}`}>
                {sec.num}. {sec.title}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Terms Document Body */}
        <article className="terms-body">
          <div className="terms-notice-card">
            <strong>Important Notice:</strong> These Terms and Conditions govern the use of the Victoria Diagnostic Supplies Pty Ltd (&quot;VDS&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;) website and the purchase, supply, distribution and delivery of products and services provided by VDS across Australia.
          </div>

          {/* Section 1 */}
          <section id="sec-1" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">1.</span> Introduction and scope</h2>
            <p>
              These Terms and Conditions govern the use of the Victoria Diagnostic Supplies Pty Ltd (&quot;VDS&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;) website and the purchase, supply, distribution and delivery of products and services provided by VDS.
            </p>
            <p>
              VDS is an Australian-owned business specialising in the importation, distribution and supply of medical consumables, diagnostic imaging equipment, clinical devices, healthcare accessories and related products.
            </p>
            <p>These Terms apply to customers including, but not limited to:</p>
            <ul className="terms-list">
              <li>Radiology and diagnostic imaging centres.</li>
              <li>Hospitals and healthcare facilities.</li>
              <li>General practices and medical clinics.</li>
              <li>Allied health professionals.</li>
              <li>Healthcare organisations.</li>
              <li>Wholesalers, distributors and resellers.</li>
              <li>Individual purchasers.</li>
            </ul>
            <p>
              By accessing our website, you agree to the applicable website-use provisions. By placing an order after being provided with these Terms and accepting them, you agree to the applicable conditions of sale and supply.
            </p>
          </section>

          {/* Section 2 */}
          <section id="sec-2" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">2.</span> Applicable legislation</h2>
            <p>
              VDS operates in accordance with applicable Australian legislation and regulatory requirements, including, where relevant:
            </p>
            <ul className="terms-list">
              <li>Competition and Consumer Act 2010 (Cth).</li>
              <li>Australian Consumer Law (ACL).</li>
              <li>Therapeutic Goods Act 1989 (Cth).</li>
              <li>Therapeutic Goods (Medical Devices) Regulations 2002 (Cth).</li>
              <li>Therapeutic Goods Advertising Code.</li>
              <li>Privacy Act 1988 (Cth).</li>
              <li>Health Records Act 2001 (Vic).</li>
              <li>Personal Property Securities Act 2009 (Cth).</li>
              <li>Customs Act 1901 (Cth).</li>
              <li>Biosecurity Act 2015 (Cth).</li>
              <li>Electronic Transactions (Victoria) Act 2000.</li>
              <li>Goods Act 1958 (Vic).</li>
              <li>A New Tax System (Goods and Services Tax) Act 1999 (Cth).</li>
            </ul>
            <p>
              Nothing in these Terms excludes, restricts or modifies any statutory right, guarantee, obligation or remedy that cannot lawfully be excluded.
            </p>
          </section>

          {/* Section 3 */}
          <section id="sec-3" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">3.</span> Product information and specifications</h2>
            <p>
              VDS takes reasonable care to ensure that product descriptions, technical specifications, images, videos, brochures and supporting documentation are accurate.
            </p>
            <p>
              Product images may be illustrative, and minor variations in packaging, colour or appearance may occur, provided such variations do not materially affect the agreed specifications, quality, safety, performance or intended purpose.
            </p>
            <p>
              VDS will not knowingly substitute a materially different product without obtaining customer approval.
            </p>
            <p>
              Customers are encouraged to confirm critical technical specifications, dimensions, compatibility and intended applications before placing an order.
            </p>
          </section>

          {/* Section 4 */}
          <section id="sec-4" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">4.</span> Medical devices and regulatory compliance</h2>
            <p>
              Where required by Australian law, medical devices and therapeutic goods supplied by VDS must be appropriately included in the Australian Register of Therapeutic Goods (ARTG), unless a lawful exemption, exclusion or other authorisation applies.
            </p>
            <p>
              VDS will comply with applicable obligations arising from its role as an importer, distributor or Australian sponsor.
            </p>
            <p>
              Overseas certifications, including CE marking, FDA authorisation and ISO certification, do not independently constitute Australian regulatory authorisation.
            </p>
            <p>
              Customers must not modify, relabel, repackage, redistribute or promote regulated products in a manner that contravenes applicable legislation.
            </p>
          </section>

          {/* Section 5 */}
          <section id="sec-5" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">5.</span> Clinical use and professional responsibility</h2>
            <p>Medical and diagnostic equipment supplied by VDS must be used in accordance with:</p>
            <ul className="terms-list">
              <li>The manufacturer&apos;s instructions for use.</li>
              <li>The device&apos;s intended purpose.</li>
              <li>Applicable clinical guidelines.</li>
              <li>Infection prevention and control requirements.</li>
              <li>Relevant professional qualifications and training.</li>
              <li>Applicable workplace health and safety requirements.</li>
            </ul>
            <p>
              Product information provided through our website, brochures or demonstrations is not a substitute for independent clinical judgement.
            </p>
            <p>
              Where products incorporate artificial intelligence, automated measurements, diagnostic assistance or image enhancement, such functions must be used within their authorised intended purpose and must not replace professional clinical judgement.
            </p>
            <p>
              VDS remains responsible for its own representations, product obligations and any liability imposed by law.
            </p>
          </section>

          {/* Section 6 */}
          <section id="sec-6" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">6.</span> Quotations and pricing</h2>
            <p>Unless otherwise specified, all prices are expressed in Australian dollars (AUD).</p>
            <p>Applicable GST, freight, installation, training and other charges will be disclosed before an order is accepted.</p>
            <p>Quotations remain valid for the period specified within the quotation.</p>
            <p>
              Prices for unaccepted quotations may change due to exchange rate fluctuations, manufacturer pricing, freight costs, customs duties or other supply chain factors.
            </p>
            <p>
              Once an order has been accepted, the agreed price will not be changed without the customer&apos;s agreement or another lawful contractual basis.
            </p>
          </section>

          {/* Section 7 */}
          <section id="sec-7" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">7.</span> Orders and acceptance</h2>
            <p>An order constitutes an offer to purchase products or services from VDS.</p>
            <p>
              An order becomes binding when VDS confirms acceptance in writing, electronically or through another agreed method.
            </p>
            <p>
              VDS may decline an order before acceptance due to stock availability, regulatory restrictions, credit concerns, pricing errors or other legitimate commercial reasons.
            </p>
            <p>Where an order cannot be accepted, any payment received for that order will be refunded.</p>
          </section>

          {/* Section 8 */}
          <section id="sec-8" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">8.</span> Payment terms and credit accounts</h2>
            <p>
              Payment must be made in accordance with the terms specified in the relevant quotation, invoice or approved credit agreement.
            </p>
            <p>
              VDS may require advance payment, a deposit or full payment before dispatch, particularly for imported equipment, customised products and special orders.
            </p>
            <p>Where payment becomes overdue, VDS may, subject to applicable law:</p>
            <ul className="terms-list">
              <li>Issue payment reminders.</li>
              <li>Suspend further credit facilities.</li>
              <li>Suspend future deliveries following reasonable notice.</li>
              <li>Recover reasonable and lawful debt recovery costs where expressly agreed.</li>
              <li>Pursue outstanding amounts through lawful recovery procedures.</li>
            </ul>
            <p>
              Customers must promptly notify VDS of any genuine invoice dispute. Undisputed amounts remain payable in accordance with the agreed payment terms.
            </p>
          </section>

          {/* Section 9 */}
          <section id="sec-9" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">9.</span> Retention of title and security interests</h2>
            <p>
              Ownership of goods supplied by VDS remains with VDS until full payment for those goods has been received in cleared funds.
            </p>
            <p>
              Where applicable, the retention of title arrangement creates a security interest under the Personal Property Securities Act 2009.
            </p>
            <p>
              The customer agrees to provide information reasonably necessary for VDS to register and maintain that security interest on the Personal Property Securities Register (PPSR).
            </p>
            <p>
              Any enforcement or recovery of unpaid goods will be undertaken in accordance with applicable legislation and lawful procedures.
            </p>
          </section>

          {/* Section 10 */}
          <section id="sec-10" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">10.</span> Shipping and delivery</h2>
            <p>
              VDS provides delivery services subject to stock availability, delivery location, transport capacity and agreed service arrangements.
            </p>
            <p>Estimated delivery dates are provided in good faith but are not guaranteed unless expressly agreed.</p>
            <p>Delivery delays may arise from:</p>
            <ul className="terms-list">
              <li>International shipping disruptions.</li>
              <li>Customs or biosecurity inspections.</li>
              <li>Manufacturer production delays.</li>
              <li>Courier disruptions.</li>
              <li>Severe weather conditions.</li>
              <li>Regulatory restrictions.</li>
              <li>Other circumstances reasonably beyond VDS&apos;s control.</li>
            </ul>
            <p>VDS will take reasonable steps to minimise delays and communicate material changes to customers.</p>
            <p>
              Where VDS cannot fulfil an order within an agreed or reasonable timeframe, customers retain their applicable contractual and statutory remedies.
            </p>
          </section>

          {/* Section 11 */}
          <section id="sec-11" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">11.</span> After-hours and urgent delivery services</h2>
            <p>
              VDS may provide urgent, evening, weekend and public holiday delivery services to support healthcare operations and continuity of supply.
            </p>
            <p>Such services are subject to stock availability, location, personnel availability and transport conditions.</p>
            <p>Additional delivery charges, where applicable, will be communicated and agreed before dispatch.</p>
            <p>After-hours delivery services do not constitute a medical emergency response service.</p>
          </section>

          {/* Section 12 */}
          <section id="sec-12" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">12.</span> Transfer of risk</h2>
            <p>
              Unless otherwise agreed in writing, risk of accidental loss or damage passes to the customer upon delivery to the agreed delivery location.
            </p>
            <p>
              Where the customer independently arranges collection or transport, risk may pass upon lawful handover to the customer or their nominated carrier.
            </p>
            <p>
              Transfer of risk does not remove VDS&apos;s responsibility for defective goods, inadequate packaging, non-conforming products or other obligations imposed by law.
            </p>
          </section>

          {/* Section 13 */}
          <section id="sec-13" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">13.</span> Inspection and reporting of discrepancies</h2>
            <p>Customers should inspect delivered goods as soon as reasonably practicable.</p>
            <p>
              Customers are requested to report visible damage, incorrect quantities, missing items or incorrect products within seven business days of delivery.
            </p>
            <p>Where reasonably available, customers should provide:</p>
            <ul className="terms-list">
              <li>Invoice or order number.</li>
              <li>Product identification.</li>
              <li>Batch, lot or serial number.</li>
              <li>Photographs of the product and packaging.</li>
              <li>Details of the discrepancy.</li>
            </ul>
            <p>
              This reporting period assists investigation and does not limit statutory rights relating to latent defects, consumer guarantees or other lawful remedies.
            </p>
          </section>

          {/* Section 14 */}
          <section id="sec-14" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">14.</span> Special orders and imported equipment</h2>
            <p>
              Products specifically imported, manufactured, customised or ordered for an individual customer may require a deposit or advance payment.
            </p>
            <p>
              Where a customer requests cancellation after VDS has incurred non-recoverable procurement costs, VDS may retain or recover reasonable costs directly attributable to that cancellation, provided those conditions were disclosed and agreed before purchase.
            </p>
            <p>VDS will take reasonable steps to minimise such costs.</p>
            <p>
              This provision does not restrict cancellation, refund or other rights arising from defective products, non-delivery, material non-conformity or applicable legislation.
            </p>
          </section>

          {/* Section 15 */}
          <section id="sec-15" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">15.</span> Returns and refunds</h2>
            <p>VDS complies with the Australian Consumer Law and other applicable legislation.</p>
            <p>
              Customers may be entitled to a repair, replacement, refund or compensation where goods or services fail to meet applicable consumer guarantees.
            </p>
            <p>Change-of-mind returns are subject to prior approval.</p>
            <p>For change-of-mind returns, VDS may decline to accept:</p>
            <ul className="terms-list">
              <li>Opened sterile products.</li>
              <li>Used or contaminated medical consumables.</li>
              <li>Products with compromised protective packaging.</li>
              <li>Temperature-sensitive products with unverified storage conditions.</li>
              <li>Customised or specially imported products.</li>
              <li>Products that cannot safely or lawfully be resold.</li>
            </ul>
            <p>These restrictions do not apply where a customer is entitled to a statutory remedy.</p>
            <p>
              Any reasonable return freight or restocking charges for discretionary returns will be disclosed before the return is approved.
            </p>
          </section>

          {/* Section 16 */}
          <section id="sec-16" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">16.</span> Product warranties</h2>
            <p>
              Applicable manufacturer or VDS warranty periods will be communicated through the relevant quotation, product documentation or warranty statement.
            </p>
            <p>
              Subject to applicable law and the specific warranty conditions, voluntary warranty coverage may exclude damage caused by:
            </p>
            <ul className="terms-list">
              <li>Misuse or negligence.</li>
              <li>Accidental or external physical damage.</li>
              <li>Improper installation by unauthorised third parties.</li>
              <li>Unauthorised modification or repair.</li>
              <li>Incorrect cleaning or disinfection procedures.</li>
              <li>Unsuitable electrical supply.</li>
              <li>Failure to follow required maintenance instructions.</li>
              <li>Normal wear and tear.</li>
            </ul>
            <p>
              Such exclusions apply only to the extent permitted by law and do not remove rights under the Australian Consumer Law.
            </p>
            <p>
              The expiry of a manufacturer or voluntary warranty does not necessarily terminate a customer&apos;s statutory rights.
            </p>
          </section>

          {/* Section 17 */}
          <section id="sec-17" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">17.</span> Australian Consumer Law guarantees</h2>
            <p>
              Where applicable, goods supplied by VDS come with guarantees that cannot be excluded under the Australian Consumer Law.
            </p>
            <p>
              Customers are entitled to a replacement or refund for a major failure and compensation for any other reasonably foreseeable loss or damage.
            </p>
            <p>
              Customers are also entitled to have goods repaired or replaced if the goods fail to be of acceptable quality and the failure does not amount to a major failure.
            </p>
            <p>
              Where applicable, services are also subject to statutory consumer guarantees and associated remedies.
            </p>
            <p>These rights apply independently of any additional warranty offered by VDS or a manufacturer.</p>
          </section>

          {/* Section 18 */}
          <section id="sec-18" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">18.</span> Installation, servicing and maintenance</h2>
            <p>
              Where installation, configuration, training or maintenance services are included in an order, the scope of those services will be specified in writing.
            </p>
            <p>
              Customers are responsible for providing appropriate site access, suitable infrastructure, electrical connections, network access and environmental conditions as reasonably required.
            </p>
            <p>
              Equipment must be serviced, calibrated, maintained and operated in accordance with applicable manufacturer instructions and regulatory requirements.
            </p>
            <p>VDS will perform any services it agrees to provide with due care and skill.</p>
          </section>

          {/* Section 19 */}
          <section id="sec-19" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">19.</span> Product safety, recalls and adverse events</h2>
            <p>
              VDS is committed to maintaining product safety and complying with applicable post-market surveillance obligations.
            </p>
            <p>
              Where a product is subject to a recall, safety alert, corrective action or regulatory restriction, VDS may contact affected customers and coordinate appropriate corrective measures.
            </p>
            <p>Customers are requested to:</p>
            <ul className="terms-list">
              <li>Promptly report suspected product defects and safety concerns.</li>
              <li>Retain relevant batch, lot and serial number information.</li>
              <li>Follow applicable recall and safety instructions.</li>
              <li>Cooperate reasonably with product investigations.</li>
              <li>Discontinue use where instructed for safety reasons.</li>
              <li>Maintain distribution records where legally required.</li>
            </ul>
            <p>VDS will fulfil its own applicable reporting, investigation and recall obligations.</p>
            <p>
              Nothing in these Terms prevents a customer or healthcare professional from independently reporting a safety concern to the Therapeutic Goods Administration or another relevant authority.
            </p>
          </section>

          {/* Section 20 */}
          <section id="sec-20" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">20.</span> Storage, handling and infection control</h2>
            <p>
              Customers must store and handle products in accordance with manufacturer instructions, expiry dates, temperature requirements and applicable infection control procedures.
            </p>
            <p>Single-use products must not be reused contrary to their intended purpose.</p>
            <p>Sterile products must not be used where protective packaging has been compromised.</p>
            <p>Customers must not use products beyond their expiry date where an expiry date applies.</p>
            <p>VDS remains responsible for appropriate storage and handling while goods are under its control.</p>
          </section>

          {/* Section 21 */}
          <section id="sec-21" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">21.</span> International manufacturers and supply chain</h2>
            <p>VDS sources products from Australian and international manufacturers.</p>
            <p>
              VDS may coordinate technical support, replacement parts, warranty investigations and corrective actions with relevant manufacturers.
            </p>
            <p>
              Manufacturer production delays, overseas holidays, international freight disruptions and customs requirements may affect procurement timeframes.
            </p>
            <p>
              VDS&apos;s relationship with overseas manufacturers does not remove or transfer any legal obligation owed by VDS to its Australian customers.
            </p>
          </section>

          {/* Section 22 */}
          <section id="sec-22" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">22.</span> Limitation of liability</h2>
            <p>
              Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited, including applicable consumer guarantees and liability arising from fraud or wilful misconduct.
            </p>
            <p>
              To the extent permitted by law, neither party will be responsible for remote or unforeseeable losses arising from a breach of these Terms.
            </p>
            <p>
              Where a loss is caused or contributed to by a party&apos;s negligence, misuse, unauthorised modification or failure to comply with applicable obligations, responsibility will be determined having regard to that party&apos;s contribution to the loss.
            </p>
            <p>Any limitation of liability remains subject to the Australian Consumer Law and other applicable legislation.</p>
          </section>

          {/* Section 23 */}
          <section id="sec-23" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">23.</span> Intellectual property</h2>
            <p>
              The VDS name, branding, logos, website designs, original marketing materials, photographs and other proprietary content are owned by or licensed to VDS.
            </p>
            <p>
              Users must not reproduce, commercially exploit, modify or distribute protected content without appropriate permission, except as permitted by law.
            </p>
            <p>Third-party trademarks and intellectual property remain the property of their respective owners.</p>
          </section>

          {/* Section 24 */}
          <section id="sec-24" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">24.</span> Website use and availability</h2>
            <p>Users must not:</p>
            <ul className="terms-list">
              <li>Use the website for unlawful or fraudulent purposes.</li>
              <li>Introduce malicious software.</li>
              <li>Attempt unauthorised access to VDS systems.</li>
              <li>Interfere with website security or functionality.</li>
              <li>Misrepresent their identity or affiliation with VDS.</li>
              <li>Submit misleading or fraudulent enquiries or orders.</li>
            </ul>
            <p>
              VDS takes reasonable steps to maintain website availability and security but does not guarantee uninterrupted access.
            </p>
          </section>

          {/* Section 25 */}
          <section id="sec-25" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">25.</span> Privacy and confidentiality</h2>
            <p>
              VDS will handle personal information in accordance with its Privacy Policy and applicable privacy legislation.
            </p>
            <p>Information may be used for legitimate purposes including:</p>
            <ul className="terms-list">
              <li>Processing orders and payments.</li>
              <li>Coordinating deliveries.</li>
              <li>Providing technical and warranty support.</li>
              <li>Managing customer accounts.</li>
              <li>Meeting regulatory obligations.</li>
              <li>Conducting product safety investigations.</li>
              <li>Communicating relevant business information where permitted.</li>
            </ul>
            <p>Customers should not submit identifiable patient information through general website enquiry forms.</p>
            <p>
              Where technical support requires clinical data, appropriate privacy, confidentiality and security arrangements must be established before such information is shared.
            </p>
          </section>

          {/* Section 26 */}
          <section id="sec-26" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">26.</span> Third-party websites and software</h2>
            <p>The VDS website may contain links to manufacturer websites, external resources or third-party services.</p>
            <p>Certain products may require third-party applications, software, cloud services or compatible devices.</p>
            <p>
              Applicable subscription requirements, licensing conditions and material compatibility limitations known to VDS will be disclosed where relevant to the purchase.
            </p>
            <p>
              VDS is not responsible for independently operated third-party services to the extent that their operation is outside VDS&apos;s reasonable control, without limiting any applicable statutory or contractual obligations.
            </p>
          </section>

          {/* Section 27 */}
          <section id="sec-27" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">27.</span> Force majeure</h2>
            <p>
              Neither party will be liable for delays or failure to perform obligations to the extent directly caused by circumstances reasonably beyond its control.
            </p>
            <p>
              Such circumstances may include natural disasters, government restrictions, war, pandemics, port closures, transport disruptions and widespread infrastructure failures.
            </p>
            <p>The affected party must take reasonable steps to notify the other party and minimise the impact.</p>
            <p>
              Where disruption materially prevents fulfilment of an order for an unreasonable period, either party may seek cancellation of the affected order and an appropriate settlement of amounts paid for goods or services not supplied, subject to applicable law.
            </p>
          </section>

          {/* Section 28 */}
          <section id="sec-28" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">28.</span> Suspension and termination</h2>
            <p>
              Either party may terminate an affected agreement where the other party commits a material breach and fails to remedy that breach within a reasonable period after receiving written notice.
            </p>
            <p>
              VDS may immediately suspend supply where necessary to comply with a legal requirement, regulatory direction or genuine product safety concern.
            </p>
            <p>
              Termination does not affect accrued payment obligations, statutory rights or provisions intended to survive termination.
            </p>
          </section>

          {/* Section 29 */}
          <section id="sec-29" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">29.</span> Complaints and dispute resolution</h2>
            <p>
              Customers are encouraged to contact VDS directly regarding product concerns, delivery issues, warranty claims or commercial disputes.
            </p>
            <p>Both parties agree to make reasonable efforts to resolve disputes through good-faith communication.</p>
            <p>
              Where a dispute cannot be resolved, the parties may consider mediation or another appropriate dispute resolution process.
            </p>
            <p>
              Nothing in these Terms restricts access to courts, tribunals, regulators or statutory complaint mechanisms.
            </p>
          </section>

          {/* Section 30 */}
          <section id="sec-30" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">30.</span> Governing law and jurisdiction</h2>
            <p>
              These Terms are governed by the laws of Victoria, Australia, and applicable Commonwealth legislation.
            </p>
            <p>
              The parties submit to the non-exclusive jurisdiction of the courts and tribunals of Victoria, without limiting any mandatory jurisdictional rights available under applicable law.
            </p>
          </section>

          {/* Section 31 */}
          <section id="sec-31" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">31.</span> Amendments to these Terms</h2>
            <p>
              VDS may update these Terms to reflect legislative changes, regulatory requirements, business operations or service developments.
            </p>
            <p>Updated Terms will apply prospectively from their stated effective date.</p>
            <p>
              Changes will not retrospectively alter an existing accepted order or agreement without mutual agreement or a lawful requirement.
            </p>
          </section>

          {/* Section 32 */}
          <section id="sec-32" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">32.</span> Severability</h2>
            <p>
              If any provision of these Terms is found to be unlawful, invalid or unenforceable, that provision will be severed or limited to the extent permitted by law.
            </p>
            <p>The remaining provisions will continue to operate where capable of doing so.</p>
          </section>

          {/* Section 33 */}
          <section id="sec-33" className="terms-section">
            <h2 className="terms-section-title"><span className="sec-num">33.</span> Contact information</h2>
            <p>
              For enquiries, complaints, product safety concerns, warranty assistance or matters relating to these Terms, please contact:
            </p>
            <div className="terms-contact-card">
              <h4>Victoria Diagnostic Supplies Pty Ltd</h4>
              <p><strong>Address:</strong> Clyde North, Victoria, Australia</p>
              <p><strong>Phone:</strong> <a href="tel:0422228496" style={{ color: '#1c4d80', textDecoration: 'none' }}>0422 228 496</a></p>
              <p><strong>Email:</strong> <a href="mailto:info@vdsupplies.com.au" style={{ color: '#1c4d80', textDecoration: 'none' }}>info@vdsupplies.com.au</a></p>
              <p><strong>Website:</strong> <a href="https://www.vdsupplies.com.au" target="_blank" rel="noopener noreferrer" style={{ color: '#1c4d80', textDecoration: 'none' }}>www.vdsupplies.com.au</a></p>
            </div>
            <p style={{ marginTop: '20px', fontSize: '13.5px', color: '#64748b' }}>
              &copy; {new Date().getFullYear()} Victoria Diagnostic Supplies Pty Ltd. All rights reserved.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

