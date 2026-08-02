import { useState, useMemo } from "react";
import { CalendarDays, FileText, Award, Clock, QrCode, Check, ArrowLeft, Printer } from "lucide-react";
import Reveal, { Kicker } from "./Primitives";
import { PARIKSHA, MADHYAME, SANSTHA, mr } from "../data/site";

/* QR सारखी नक्षी. backend तयार झाल्यावर `qrcode.react` वापरून
   खरी हॉल तिकीट लिंक encode करा. */
function QrNaksha({ seed, size = 118 }) {
  const cells = 25;
  const grid = useMemo(() => {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
    const g = Array.from({ length: cells }, () => Array.from({ length: cells }, () => rnd() > 0.52));
    const finder = (r, c) => {
      for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) {
        const y = r + i, x = c + j;
        if (y < 0 || x < 0 || y >= cells || x >= cells) continue;
        const edge = i === 0 || i === 6 || j === 0 || j === 6;
        const core = i >= 2 && i <= 4 && j >= 2 && j <= 4;
        g[y][x] = i < 0 || j < 0 || i > 6 || j > 6 ? false : edge || core;
      }
    };
    finder(0, 0); finder(0, cells - 7); finder(cells - 7, 0);
    return g;
  }, [seed]);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${cells} ${cells}`} shapeRendering="crispEdges" role="img" aria-label="हॉल तिकीट कोड">
      {grid.map((row, y) => row.map((on, x) => (on ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#3D0C0C" /> : null)))}
    </svg>
  );
}

const RIKAME = { nav: "", mobile: "", iyatta: "९ वी", madhyam: "मराठी" };
const inputCls =
  "w-full rounded-lg border border-cream/20 bg-maroon-deep/40 px-4 py-3 text-[15.5px] text-cream placeholder-cream/30 transition-colors focus:border-gold focus:outline-none";

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[13.5px] font-medium text-cream/60">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-[13px] text-gold-light">{error}</span>}
    </label>
  );
}

export default function Shishyavrutti({ sectionRef }) {
  const [form, setForm] = useState(RIKAME);
  const [errors, setErrors] = useState({});
  const [ticket, setTicket] = useState(null);
  const [busy, setBusy] = useState(false);

  const update = (key) => (e) => {
    setForm((p) => ({ ...p, [key]: e.target.value }));
    setErrors((p) => ({ ...p, [key]: "" }));
  };

  const submit = async () => {
    const next = {};
    if (form.nav.trim().length < 3) next.nav = "कृपया विद्यार्थ्याचे पूर्ण नाव लिहा";
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\s/g, ""))) next.mobile = "कृपया १० अंकी मोबाईल नंबर लिहा";
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    // MERN जोडणी — हा timeout काढून खालील call वापरा:
    // const res = await fetch(`${import.meta.env.VITE_API_URL}/api/scholarship/register`, {
    //   method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    // const data = await res.json();
    setTimeout(() => {
      setBusy(false);
      setTicket({
        ...form,
        id: `WCC/२६/${mr(Math.floor(1000 + Math.random() * 8999))}`,
        seat: `ह-${mr(Math.floor(10 + Math.random() * 89))}`,
      });
    }, 650);
  };

  return (
    <section
      id="shishyavrutti"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-maroon py-16 sm:py-24"
    >
      <div className="weave absolute inset-0" />
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-shell gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <Reveal>
            <Kicker dark>परीक्षा शुल्क नाही</Kicker>
            <h2 className="mt-5 font-display text-[2.1rem] leading-[1.22] text-cream sm:text-[3rem]">
              {PARIKSHA.shirshak}
            </h2>
            <p className="mt-5 max-w-lg text-[16px] leading-[1.9] text-cream/75">
              या एका पेपरवर पुढील वर्षाची फी सवलत ठरते. सर्वाधिक गुण मिळवणाऱ्या विद्यार्थ्यांना थेट
              टॉपर बॅचमध्ये प्रवेश दिला जातो.
            </p>
          </Reveal>

          <Reveal delay={110}>
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                [CalendarDays, PARIKSHA.var, PARIKSHA.tarikh],
                [FileText, "प्रश्न", PARIKSHA.prashna],
                [Award, "एकूण गुण", PARIKSHA.gun],
                [Clock, "वेळ", PARIKSHA.vel],
              ].map(([Icon, k, v]) => (
                <div key={k} className="rounded-xl border border-cream/15 bg-maroon-deep/40 p-4">
                  <Icon size={17} className="text-gold" />
                  <p className="mt-3 text-[12.5px] text-cream/50">{k}</p>
                  <p className="font-display text-[18px] leading-snug text-cream">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-6 rounded-xl border border-cream/15 bg-maroon-deep/40 p-6">
              <p className="text-[13.5px] font-semibold tracking-wide text-gold">पेपरची रचना</p>
              <div className="mt-5 space-y-4">
                {PARIKSHA.vishay.map(([v, pct, tapshil]) => (
                  <div key={v}>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[15px] text-cream/85">{v}</span>
                      <span className="text-[13.5px] text-cream/55">{tapshil}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream/12">
                      <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-cream/12 pt-5 text-[14px] text-cream/65">
                <span>पात्रता : {PARIKSHA.patrata}</span>
                <span>उपस्थिती : {PARIKSHA.hajeri}</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140} className="lg:col-span-6">
          <div className="rounded-2xl border border-gold/30 bg-maroon-deep/60 p-6 backdrop-blur-sm sm:p-8">
            {!ticket ? (
              <>
                <div className="flex items-center justify-between border-b border-cream/12 pb-5">
                  <h3 className="font-display text-[25px] text-cream">तात्काळ नोंदणी</h3>
                  <span className="rounded-full bg-leaf/20 px-3 py-1 text-[12.5px] font-semibold text-green-200">
                    मोफत
                  </span>
                </div>
                <p className="mt-4 text-[14.5px] leading-relaxed text-cream/60">
                  हा फॉर्म भरताच हॉल तिकीट तयार होते. त्याची प्रिंट किंवा मोबाईलवरील स्क्रीन परीक्षेच्या
                  दिवशी सोबत आणा.
                </p>

                <div className="mt-7 space-y-5">
                  <Field label="विद्यार्थ्याचे पूर्ण नाव" error={errors.nav}>
                    <input className={inputCls} value={form.nav} onChange={update("nav")} placeholder="शाळेच्या दाखल्याप्रमाणे" />
                  </Field>
                  <Field label="मोबाईल नंबर" error={errors.mobile}>
                    <input className={inputCls} value={form.mobile} onChange={update("mobile")} inputMode="numeric" maxLength={10} placeholder="१० अंकी नंबर" />
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="सध्याची इयत्ता">
                      <select className={`${inputCls} cursor-pointer`} value={form.iyatta} onChange={update("iyatta")}>
                        {["८ वी", "९ वी", "१० वी"].map((s) => (
                          <option key={s} className="bg-maroon-deep">{s}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="माध्यम">
                      <select className={`${inputCls} cursor-pointer`} value={form.madhyam} onChange={update("madhyam")}>
                        {MADHYAME.map((m) => (
                          <option key={m} className="bg-maroon-deep">{m}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                </div>

                <button
                  onClick={submit}
                  disabled={busy}
                  className="group mt-8 flex w-full items-center justify-center gap-2.5 rounded-lg bg-gold py-4 text-[16px] font-bold text-maroon-deep transition-all duration-300 hover:bg-gold-light disabled:opacity-60"
                >
                  <QrCode size={18} />
                  {busy ? "हॉल तिकीट तयार होत आहे…" : "QR हॉल तिकीट मिळवा"}
                  <ArrowLeft size={16} className="rotate-180 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <p className="mt-3 text-center text-[12.5px] text-cream/40">
                  डेमो फॉर्म · Express राउटला जोडल्यावर नोंदी साठवल्या जातील
                </p>
              </>
            ) : (
              <div>
                <div className="flex items-center gap-2.5 border-b border-cream/12 pb-5">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-leaf/25">
                    <Check size={15} className="text-green-200" strokeWidth={3} />
                  </span>
                  <span className="text-[15px] font-semibold text-cream">हॉल तिकीट तयार झाले</span>
                </div>

                <div className="mt-6 overflow-hidden rounded-xl bg-cream text-ink">
                  <div className="flex items-center gap-3 bg-maroon-deep px-5 py-3.5">
                    <img src="/img/logo.png" alt="" className="h-12 w-auto" />
                    <div>
                      <p className="font-display text-[17px] leading-tight text-cream">वानखेडे कोचिंग क्लासेस</p>
                      <p className="mt-0.5 text-[12px] text-gold">शिष्यवृत्ती परीक्षा · {PARIKSHA.tarikh}</p>
                    </div>
                  </div>

                  <div className="flex gap-5 px-5 py-5">
                    <dl className="min-w-0 flex-1 space-y-3.5">
                      {[
                        ["विद्यार्थ्याचे नाव", ticket.nav],
                        ["मोबाईल", mr(ticket.mobile)],
                        ["इयत्ता व माध्यम", `${ticket.iyatta} · ${ticket.madhyam}`],
                        ["बैठक क्रमांक", ticket.seat],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-[12px] text-ink/50">{k}</dt>
                          <dd className="truncate text-[15.5px] font-semibold">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="shrink-0 text-center">
                      <QrNaksha seed={ticket.id + ticket.nav} />
                      <p className="mt-2 font-num text-[14px] font-semibold tracking-wide">{ticket.id}</p>
                    </div>
                  </div>

                  <div className="perforation h-3 w-full text-cream" style={{ backgroundColor: "#3D0C0C" }} />
                  <p className="px-5 py-3 text-[12.5px] leading-relaxed text-ink/55">
                    {SANSTHA.patta}, {SANSTHA.shahar} येथे {PARIKSHA.hajeri} उपस्थित राहावे. पेन आणि
                    शाळेचे ओळखपत्र सोबत आणावे.
                  </p>
                </div>

                <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => window.print()}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border-2 border-cream/25 py-3.5 text-[14.5px] font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
                  >
                    <Printer size={16} /> प्रिंट काढा
                  </button>
                  <button
                    onClick={() => { setTicket(null); setForm(RIKAME); }}
                    className="flex-1 rounded-lg border-2 border-cream/25 py-3.5 text-[14.5px] font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
                  >
                    दुसऱ्या विद्यार्थ्याची नोंदणी
                  </button>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
