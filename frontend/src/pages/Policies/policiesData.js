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
