import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './ProbeRepair.css';

const PICKUP_REQUEST_URL = '/request-quote?product=Ultrasound%20Probe%20Repair';

const STEPS = [
  {
    code: '01 / COLLECT',
    title: 'We come to you',
    text: 'Tell us your clinic location and when your last scan finishes. We’ll arrange collection around your list.',
    delay: '0s',
  },
  {
    code: '02 / ASSESS',
    title: 'Review the report',
    text: 'Our technicians assess the probe to identify the fault. We share a repair report explaining what we found and the work required.',
    delay: '.35s',
  },
  {
    code: '03 / APPROVE',
    title: 'You decide',
    text: 'We then send a cost estimate for your review. Repair work starts only after you approve it.',
    delay: '.7s',
  },
  {
    code: '04 / RETURN',
    title: 'Back to your clinic',
    text: 'Highly trained technicians complete the repair. We deliver your probe back to your clinic with a repair warranty.',
    delay: '1.05s',
  },
];

const ARRAY_ELEMENTS = [
  [-82.8, 127.876, -3.96], [-78.2, 126.161, -3.74], [-73.6, 124.544, -3.52], [-69.0, 123.025, -3.3],
  [-64.4, 121.604, -3.08], [-59.8, 120.281, -2.86], [-55.2, 119.056, -2.64], [-50.6, 117.929, -2.42],
  [-46.0, 116.9, -2.2], [-41.4, 115.969, -1.98], [-36.8, 115.136, -1.76], [-32.2, 114.401, -1.54],
  [-27.6, 113.764, -1.32], [-23.0, 113.225, -1.1], [-18.4, 112.784, -0.88], [-13.8, 112.441, -0.66],
  [-9.2, 112.196, -0.44], [-4.6, 112.049, -0.22], [0.0, 112.0, 0.0], [4.6, 112.049, 0.22],
  [9.2, 112.196, 0.44], [13.8, 112.441, 0.66], [18.4, 112.784, 0.88], [23.0, 113.225, 1.1],
  [27.6, 113.764, 1.32], [32.2, 114.401, 1.54], [36.8, 115.136, 1.76], [41.4, 115.969, 1.98],
  [46.0, 116.9, 2.2], [50.6, 117.929, 2.42], [55.2, 119.056, 2.64], [59.8, 120.281, 2.86],
  [64.4, 121.604, 3.08], [69.0, 123.025, 3.3], [73.6, 124.544, 3.52], [78.2, 126.161, 3.74],
  [82.8, 127.876, 3.96],
];

const CABLE_WIRES = [
  [-10, -25, -70, 135.0, '#f6bb67'],
  [-8, -20, -56, 129.6, '#ee7753'],
  [-6, -15, -42, 125.4, '#77defe'],
  [-4, -10, -28, 122.4, '#f6bb67'],
  [-2, -5, -14, 120.6, '#ee7753'],
  [0, 0, 0, 120.0, '#77defe'],
  [2, 5, 14, 120.6, '#f6bb67'],
  [4, 10, 28, 122.4, '#ee7753'],
  [6, 15, 42, 125.4, '#77defe'],
  [8, 20, 56, 129.6, '#f6bb67'],
  [10, 25, 70, 135.0, '#ee7753'],
];

const BOARD_PIN_ROWS = [-47, -43, -39, -35, -31, -27, -23, 0, 4, 8, 12, 16, 20, 24];

