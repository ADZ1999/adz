import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Menu, ShieldCheck, Clock3, CheckCircle2 } from "lucide-react";

const sections = [
  { title: "Temporary car insurance", body: "Flexible cover for the moments you need to get behind the wheel." },
  { title: "Borrowing a car?", body: "Get short-term cover for a car that belongs to someone else." },
  { title: "A little more freedom", body: "Choose cover for the time you need, without committing to an annual policy." },
];

export default function CustomerHome() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const goToQuote = () => navigate("/customer/policies/new");

  return (
    <main className="min-h-screen bg-[#f7f7f8] text-[#17152b]">
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <button type="button" onClick={() => navigate("/customer")} aria-label="Home" className="flex items-center">
            <img src={`${import.meta.env.BASE_URL}cuvva-logo-grey.png`} alt="Cuvva" className="h-7 w-auto object-contain" />
          </button>
          <nav className="hidden items-center gap-8 text-[14px] font-semibold text-[#363544] md:flex">
            <a href="#how-it-works" className="hover:text-[#6544e2]">How it works</a>
            <a href="#cover" className="hover:text-[#6544e2]">Our cover</a>
            <button type="button" onClick={() => navigate("/customer/support")} className="hover:text-[#6544e2]">Help</button>
          </nav>
          <div className="flex items-center gap-3">
            <button type="button" onClick={goToQuote} className="rounded-full bg-[#6544e2] px-5 py-3 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#5133c7]">
              Get a quote <ArrowRight size={16} className="ml-1 inline" />
            </button>
            <button type="button" aria-label="Open menu" onClick={() => setMenuOpen(v => !v)} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e5e4e9] bg-white md:hidden">
              <Menu size={21} />
            </button>
          </div>
        </div>
        {menuOpen && <div className="border-t border-[#eeeef1] bg-white px-6 py-4 md:hidden">
          <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-semibold">How it works</a>
          <a href="#cover" onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-semibold">Our cover</a>
          <button onClick={() => navigate("/customer/support")} className="block py-2 text-sm font-semibold">Help</button>
        </div>}
      </header>

      <section className="relative overflow-hidden bg-[#f0edff]">
        <div className="mx-auto grid min-h-[570px] max-w-[1240px] items-center gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="relative z-10 max-w-[600px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-[13px] font-bold text-[#6544e2]">
              <ShieldCheck size={16} /> Flexible temporary car insurance
            </div>
            <h1 className="text-[clamp(42px,6vw,72px)] font-extrabold leading-[.99] tracking-[-.065em] text-[#17152b]">
              Car insurance for the moments that matter.
            </h1>
            <p className="mt-7 max-w-[490px] text-[18px] leading-[1.65] text-[#5d5a70]">
              Get short-term comprehensive cover when you need it. Choose your dates, get a price and get on your way.
            </p>
            <button type="button" onClick={goToQuote} className="mt-9 rounded-full bg-[#6544e2] px-8 py-[18px] text-[16px] font-extrabold text-white shadow-[0_10px_24px_rgba(101,68,226,.2)] transition hover:-translate-y-0.5 hover:bg-[#5133c7]">
              Get a quote <ArrowRight size={18} className="ml-2 inline" />
            </button>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[13px] font-semibold text-[#555267]">
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-[#6544e2]" /> Fully comprehensive options</span>
              <span className="inline-flex items-center gap-2"><Clock3 size={17} className="text-[#6544e2]" /> Flexible cover lengths</span>
            </div>
          </div>
          <div className="relative mx-auto flex w-full max-w-[540px] items-center justify-center">
            <div className="absolute h-[390px] w-[390px] rounded-full bg-[#ded6ff] blur-[1px]" />
            <div className="relative w-full rounded-[36px] border border-white/80 bg-white p-5 shadow-[0_30px_80px_rgba(62,45,130,.12)] sm:p-7">
              <div className="rounded-[26px] bg-[#f6f4ff] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold uppercase tracking-[.1em] text-[#77738d]">Your next journey</span>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#6544e2]">Cover made simple</span>
                </div>
                <div className="mt-8 flex h-[190px] items-center justify-center">
                  <svg viewBox="0 0 440 220" className="w-full max-w-[430px]" fill="none" aria-label="Illustration of a car">
                    <ellipse cx="220" cy="185" rx="170" ry="13" fill="#ded9f3"/>
                    <path d="M77 145l20-49c7-17 21-27 40-30l58-10c17-3 35-1 49 7l58 34 45 10c17 4 28 18 28 35v24H65v-9c0-7 5-12 12-12z" fill="#6544e2"/>
                    <path d="M150 75l-24 58h112V72l-18-10c-9-5-21-7-33-5l-37 7zM252 76v57h100l-8-22-42-10-50-25z" fill="#e8e3ff"/>
                    <path d="M65 143h314" stroke="#17152b" strokeWidth="5" strokeLinecap="round"/>
                    <circle cx="132" cy="166" r="27" fill="#17152b"/><circle cx="132" cy="166" r="12" fill="#fff"/>
                    <circle cx="320" cy="166" r="27" fill="#17152b"/><circle cx="320" cy="166" r="12" fill="#fff"/>
                    <path d="M75 143h-18m319 0h14" stroke="#17152b" strokeWidth="5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="mt-5 rounded-2xl bg-white p-4">
                  <p className="text-[12px] font-semibold text-[#858197]">Temporary cover, on your terms</p>
                  <p className="mt-1 text-[20px] font-extrabold tracking-tight">Ready when you are.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8">
        <div className="max-w-[650px]">
          <p className="text-[13px] font-extrabold uppercase tracking-[.13em] text-[#6544e2]">Simple from start to finish</p>
          <h2 className="mt-4 text-[38px] font-extrabold leading-tight tracking-[-.05em] sm:text-[48px]">A few steps and you’re ready to go.</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {["Tell us about the car", "Choose when you need cover", "Review your quote and continue"].map((item, i) => (
            <div key={item} className="rounded-[28px] border border-[#eceaf2] bg-white p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eeeaff] text-[16px] font-extrabold text-[#6544e2]">0{i+1}</span>
              <h3 className="mt-6 text-[20px] font-extrabold">{item}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#777487]">A clear, straightforward journey designed to help you find the cover you need.</p>
            </div>
          ))}
        </div>
      </section>

      <section id="cover" className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <p className="text-[13px] font-extrabold uppercase tracking-[.13em] text-[#6544e2]">Cover that fits around you</p>
          <h2 className="mt-4 max-w-[700px] text-[38px] font-extrabold leading-tight tracking-[-.05em] sm:text-[48px]">The right cover for the drive ahead.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {sections.map((section) => <article key={section.title} className="rounded-[28px] bg-[#f7f6fb] p-7">
              <ShieldCheck size={27} className="text-[#6544e2]" />
              <h3 className="mt-6 text-[20px] font-extrabold">{section.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#777487]">{section.body}</p>
            </article>)}
          </div>
          <div className="mt-12 rounded-[30px] bg-[#17152b] px-7 py-10 text-white sm:flex sm:items-center sm:justify-between sm:px-10">
            <div><h3 className="text-[28px] font-extrabold tracking-tight">Ready to get moving?</h3><p className="mt-2 text-[14px] text-white/70">Start your quote in just a few steps.</p></div>
            <button type="button" onClick={goToQuote} className="mt-6 rounded-full bg-white px-7 py-4 text-[15px] font-extrabold text-[#6544e2] sm:mt-0">Get a quote <ArrowRight size={17} className="ml-2 inline" /></button>
          </div>
        </div>
      </section>

      <footer className="bg-[#f7f7f8] px-5 py-10 text-center text-[12px] text-[#777487]">
        <img src={`${import.meta.env.BASE_URL}cuvva-logo-grey.png`} alt="Cuvva" className="mx-auto mb-4 h-6 w-auto" />
        <p>Temporary motor insurance. Terms, eligibility and cover limits apply.</p>
      </footer>
    </main>
  );
}
