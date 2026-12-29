import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";
import { MoreHorizontal, Check } from "lucide-react";

import PlateSearchBar from "../../components/customer/PlateSearchBar";
import RecentlyViewedSection from "../../components/customer/RecentlyViewedSection";
import BuyAgainSection from "../../components/customer/BuyAgainSection";

import { httpClient } from "../../app/api/httpClient";

const RECENTLY_VIEWED_KEY = "customer_recently_viewed_vehicles";
const MAX_RECENT = 50;

const getStoredRecentlyViewed = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
};

export default function CustomerHome() {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState(getStoredRecentlyViewed);
  const [buyAgainVehicles, setBuyAgainVehicles] = useState([]);
  const [buyAgainLoading, setBuyAgainLoading] = useState(true);

  const handleSupportNav = () => {
    setShowDropdown(false);
    navigate("/customer/support");
  };

  const handleVehicleFound = useCallback((vehicle) => {
    setRecentlyViewed((previous) =>
      [vehicle, ...previous.filter((item) => item._id !== vehicle._id)].slice(0, MAX_RECENT)
    );
  }, []);

  const handleDismissRecent = useCallback((vehicleId) => {
    setRecentlyViewed((previous) => {
      const next = previous.filter((vehicle) => vehicle._id !== vehicleId);
      try {
        localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
      } catch {
        // Keep the UI working when storage is unavailable.
      }
      return next;
    });
  }, []);

  useEffect(() => {
    let mounted = true;
    const fetchExpiredPolicyVehicles = async () => {
      setBuyAgainLoading(true);
      try {
        const response = await httpClient.get("/api/policies/my");
        if (!mounted) return;
        const policies = response.data?.policies || [];
        const expiredPolicies = policies
          .filter((policy) => policy.status === "Expired" && policy.vehicleId)
          .sort((first, second) => new Date(second.endDate) - new Date(first.endDate));
        const seen = new Set();
        const vehicles = [];
        for (const policy of expiredPolicies) {
          const vehicle = policy.vehicleId;
          if (seen.has(vehicle._id)) continue;
          seen.add(vehicle._id);
          vehicles.push({
            _id: vehicle._id,
            registration: vehicle.registration,
            make: vehicle.make,
            model: vehicle.model,
            ownerLabel: `${vehicle.make} ${vehicle.model}`,
            relationship: "Owner",
          });
        }
        setBuyAgainVehicles(vehicles);
      } catch {
        if (mounted) setBuyAgainVehicles([]);
      } finally {
        if (mounted) setBuyAgainLoading(false);
      }
    };
    fetchExpiredPolicyVehicles();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="cuvva-home-page pb-32">
      <div className="flex items-start justify-end px-4 pt-3 min-h-12">
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowDropdown((current) => !current)}
            aria-label="More options"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dedde4] bg-white"
          >
            <MoreHorizontal size={23} className="text-[#17152b]" />
          </button>
          {showDropdown && (
            <>
              <button type="button" aria-label="Close menu" className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
              <div className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-[#e8e6ef] bg-white py-1.5 shadow-xl">
                <button type="button" onClick={handleSupportNav} className="w-full px-4 py-2.5 text-left text-[15px] font-semibold text-[#17152b] hover:bg-[#f5f3fa]">Help centre</button>
                <button type="button" onClick={handleSupportNav} className="w-full px-4 py-2.5 text-left text-[15px] font-semibold text-[#17152b] hover:bg-[#f5f3fa]">Chat to us</button>
              </div>
            </>
          )}
        </div>
      </div>

      <h1 className="mt-3 px-4 text-[26px] font-extrabold leading-none tracking-tight text-[#17152b]">
        Get insured
      </h1>

      <div className="pt-7">
        <PlateSearchBar onVehicleFound={handleVehicleFound} />
      </div>

      <RecentlyViewedSection vehicles={recentlyViewed} onDismiss={handleDismissRecent} />

      <section className="mx-4 mt-7 rounded-[34px] bg-white px-6 pb-6 pt-8 shadow-[0_3px_18px_rgba(30,24,60,.035)]">
        <div className="flex h-[190px] items-center justify-center" aria-hidden="true">
          <svg viewBox="0 0 260 190" className="h-[170px] w-[240px]" fill="none">
            <rect x="26" y="76" width="168" height="55" rx="10" fill="#fff" stroke="#17152b" strokeWidth="2.5"/>
            <rect x="35" y="82" width="31" height="43" rx="3" fill="#b9adfa"/>
            <rect x="70" y="82" width="107" height="43" rx="2" fill="#f0efff"/>
            <path d="M177 83h8v42h-8" fill="#fff" stroke="#17152b" strokeWidth="2"/>
            <circle cx="164" cy="91" r="57" fill="#fff" stroke="#17152b" strokeWidth="3"/>
            <circle cx="164" cy="91" r="52" fill="none" stroke="#6544e2" strokeWidth="9"/>
            <path d="M203 133l29 45" stroke="#6544e2" strokeWidth="13" strokeLinecap="round"/>
            <text x="135" y="101" fill="#6544e2" fontSize="26" fontWeight="800">8TE</text>
          </svg>
        </div>
        <h2 className="mt-1 text-center text-[21px] font-extrabold leading-snug tracking-[-.03em] text-[#17152b]">
          Get insured from 1 hour up to 28 days
        </h2>
        <ul className="mx-auto mt-7 max-w-[390px] space-y-5">
          {["Only pay for what you need", "Get insured in minutes", "Fully comprehensive cover"].map((item) => (
            <li key={item} className="flex items-center gap-4 text-[16px] text-[#17152b]">
              <Check size={22} strokeWidth={3} className="shrink-0 text-[#6544e2]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => document.querySelector(".cuvva-home-page input")?.focus()}
          className="mt-7 w-full rounded-full bg-[#6544e2] px-6 py-[17px] text-[17px] font-bold text-white shadow-[0_5px_14px_rgba(101,68,226,.18)]"
        >
          Get a quote
        </button>
      </section>

      <BuyAgainSection vehicles={buyAgainVehicles} loading={buyAgainLoading} />
    </div>
  );
}
