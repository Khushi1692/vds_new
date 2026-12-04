export const POLICIES_DATA = {
  'delivery-continuity': {
    slug: '/delivery-supply-continuity-guide',
    badge: 'Customer Service Guide',
    title: 'Delivery and supply continuity guide',
    version: 'v1.0',
    lead: 'Use this guide when arranging a routine order, requesting after-hours delivery or deciding how to cover a shortage. Call for time-sensitive enquiries.',
    sections: [
      {
        id: 'choose-the-service',
        title: 'Choose the service',
        blocks: [
          {
            type: 'table',
            headers: ['Request', 'How to arrange it'],
            rows: [
              [
                'Routine replenishment',
                'Email the order code, pack or carton quantity, purchase order reference, delivery address and receiving hours.'
              ],
              [
                'Urgent local delivery',
                'Call with the suburb, minimum quantity needed and latest useful arrival time. Evening and weekend requests depend on available stock, staff and transport.'
              ],
              [
                'Sourced or imported items',
                'Ask for a written lead time for the exact model and quantity. Production, freight, customs or carrier delays can affect the estimate.'
              ]
            ]
          }
        ]
      },
      {
        id: 'urgent-order-confirmed',
        title: 'How an urgent order is confirmed',
        blocks: [
          {
            type: 'numbered',
            items: [
              {
                heading: '1. Give us the handover details',
                text: 'Name the receiving person and provide their direct number, site entrance and any after-hours access instructions.'
              },
              {
                heading: '2. Agree on the delivery',
                text: 'VDS checks usable stock and transport, gives an estimated arrival window and discloses any freight or after-hours charge. Confirm the quantity, charge and delivery point before dispatch.'
              },
              {
                heading: '3. Receive and check the goods',
                text: 'Compare the delivery with the order and record any shortage or damage. Keep the packaging and delivery reference if there is a discrepancy.'
              }
            ]
          },
          {
            type: 'callout',
            heading: 'Urgent supply enquiries',
            text: 'For Melbourne’s south-east, call with the item, quantity, suburb and required arrival time.',
            showContact: true
          }
        ]
      },
      {
        id: 'backorders-disruptions',
        title: 'Backorders and disruptions',
        blocks: [
          {
            type: 'paragraph',
            text: 'If an accepted order is affected, VDS will contact the buyer’s nominated representative with the quantity available, the revised estimate if known and a time for the next update.'
          },
          {
            type: 'subheading',
            text: 'Options for the buyer'
          },
          {
            type: 'table',
            headers: ['Option', 'Decision to record'],
            rows: [
              [
                'Partial supply',
                'Take the available quantity and agree on the balance, timing and any additional freight before dispatch.'
              ],
              [
                'Later delivery',
                'Keep the original product on order. Agree on a review point if the manufacturer or carrier cannot give a reliable arrival date.'
              ],
              [
                'Proposed equivalent',
                'Review the proposed code, specification, pack size, intended use and price. VDS will obtain your approval before sending a materially different item.'
              ],
              [
                'No suitable option',
                'Escalate to the VDS Director to review cancellation, refund or another remedy under the order terms and applicable law.'
              ]
            ]
          }
        ]
      },
      {
        id: 'planning-repeat-orders',
        title: 'Planning repeat orders',
        blocks: [
          {
            type: 'paragraph',
            text: 'For items that affect the next patient list, tell us your usual consumption, the minimum quantity you need on hand and any products that cannot be substituted. Ask us to quote a replenishment schedule or agreed stockholding arrangement separately.'
          },
          {
            type: 'callout',
            variant: 'neutral',
            heading: 'Example request',
            text: '“We need two cartons of EDB-35 delivered to our imaging reception in Clyde North before tomorrow’s first list. One carton tonight would cover the first session. Please confirm what you can deliver and the freight charge.”'
          },
          {
            type: 'callout',
            heading: 'Follow up an open order',
            text: 'Quote the purchase order or VDS order reference. Ask for the updated quantity, delivery window and next contact time.',
            showContact: true
          }
        ]
      }
    ]
  },

  'capability-statement': {
    slug: '/healthcare-supply-capability-statement',
    badge: 'Healthcare Procurement',
    title: 'Healthcare supply capability statement',
    version: 'v1.0',
    lead: 'Victoria Diagnostic Supplies Pty Ltd is an Australian-owned importer and distributor based in Clyde North, Victoria. We supply radiology and diagnostic imaging centres, general practices and allied health clinics.',
    sections: [
      {
        id: 'what-we-supply',
        title: 'What we supply',
        blocks: [
          {
            type: 'table',
            headers: ['Product category', 'Examples'],
            rows: [
              [
                'Ultrasound room',
                'Non-sterile ultrasound transmission gel in 250 mL and 5 L sizes, and two-bottle gel warmers.'
              ],
              [
                'Examination room',
                'Disposable non-woven examination bed sheets and patient gowns, available by the carton.'
              ],
              [
                'Clinical paper supplies',
                'Perforated two-ply medical rolls, facial tissues and toilet paper.'
              ],
              [
                'Equipment enquiries',
                'Model-specific sourcing and quotations for imaging accessories and clinical equipment. Tell us the intended application and any essential specifications.'
              ]
            ]
          }
        ]
      },
      {
        id: 'local-after-hours-supply',
        title: 'Local and after-hours supply',
        blocks: [
          {
            type: 'paragraph',
            text: 'We hold selected consumables in Clyde North. Clinics in Melbourne’s south-east can contact us about evening or weekend delivery. We check the item, available quantity, destination and delivery window before accepting an urgent order. For other locations, ask us to confirm freight and lead time.'
          },
          {
            type: 'callout',
            heading: 'Procurement contact',
            text: 'Harsh Vaja, Founder and Director, is the contact for tenders, quotations and urgent stock enquiries.',
            showContact: true
          }
        ]
      },
      {
        id: 'quotations-tender-enquiries',
        title: 'Quotations and tender enquiries',
        blocks: [
          {
            type: 'paragraph',
            text: 'Send us your purchasing schedule or an itemised list. We can quote line by line so your team can compare the unit of measure, pack quantity, freight and lead time.'
          },
          {
            type: 'subheading',
            text: 'What to send'
          },
          {
            type: 'table',
            headers: ['Include', 'Details that help us quote'],
            rows: [
              [
                'Product schedule',
                'Current item code or description, mandatory dimensions or materials, preferred pack size and any permitted equivalents.'
              ],
              [
                'Demand and delivery',
                'Expected volume, frequency, delivery sites, access requirements and your required first delivery date.'
              ],
              [
                'Tender requirements',
                'Closing date, submission channel, evidence requested and the name of the person authorised to clarify requirements.'
              ]
            ]
          }
        ]
      },
      {
        id: 'what-to-expect-in-quote',
        title: 'What to expect in the quote',
        blocks: [
          {
            type: 'paragraph',
            text: 'Look for the VDS product description and order unit, quantity, price, GST treatment, freight and estimated lead time. For equipment, ask us to include the exact model, warranty terms, service arrangements and any setup costs. Product availability and agreed delivery terms are confirmed for each order.'
          },
          {
            type: 'callout',
            variant: 'neutral',
            heading: 'Recent radiology delivery',
            text: 'A radiology clinic needed supplies at short notice during heavy rain. VDS received the request and delivered the order to the clinic that day. For a similar request, call with the item, quantity, suburb and time it is needed.'
          },
          {
            type: 'callout',
            heading: 'Request a quotation',
            text: 'Address the enquiry to Harsh Vaja and include your procurement or tender reference.',
            showContact: true
          }
        ]
      }
    ]
  },

  'quality-recall-policy': {
    slug: '/product-quality-complaints-and-recalls-policy',
    badge: 'Product Safety Policy',
    title: 'Product quality and recall policy',
    version: 'v1.0',
    lead: 'This policy explains how customers can report a product problem and how Victoria Diagnostic Supplies will investigate and follow up. It covers consumables and equipment supplied by VDS.',
    topCallout: {
      heading: 'Report a product problem',
      text: 'Call immediately for a suspected safety issue, then email the details. You can make a first report even if some information is missing.',
      showContact: true
    },
    sections: [
      {
        id: 'product-quality-checks',
        title: 'Product quality checks',
        blocks: [
          {
            type: 'paragraph',
            text: 'On receipt and before dispatch, VDS will check goods against the order and label, inspect packaging, and check expiry and storage conditions where applicable. Damaged, expired or suspect stock will be held for review.'
          }
        ]
      },
      {
        id: 'what-to-do-at-clinic',
        title: 'What to do at the clinic',
        blocks: [
          {
            type: 'subitems',
            items: [
              {
                heading: 'Protect people and preserve evidence',
                text: 'If you suspect a product is unsafe, follow your facility’s incident procedure, set aside the affected stock where safe, and keep its packaging. Follow local arrangements for any immediate clinical response. Contact VDS before returning or disposing of goods.'
              },
              {
                heading: 'Identify the affected product',
                text: 'Give the product name and code or model, batch or lot number, serial number if applicable, expiry if marked, and the quantity affected. A clear photo of the label can help.'
              },
              {
                heading: 'Describe what happened',
                text: 'Include the date, site, order or invoice reference, what was observed, any harm or near miss, and a contact for follow-up. Keep patient names and identifying images out of routine emails.'
              }
            ]
          }
        ]
      },
      {
        id: 'what-vds-will-do',
        title: 'What VDS will do',
        blocks: [
          {
            type: 'paragraph',
            text: 'VDS will log the report, provide a reference and a contact, assess urgency, and check whether other stock or customers could be affected. The Director will escalate safety concerns to the relevant Australian sponsor or manufacturer and identify any reporting obligations that apply to VDS.'
          },
          {
            type: 'paragraph',
            text: 'Customers should follow their own incident and regulatory reporting obligations alongside their report to VDS.'
          }
        ]
      },
      {
        id: 'tracing-notifying-customers',
        title: 'Tracing products and notifying customers',
        blocks: [
          {
            type: 'paragraph',
            text: 'A complaint can affect a single item or a whole batch. VDS will use the available order, batch or serial records to identify the stock and sites involved.'
          },
          {
            type: 'subheading',
            text: 'How VDS handles a suspected defect'
          },
          {
            type: 'subitems',
            items: [
              {
                heading: 'Contain and investigate',
                text: 'Place affected VDS stock on hold and check incoming stock, open orders and dispatches. Confirm the scope with the manufacturer or Australian sponsor.'
              },
              {
                heading: 'Coordinate a market action',
                text: 'If VDS is the Australian sponsor, the Director will follow the TGA procedure for recalls, product alerts and product corrections, including urgent actions and notifications where applicable. When another company is the sponsor, VDS will promptly pass on the report and help implement the sponsor’s instructions.'
              },
              {
                heading: 'Contact affected sites',
                text: 'The customer notice will identify the affected product, batch or serial number, the action to take and how to confirm receipt. VDS will follow up outstanding responses and track affected quantities.'
              },
              {
                heading: 'Resolve and close',
                text: 'VDS will communicate findings and the available remedy, arrange authorised collection, repair, replacement or credit as appropriate, and record outstanding actions. The Director will review recurring issues and corrective action.'
              }
            ]
          },
          {
            type: 'callout',
            variant: 'neutral',
            heading: 'If your site receives a notice',
            text: 'Check all storage locations and any sites that received transferred stock. Record the quantities found, follow the written instructions, and return the response even if you hold no affected stock.'
          }
        ]
      },
      {
        id: 'regulatory-guidance',
        title: 'Regulatory guidance',
        blocks: [
          {
            type: 'list',
            items: [
              'TGA market action procedure',
              'Medical device adverse event reporting',
              'Medical device distribution records'
            ]
          }
        ]
      }
    ]
  },

  'supplier-code': {
    slug: '/supplier-code-and-ethical-sourcing-policy',
    badge: 'Supplier Requirements',
    title: 'Supplier code of conduct and ethical sourcing',
    version: 'v1.0',
    lead: 'Victoria Diagnostic Supplies expects manufacturers, distributors, freight providers and subcontractors working on VDS orders to meet these standards and pass relevant requirements to their own suppliers.',
    sections: [
      {
        id: 'standards-for-working-with-vds',
        title: 'Standards for working with VDS',
        blocks: [
          {
            type: 'subitems',
            items: [
              {
                heading: 'Labour and human rights',
                text: 'Use freely chosen labour. Prohibit child labour, forced labour, trafficking, document retention used to restrict movement and worker-paid recruitment fees. Meet applicable wage, hour and leave requirements and respect freedom of association.'
              },
              {
                heading: 'Safe and respectful work',
                text: 'Provide safe premises, training and suitable protective equipment. Give workers a safe way to raise concerns. Prevent discrimination, harassment and retaliation.'
              },
              {
                heading: 'Integrity and conflicts',
                text: 'Deal fairly, keep accurate records and disclose actual, potential or perceived conflicts. Do not offer kickbacks or gifts that could influence a purchasing decision, collude on tenders or misrepresent a certificate.'
              },
              {
                heading: 'Product integrity and confidentiality',
                text: 'Use the agreed specification and manufacturing site. Disclose subcontracting or product changes that affect an order and obtain any required approval. Protect customer information, designs and tender pricing.'
              },
              {
                heading: 'Environmental responsibility',
                text: 'Meet applicable environmental requirements. Handle waste and chemicals safely, reduce unnecessary packaging where product protection permits it, and substantiate any environmental claim.'
              }
            ]
          },
          {
            type: 'callout',
            heading: 'Raise a supply chain concern',
            text: 'Email the Director with the supplier or site, the issue and any safe way to contact you. Ask to discuss sensitive evidence before sending it.',
            showContact: true
          }
        ]
      },
      {
        id: 'supplier-checks-corrective-action',
        title: 'Supplier checks and corrective action',
        blocks: [
          {
            type: 'paragraph',
            text: 'The Director is responsible for sourcing decisions under this policy. VDS will assess risk according to the product, manufacturing location, workforce, subcontractors and information available.'
          },
          {
            type: 'subheading',
            text: 'What suppliers can expect'
          },
          {
            type: 'subitems',
            items: [
              {
                heading: 'Before appointment',
                text: 'VDS will identify the legal supplier and manufacturing location, confirm the product specification and request evidence relevant to the order. Where labour risks are elevated, this may include recruitment practices, subcontractor details or independent evidence.'
              },
              {
                heading: 'During supply',
                text: 'Suppliers must notify VDS promptly of a serious breach, product integrity issue or material change in manufacture. VDS may request updated evidence, a written explanation or a risk-based review.'
              },
              {
                heading: 'When a concern is raised',
                text: 'VDS will log the concern, assess immediate risks, restrict access to sensitive information and protect people who raise concerns in good faith from retaliation in its dealings. Concerns may be raised without naming the reporter.'
              },
              {
                heading: 'Remediation and follow-up',
                text: 'VDS will agree corrective actions, an owner and a deadline, then seek evidence of completion. For serious or unresolved harm, VDS may pause affected orders, escalate under the contract or end the relationship, taking account of risks to affected workers.'
              }
            ]
          },
          {
            type: 'callout',
            variant: 'neutral',
            heading: 'Victorian health procurement',
            text: 'Where a contract imposes specific sourcing or reporting duties, VDS will identify the evidence required and assign responsibility for it. This includes an annual modern slavery risk assessment when supplying under a HealthShare Victoria collective agreement.'
          }
        ]
      },
      {
        id: 'procurement-references',
        title: 'Procurement references',
        blocks: [
          {
            type: 'list',
            items: [
              'Victorian Government Supplier Code of Conduct',
              'HealthShare Victoria procurement guidance'
            ]
          }
        ]
      }
    ]
  },

  'privacy-policy': {
    slug: '/privacy-policy',
    badge: 'Customer Privacy',
    title: 'Privacy Policy',
    version: 'v1.0',
    lead: 'Victoria Diagnostic Supplies Pty Ltd (VDS) supplies medical equipment and consumables to Australian clinics and healthcare organisations. This policy explains how we handle information about individuals, including staff who buy, receive or service products on behalf of a clinic.',
    sections: [
      {
        id: 'collection-and-use',
        title: 'Collection and use of information',
        blocks: [
          {
            type: 'subitems',
            items: [
              {
                heading: 'Enquiries, quotes and orders',
                text: 'When you contact us, we may collect your name, role, organisation, work email, phone number and the details of your enquiry. For an order, we may also collect billing and delivery addresses, purchase orders, invoice and payment references, delivery instructions and the name of the person who accepts delivery. We use these details to quote, supply goods, organise delivery, reconcile payments and answer questions.'
              },
              {
                heading: 'Where the information comes from',
                text: 'We collect information through our website, email, phone, social media, business messaging and in-person conversations. Your clinic may nominate you as its purchasing or after-hours delivery contact. A courier may give us delivery confirmation, and a manufacturer may send us a service report. We use those details for the transaction or service concerned.'
              },
              {
                heading: 'Your choices',
                text: 'You can make a general product enquiry anonymously or use another name where lawful and practicable. To give a personalised quote, deliver an order or investigate a warranty claim, we may need contact, delivery or product details. Without them we may be unable to complete that request.'
              },
              {
                heading: 'Comparing invoices',
                text: 'If you send another supplier’s invoice for a price comparison, please remove bank details, unrelated staff details and any patient information. We use the relevant product, quantity and price information to prepare your comparison.'
              }
            ]
          }
        ]
      },
      {
        id: 'product-support-information-sharing',
        title: 'Product support and information sharing',
        blocks: [
          {
            type: 'subitems',
            items: [
              {
                heading: 'Repairs, complaints and recalls',
                text: 'We may link an order or service contact to a batch number, device serial number, fault description, photograph or service history. This helps us assess a warranty claim, trace affected stock, investigate incidents and reach the right clinic during a recall. We may provide relevant details to a repairer, manufacturer or the Therapeutic Goods Administration where necessary and lawful.'
              },
              {
                heading: 'Patient information',
                text: 'Routine orders and quotes do not require patient names, scans or clinical records. Before sending equipment, screenshots or demonstration videos, remove patient identifiers, including names embedded in images or device files. If a safety report genuinely requires identifiable health information, contact us first to agree on a secure transfer method. We limit collection to what is necessary and obtain consent unless the law permits or requires another basis.'
              },
              {
                heading: 'Information received by mistake',
                text: 'If you send patient information accidentally, contact us promptly. We restrict access and assess whether we may lawfully keep it. Where lawful and reasonable, we securely delete or de-identify information we could not lawfully have collected. We handle identifiable health information in Victoria in accordance with the Health Records Act 2001 (Vic).'
              },
              {
                heading: 'Who receives customer details',
                text: 'A courier may receive a recipient’s name, delivery address, phone number and access instructions. Accounting and payment providers may handle billing details. Website, email and IT providers may process information to operate our systems. We may share relevant records with professional advisers, insurers or authorities when needed for a claim or legal obligation. We limit each disclosure to the purpose it serves.'
              },
              {
                heading: 'Overseas recipients',
                text: 'An overseas manufacturer or repairer may need fault details to assess equipment. We use a case reference and de-identified material where practicable. Where we use cloud hosting, email, payment or authentication providers, or coordinate technical support with overseas manufacturers or service partners, data may be processed in Australia or overseas jurisdictions (such as the United States or manufacturing regions). If identifiable information must be disclosed overseas, we take reasonable steps to protect it as required by applicable law.'
              }
            ]
          }
        ]
      },
      {
        id: 'security-marketing-and-rights',
        title: 'Security, marketing and your rights',
        blocks: [
          {
            type: 'subitems',
            items: [
              {
                heading: 'Website and messages',
                text: 'When you use our website, technical records may include your IP address, browser type, pages requested and time of access. We use server logs and browser storage (such as local storage for your shopping cart, quote list and sign-in session) to operate and secure the site, alongside essential service providers for card payments (Stripe) and optional sign-in (Google). We do not use third-party advertising trackers on the website, and you can manage or clear browser storage through your browser settings. In a business messaging group, other members may see your number and posts. Use a direct message for order details.'
              },
              {
                heading: 'Marketing preferences',
                text: 'We send promotional emails or messages with express consent or where consent can lawfully be inferred. Each identifies VDS and provides a way to unsubscribe. Use that option or email us. We action requests within five working days. You may still receive invoices, delivery updates and product safety notices relevant to you.'
              },
              {
                heading: 'Storage, retention and incidents',
                text: 'We keep customer records in business systems and, where needed, paper files. We limit access to people who need it for their work and take reasonable technical and organisational steps to prevent misuse, loss and unauthorised access, change or disclosure. We retain records for their purpose and any applicable tax, warranty, traceability and legal requirements. Once no longer needed, we take reasonable steps to destroy or de-identify them unless retention is required by law. If information is compromised, we contain and assess the incident and notify affected people and regulators when required.'
              },
              {
                heading: 'Access and correction',
                text: 'Email info@vdsupplies.com.au with the records you want to see or the correction you want made. We may verify your identity and aim to respond within 30 days. There is no fee to request access or correction, or to make a correction. We explain any lawful access charge in advance. If we refuse, we give written reasons where lawful and explain your options, including asking us to attach a statement to a disputed record.'
              },
              {
                heading: 'Privacy enquiries and complaints',
                text: 'Email the Director at info@vdsupplies.com.au with “Privacy” in the subject line. Tell us what happened and how you would like it resolved. We will acknowledge your complaint, review relevant records and aim to provide a written outcome within 30 days. If we need longer, we will let you know. If unresolved, you can contact the Office of the Australian Information Commissioner at oaic.gov.au where it has jurisdiction, or Victoria’s Health Complaints Commissioner at hcc.vic.gov.au about health information. A free copy of this policy is available on request.'
              }
            ]
          },
          {
            type: 'callout',
            heading: 'Privacy contact',
            text: 'For access requests, corrections or privacy enquiries, email the Director with “Privacy” in the subject line.',
            showContact: true
          }
        ]
      }
    ]
  }
};

export const PROCUREMENT_POLICY_LINKS = [
  {
    key: 'delivery-continuity',
    label: 'Delivery & Supply Continuity Guide',
    to: '/delivery-supply-continuity-guide'
  },
  {
    key: 'capability-statement',
    label: 'Healthcare Supply Capability Statement',
    to: '/healthcare-supply-capability-statement'
  },
  {
    key: 'quality-recall-policy',
    label: 'Product Quality & Recall Policy',
    to: '/product-quality-complaints-and-recalls-policy'
  },
  {
    key: 'supplier-code',
    label: 'Supplier Code & Ethical Sourcing',
    to: '/supplier-code-and-ethical-sourcing-policy'
  }
];
