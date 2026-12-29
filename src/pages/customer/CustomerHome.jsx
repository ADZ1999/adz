import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, MoreHorizontal, Search } from "lucide-react";
import PlateSearchBar from "../../components/customer/PlateSearchBar";
import CarBrandIcon from "../../components/customer/CarBrandIcon";

const RECENTLY_VIEWED_KEY = "customer_recently_viewed_vehicles";

function readRecentlyViewed() {
  try {
    const items = JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY) || "[]");
    return Array.isArray(items) ? items.slice(0, 12) : [];
  } catch {
    return [];
  }
}

function saveRecentlyViewed(items) {
  try {
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(items));
  } catch {
    // The page still works when browser storage is unavailable.
  }
}

export default function CustomerHome() {
  const navigate = useNavigate();
  const [recentlyViewed, setRecentlyViewed] = useState(readRecentlyViewed);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleVehicleFound = useCallback((vehicle) => {
    setRecentlyViewed((current) => {
      const next = [
        vehicle,
        ...current.filter((item) => item.registration !== vehicle.registration),
      ].slice(0, 12);
      saveRecentlyViewed(next);
      return next;
    });
  }, []);

  const removeRecent = (registration) => {
    setRecentlyViewed((current) => {
      const next = current.filter((item) => item.registration !== registration);
      saveRecentlyViewed(next);
      return next;
    });
  };

  const openVehicle = (vehicle) => {
    navigate("/customer/vehicles/lookup-result", { state: { vehicle } });
  };

  return (
    <main className="cuvva-home-page min-h-[calc(100dvh-env(safe-area-inset-top,0px))] bg-[#f1f1f4] pb-28 text-[#10102f]">
      <div className="flex min-h-[76px] items-center justify-end px-8 pt-3">
        <div className="relative">
          <button
            type="button"
            aria-label="More options"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[#d7d7dc] bg-white/80 text-[#17152b]"
          >
            <MoreHorizontal size={26} />
          </button>
          {menuOpen && (
            <>
              <button aria-label="Close menu" className="fixed inset-0 z-30" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 z-40 mt-2 w-44 overflow-hidden rounded-2xl border border-[#e6e5ea] bg-white py-1 shadow-xl">
                <button onClick={() => { setMenuOpen(false); navigate("/customer/support"); }} className="w-full px-4 py-3 text-left text-sm font-semibold">Help centre</button>
                <button onClick={() => { setMenuOpen(false); navigate("/customer/support"); }} className="w-full px-4 py-3 text-left text-sm font-semibold">Chat to us</button>
              </div>
            </>
          )}
        </div>
      </div>

      <h1 className="px-8 pt-2 text-[27px] font-extrabold leading-tight tracking-[-.04em]">Get insured</h1>

      <div className="mt-7">
        <PlateSearchBar onVehicleFound={handleVehicleFound} />
      </div>

      {recentlyViewed.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 px-8 text-[15px] font-semibold text-[#696978]">Recently viewed</h2>
          <div className="flex gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {recentlyViewed.map((vehicle, index) => {
              const name = [vehicle.make, vehicle.model].filter(Boolean).join(" ") || "Your vehicle";
              return (
                <div key={vehicle.registration || vehicle._id || index} className="relative flex min-h-[100px] w-[min(62vw,300px)] shrink-0 items-center gap-4 rounded-[27px] bg-white px-4 py-4 shadow-[0_2px_12px_rgba(30,24,60,.025)]">
                  <button type="button" onClick={() => openVehicle(vehicle)} className="flex min-w-0 flex-1 items-center gap-4 text-left">
                    <CarBrandIcon make={vehicle.make} imageUrl={vehicle.imageUrl} size={54} />
                    <span className="min-w-0">
                      <span className="block truncate text-[16px] font-bold text-[#10102f]">{vehicle.ownerLabel || name}</span>
                      <span className="mt-1 block truncate text-[14px] text-[#777784]">{vehicle.registration}</span>
                    </span>
                  </button>
                  <button type="button" aria-label="Remove recently viewed vehicle" onClick={() => removeRecent(vehicle.registration)} className="absolute right-3 top-2 text-[22px] leading-none text-[#9696a0]">×</button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="mx-4 mt-8 rounded-[34px] bg-white px-6 pb-7 pt-7 shadow-[0_3px_18px_rgba(30,24,60,.025)]">
        <div className="flex h-[205px] items-center justify-center" aria-hidden="true">
          <svg viewBox="0 0 280 190" className="h-[184px] w-[260px]" fill="none">
            <rect x="28" y="77" width="166" height="55" rx="9" fill="#fff" stroke="#17152b" strokeWidth="2.5"/>
            <rect x="36" y="84" width="30" height="41" rx="3" fill="#b9adfa"/>
            <rect x="71" y="84" width="106" height="41" rx="2" fill="#f0efff"/>
            <path d="M177 84h8v41h-8" fill="#fff" stroke="#17152b" strokeWidth="2"/>
            <circle cx="171" cy="91" r="57" fill="#fff" stroke="#17152b" strokeWidth="3"/>
            <circle cx="171" cy="91" r="52" stroke="#6544e2" strokeWidth="9"/>
            <path d="M210 134l28 45" stroke="#6544e2" strokeWidth="13" strokeLinecap="round"/>
            <text x="142" y="101" fill="#6544e2" fontSize="26" fontWeight="800">8TE</text>
          </svg>
        </div>

        <h2 className="mt-1 text-center text-[21px] font-extrabold leading-snug tracking-[-.035em] text-[#10102f]">
          Get insured from 1 hour up to 28 days
        </h2>

        <ul className="mx-auto mt-7 max-w-[390px] space-y-5">
          {["Only pay for what you need", "Get insured in minutes", "Fully comprehensive cover"].map((item) => (
            <li key={item} className="flex items-center gap-4 text-[16px] text-[#17152b]">
              <Check size={23} strokeWidth={3} className="shrink-0 text-[#6544e2]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => document.querySelector('.cuvva-home-page input')?.focus()}
          className="mt-8 w-full rounded-full bg-[#6544e2] px-6 py-[17px] text-[17px] font-bold text-white shadow-[0_5px_14px_rgba(101,68,226,.18)] active:bg-[#5133c7]"
        >
          Get a quote
        </button>
      </section>
    </main>
  );
}