export default function ProbeRepair() {
  const rootRef = useRef(null);
  const heroArtRef = useRef(null);
  const symbolRef = useRef(null);
  const coverRef = useRef(null);
  const notesRef = useRef(null);
  const sweepRef = useRef(null);
  const panelRef = useRef(null);
  const pickupRowRef = useRef(null);
  const pickupSectionRef = useRef(null);
  const stageNameRef = useRef(null);
  const stepRefs = useRef([]);
  const sceneRefs = useRef([]);

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pending = false;
    let activeStep = -1;

    const clamp = (x) => Math.min(1, Math.max(0, x));
    const smooth = (x) => {
      const c = clamp(x);
      return c * c * (3 - 2 * c);
    };
    const mix = (arr, t) => {
      const i = Math.min(2, Math.floor(t));
      return arr[i] + (arr[i + 1] - arr[i]) * (t - i);
    };

    const paint = () => {
      pending = false;
      if (!rootEl.classList.contains('prp--live')) return;

      const h = window.innerHeight;
      const y = window.scrollY;
      const mobile = window.innerWidth <= 700;
      const cards = stepRefs.current.filter(Boolean);
      const scenes = sceneRefs.current.filter(Boolean);
      if (cards.length < 4) return;

      const centres = cards.map((c) => {
        const r = c.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      const target = h * (mobile ? 0.7 : 0.5);
      let t = 0;
      for (let i = 0; i < 3; i++) {
        const denom = centres[i + 1] - centres[i];
        t += denom !== 0 ? clamp((target - centres[i]) / denom) : 0;
      }

      const n = Math.round(t);
      if (n !== activeStep) {
        activeStep = n;
        cards.forEach((c, i) => c.classList.toggle('is-current', i === n));
        scenes.forEach((s, i) => s.classList.toggle('is-active', i === n));
        if (stageNameRef.current) {
          stageNameRef.current.textContent = STEPS[n]?.code || STEPS[0].code;
        }
      }

      const open = smooth((t - 0.12) / 0.74) * (1 - smooth((t - 2.06) / 0.72));
      const focus = smooth((t - 0.69) / 0.23) * (1 - smooth((t - 1.15) / 0.25));

      if (symbolRef.current) {
        symbolRef.current.setAttribute(
          'transform',
          `translate(${mix([278, 250, 196, 241], t)} ${mix([206, 248, 245, 236], t)}) rotate(${mix(
            [0, 0, 0, 22],
            t
          )}) scale(${mix([0.68, 0.96, 0.81, 0.83], t)})`
        );
      }
      if (coverRef.current) {
        coverRef.current.setAttribute('transform', `translate(${-126 * open} 0) rotate(${-8 * open})`);
        coverRef.current.setAttribute('opacity', String(1 - 0.52 * open));
      }
      if (notesRef.current) {
        notesRef.current.setAttribute('opacity', String(focus));
      }
      if (sweepRef.current) {
        sweepRef.current.setAttribute('transform', `translate(0 ${140 + 255 * clamp(t - 0.5)})`);
      }

      rootEl.style.setProperty('--prp-travel', String((t + 1) / 4));
      rootEl.style.setProperty(
        '--prp-read',
        String(clamp(y / Math.max(1, document.documentElement.scrollHeight - h)))
      );
      rootEl.style.setProperty('--prp-lift', `${Math.min(46, y * 0.09)}px`);
      rootEl.style.setProperty('--prp-turn', `${Math.min(12, y * 0.022)}deg`);

      if (panelRef.current) {
        const d =
          panelRef.current.getBoundingClientRect().top -
          (parseFloat(panelRef.current.style.getPropertyValue('--prp-reveal')) || 0);
        panelRef.current.style.setProperty('--prp-reveal', `${36 * clamp((d / h - 0.68) / 0.32)}px`);
      }
      if (pickupRowRef.current && pickupSectionRef.current) {
        const d = pickupSectionRef.current.getBoundingClientRect().top;
        pickupRowRef.current.style.setProperty('--prp-reveal', `${36 * clamp((d / h - 0.68) / 0.32)}px`);
      }
    };

    const queue = () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(paint);
      }
    };

    const configure = () => {
      rootEl.classList.toggle('prp--live', !reduceQuery.matches && !paused);
      queue();
    };

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    reduceQuery.addEventListener('change', configure);
    configure();

    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      reduceQuery.removeEventListener('change', configure);
    };
  }, [paused]);

  return (
    <div ref={rootRef} className={`prp${paused ? ' prp--paused' : ''}`}>
      <div className="prp-progress" aria-hidden="true" />

      <div className="prp-night">
        <div className="prp-container">
          <div className="prp-subnav">
            <span className="prp-subnav__tag">Ultrasound Probe Repair Service</span>
            <nav className="prp-subnav__links" aria-label="Probe repair navigation">
              <a href="#process">How it works</a>
              <a href="#faq">FAQs</a>
              <a className="prp-btn" href="#pickup">
                Arrange pickup
              </a>
            </nav>
          </div>

          <section className="prp-hero">
            <div>
              <div className="prp-label">VDS repair service</div>
              <h1>
                Ultrasound
                <br />
                <span>probe repair.</span>
              </h1>
              <p>
                Typical turnaround of <strong style={{ color: '#ffffff' }}>2–3 weeks</strong>, with a
                warranty on every repair. We collect from your clinic and deliver back to you, even
                after 5 pm.
              </p>
              <div className="prp-actions">
                <Link className="prp-btn" to={PICKUP_REQUEST_URL}>
                  Request a pickup
                </Link>
                <a className="prp-link" href="#process">
                  How it works ↓
                </a>
              </div>
            </div>

            <div className="prp-art" ref={heroArtRef}>
              <svg
                viewBox="0 0 560 520"
                role="img"
                aria-label="Illustration of a curved ultrasound probe with a moving inspection light"
              >
                <defs>
                  <linearGradient id="prp-shell">
                    <stop stopColor="#7193af" />
                    <stop offset=".1" stopColor="#c6dae9" />
                    <stop offset=".32" stopColor="white" />
                    <stop offset=".65" stopColor="#e1edf8" />
                    <stop offset=".91" stopColor="#91aecb" />
                    <stop offset="1" stopColor="#516f95" />
                  </linearGradient>
                  <linearGradient id="prp-rubber">
                    <stop stopColor="#102640" />
                    <stop offset=".3" stopColor="#54708b" />
                    <stop offset=".75" stopColor="#263f5b" />
                    <stop offset="1" stopColor="#09172f" />
                  </linearGradient>
                  <linearGradient id="prp-shine">
                    <stop stopColor="#43deff" stopOpacity="0" />
                    <stop offset=".5" stopColor="#baffff" />
                    <stop offset="1" stopColor="#43deff" stopOpacity="0" />
                  </linearGradient>
                  <pattern id="prp-dots" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="#89ceff" opacity=".24" />
                  </pattern>
                  <filter id="prp-blur">
                    <feGaussianBlur stdDeviation="6" />
                  </filter>
                </defs>
                <circle cx="280" cy="260" r="240" fill="url(#prp-dots)" />
                <g fill="none" stroke="#70cfff" strokeOpacity=".28">
                  <circle cx="280" cy="260" r="213" />
                  <circle cx="280" cy="260" r="166" />
                  <circle cx="280" cy="260" r="234" strokeDasharray="1 8" strokeWidth="7" />
                  <g className="prp-orbit">
                    <circle
                      cx="280"
                      cy="260"
                      r="213"
                      stroke="#70e5ff"
                      strokeOpacity=".9"
                      strokeDasharray="95 440 36 768"
                      strokeWidth="2"
                    />
                    <circle cx="493" cy="260" r="5" fill="#94faff" />
                  </g>
                </g>
                <g className="prp-device">
                  <g transform="translate(278 266) rotate(34)">
                    <path
                      d="M0 -129 C-6 -246 118 -255 157 -348"
                      fill="none"
                      stroke="#829dbb"
                      strokeWidth="17"
                    />
                    <path
                      d="M-3 -129 C-9 -246 115 -255 154 -348"
                      fill="none"
                      stroke="#d5e6f5"
                      strokeWidth="8"
                    />
                    <path
                      d="M-12 -196 Q-18 -194 -19 -176 L-28 -103 H28 L19 -176 Q18 -194 12 -196Z"
                      fill="url(#prp-shell)"
                    />
                    <path
                      d="M-22 -149H22M-23 -141H23M-24 -133H24M-25 -125H25"
                      stroke="#708fad"
                      strokeWidth="3"
                    />
                    <path
                      d="M-27 -115 Q-52 -107 -52 -70 L-49 48 Q-48 79 -92 121 Q-106 135 -96 155 Q0 120 96 155 Q106 135 92 121 Q48 79 49 48 L52 -70 Q52 -107 27 -115Z"
                      fill="url(#prp-shell)"
                    />
                    <path
                      d="M-96 153 Q0 116 96 153 L88 176 Q0 143 -88 176Z"
                      fill="url(#prp-rubber)"
                    />
                    <path d="M-88 175 Q0 142 88 175 Q0 204 -88 175" fill="#7894ac" />
                    <path d="M-98 145 Q0 108 98 145" stroke="#138bc9" strokeWidth="6" fill="none" />
                    <path
                      d="M-43 -88 Q-45 -5 -41 51 Q-41 80 -89 128"
                      fill="none"
                      stroke="#fff"
                      strokeOpacity=".65"
                      strokeWidth="2"
                    />
                    <rect x="-13" y="-74" width="26" height="71" rx="13" fill="#94aec5" />
                    <rect x="-11" y="-72" width="22" height="67" rx="11" fill="#cdddea" />
                    <circle cy="-57" r="5" fill="#128ecc" />
                    <text
                      y="55"
                      textAnchor="middle"
                      fontFamily="var(--font-family-headings)"
                      fontSize="17"
                      fontWeight="bold"
                      fontStyle="italic"
                      fill="#3c6386"
                    >
                      VDS
                    </text>
                  </g>
                </g>
                <g className="prp-scanner">
                  <path d="M60 0H500" stroke="url(#prp-shine)" strokeWidth="14" filter="url(#prp-blur)" />
                  <path d="M60 0H500" stroke="url(#prp-shine)" strokeWidth="2" />
                </g>
              </svg>
              <button
                type="button"
                className="prp-pause"
                aria-label={paused ? 'Resume animation' : 'Pause animation'}
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? '▶' : 'Ⅱ'}
              </button>
            </div>
          </section>

          <section className="prp-stats" aria-label="Service highlights">
            <div>
              <b>2–3 weeks</b>
              <small>Estimated turnaround</small>
            </div>
            <div>
              <b>Warranty</b>
              <small>Included with every repair</small>
            </div>
            <div>
              <b>After 5 pm</b>
              <small>Clinic pickup &amp; delivery</small>
            </div>
          </section>
        </div>
      </div>

      <div className="prp-process-section" id="process">
        <div className="prp-container">
          <div className="prp-label">How it works</div>
          <h2>From pickup to return.</h2>

          <div className="prp-journey">
          <div className="prp-stage" aria-hidden="true">
            <svg viewBox="0 0 560 520">
              <circle cx="280" cy="240" r="218" fill="url(#prp-dots)" />
              <g fill="none" stroke="#73dbff" strokeOpacity=".36">
                <circle cx="280" cy="240" r="196" strokeDasharray="2 8" strokeWidth="5" />
                <circle cx="280" cy="240" r="165" />
              </g>
              <g ref={symbolRef}>
                <path d="M0 -129 C-6 -246 118 -255 157 -348" fill="none" stroke="#829dbb" strokeWidth="17" />
                <path d="M-3 -129 C-9 -246 115 -255 154 -348" fill="none" stroke="#d5e6f5" strokeWidth="8" />
                <path
                  d="M-12 -196 Q-18 -194 -19 -176 L-28 -103 H28 L19 -176 Q18 -194 12 -196Z"
                  fill="url(#prp-shell)"
                />
                <path
                  d="M-22 -149H22M-23 -141H23M-24 -133H24M-25 -125H25"
                  stroke="#708fad"
                  strokeWidth="3"
                />
                <path
                  d="M-27 -115 Q-52 -107 -52 -70 L-49 48 Q-48 79 -92 121 Q-106 135 -96 155 Q0 120 96 155 Q106 135 92 121 Q48 79 49 48 L52 -70 Q52 -107 27 -115Z"
                  fill="#15344a"
                  stroke="#99bacc"
                  strokeWidth="5"
                />
                <rect x="-37" y="-80" width="74" height="149" rx="14" fill="#007572" stroke="#5fd6bd" strokeWidth="2" />
                {CABLE_WIRES.map(([topX, midX, botX, botY, color], idx) => (
                  <g key={idx}>
                    <path
                      d={`M${topX} -113 Q${topX} -93 ${midX} -83 V-58`}
                      fill="none"
                      stroke={color}
                      strokeWidth="3"
                    />
                    <path
                      d={`M${midX} 22 V58 Q${midX} 78 ${botX} ${botY}`}
                      stroke="#ecaa50"
                      strokeWidth="4"
                      fill="none"
                    />
                  </g>
                ))}
                {BOARD_PIN_ROWS.map((yVal) => (
                  <g key={yVal}>
                    <path d={`M-15 ${yVal}h-12`} stroke="#ffd695" strokeWidth="2" />
                    <path d={`M15 ${yVal}h12`} stroke="#ffd695" strokeWidth="2" />
                  </g>
                ))}
                <rect x="-18" y="-51" width="36" height="33" rx="3" fill="#071d32" stroke="#8caabe" />
                <circle cx="-11" cy="-44" r="2" fill="#cbe7fd" />
                <rect x="-18" y="-4" width="36" height="33" rx="3" fill="#071d32" stroke="#8caabe" />
                <circle cx="-11" cy="3" r="2" fill="#cbe7fd" />
                <path d="M-85 125Q0 93 85 125L91 150Q0 118-91 150Z" fill="#40647c" stroke="#acc5d8" />
                {ARRAY_ELEMENTS.map(([x, y, dx], idx) => (
                  <path key={idx} d={`M${x} ${y}l${dx} 19`} stroke="#83f4ff" strokeWidth="3" />
                ))}
                <path d="M-96 153 Q0 116 96 153 L88 176 Q0 143 -88 176Z" fill="url(#prp-rubber)" />
                <path d="M-88 175 Q0 142 88 175 Q0 204 -88 175" fill="#7894ac" />
                <path d="M-98 145 Q0 108 98 145" stroke="#138bc9" strokeWidth="6" fill="none" />
                <g ref={coverRef}>
                  <path
                    d="M-27 -115 Q-52 -107 -52 -70 L-49 48 Q-48 79 -92 121 Q-106 135 -96 155 Q0 120 96 155 Q106 135 92 121 Q48 79 49 48 L52 -70 Q52 -107 27 -115Z"
                    fill="url(#prp-shell)"
                  />
                  <path
                    d="M-43 -88 Q-45 -5 -41 51 Q-41 80 -89 128"
                    fill="none"
                    stroke="#fff"
                    strokeOpacity=".65"
                    strokeWidth="2"
                  />
                  <rect x="-13" y="-74" width="26" height="71" rx="13" fill="#94aec5" />
                  <rect x="-11" y="-72" width="22" height="67" rx="11" fill="#cdddea" />
                  <circle cy="-57" r="5" fill="#128ecc" />
                  <text
                    y="55"
                    textAnchor="middle"
                    fontFamily="var(--font-family-headings)"
                    fontSize="17"
                    fontWeight="bold"
                    fontStyle="italic"
                    fill="#3c6386"
                  >
                    VDS
                  </text>
                </g>
              </g>
              <g ref={notesRef} opacity="0" fontFamily="var(--font-family)" fontWeight="700" fontSize="19" fill="#e2f9ff">
                <path d="M264 163 L365 123 H383" fill="none" stroke="#75eaff" strokeWidth="1.6" />
                <circle cx="264" cy="163" r="4" fill="#83ffff" />
                <text x="390" y="130">Cable bundle</text>
                <path d="M264 227 L365 227 H383" fill="none" stroke="#75eaff" strokeWidth="1.6" />
                <circle cx="264" cy="227" r="4" fill="#83ffff" />
                <text x="390" y="234">Circuit board</text>
                <path d="M313 351 L365 331 H383" fill="none" stroke="#75eaff" strokeWidth="1.6" />
                <circle cx="313" cy="351" r="4" fill="#83ffff" />
                <text x="390" y="338">Element array</text>
                <path d="M319 401 L365 410 H383" fill="none" stroke="#75eaff" strokeWidth="1.6" />
                <circle cx="319" cy="401" r="4" fill="#83ffff" />
                <text x="390" y="417">Acoustic lens</text>
              </g>
              <g stroke="#84ecff" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <g ref={(el) => (sceneRefs.current[0] = el)} className="prp-scene is-active">
                  <path d="M205 355v53h150v-53M280 318v65m-24-24 24 24 24-24" fill="#0b2541" />
                </g>
                <g ref={(el) => (sceneRefs.current[1] = el)} className="prp-scene">
                  <path d="M180 150v-30h30m100 0h30v30m0 225v30h-30m-100 0h-30v-30" />
                  <path ref={sweepRef} d="M145 0H365" stroke="url(#prp-shine)" strokeWidth="7" />
                </g>
                <g ref={(el) => (sceneRefs.current[2] = el)} className="prp-scene">
                  <rect x="295" y="123" width="150" height="214" rx="14" fill="#102f52" />
                  <path d="M322 166h92m-92 26h70m-70 26h84" />
                  <circle cx="370" cy="276" r="32" />
                  <path d="m353 276 12 12 23-25" />
                </g>
                <g ref={(el) => (sceneRefs.current[3] = el)} className="prp-scene">
                  <path
                    d="M382 246q28 21 65 24v47q0 48-65 79-65-31-65-79v-47q37-3 65-24Z"
                    fill="#0b3356"
                  />
                  <path d="m353 316 21 21 39-43" />
                </g>
              </g>
            </svg>
            <div className="prp-stage__caption">
              <span ref={stageNameRef}>01 / COLLECT</span>
              <span>Illustrative view</span>
            </div>
            <div className="prp-stage__track">
              <i />
            </div>
          </div>

          <div className="prp-steps">
            {STEPS.map((s, idx) => (
              <div
                key={s.code}
                ref={(el) => (stepRefs.current[idx] = el)}
                className="prp-step"
                style={{ '--delay': s.delay }}
              >
                <strong>{s.code}</strong>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        <section className="prp-panel" id="faq" ref={panelRef}>
          <div>
            <div className="prp-label">Service FAQs</div>
            <h2>Before you book.</h2>
            <p className="prp-panel__intro">
              Everything you need to know about turnaround times, repair warranty and after-hours clinic collection.
            </p>
          </div>
          <div>
            <details open>
              <summary>How much will my repair cost?</summary>
              <p>
                Each repair is priced individually. The cost depends on the fault and the work
                involved. We focus on quality workmanship and competitive pricing, with an estimate
                for you to approve first.
              </p>
            </details>
            <details>
              <summary>How long will it take?</summary>
              <p>
                Allow around 2–3 weeks. Timing can vary with the work required. If you have a
                deadline, mention it when you request pickup.
              </p>
            </details>
            <details>
              <summary>Is every repair covered by warranty?</summary>
              <p>
                Yes. Every repair includes a warranty. Ask us for the coverage and duration that
                apply to your repair.
              </p>
            </details>
            <details>
              <summary>Can you collect after our last patient?</summary>
              <p>
                Yes. We can arrange both pickup and return delivery after 5 pm. Include your
                preferred time and clinic suburb in your enquiry.
              </p>
            </details>
          </div>
        </section>
        </div>
      </div>

      <div className="prp-pickup-band" id="pickup" ref={pickupSectionRef}>
        <div className="prp-container">
          <div className="prp-row" ref={pickupRowRef}>
            <div>
              <div className="prp-label">After-hours collection</div>
              <h2>Last scan at 5 pm?</h2>
              <p>We can come later. Email your clinic address, probe model and preferred time.</p>
            </div>
            <Link className="prp-btn" to={PICKUP_REQUEST_URL}>
              Email a pickup request
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
