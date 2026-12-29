import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  CarFront,
  Check,
  Fuel,
  HelpCircle,
  MoreHorizontal,
  X,
  Settings2,
} from "lucide-react";

const formatEngineSize = (engineCapacityCC) => {
  const cc = Number(engineCapacityCC);
  if (!Number.isFinite(cc) || cc <= 0) return "Not available";
  return `${(cc / 1000).toFixed(1)}L`;
};

const displayValue = (value) =>
  value === null || value === undefined || value === "" ? "Not available" : value;

export default function VehicleLookupResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showQuoteError, setShowQuoteError] = useState(false);
  const vehicle = location.state?.vehicle || location.state?.prefillVehicle;

  if (!vehicle) return <Navigate to="/customer" replace />;

  if (showQuoteError) {
    return <QuoteUnavailableView onHelp={() => navigate("/customer/support")} onOk={() => setShowQuoteError(false)} />;
  }

  const vehicleTitle = vehicle.description || `${vehicle.make || ""} ${vehicle.model || ""}`.trim();
  const transmission = vehicle.transmission || "Not available";
  const fuel = vehicle.fuelType || "Not available";
  const body = vehicle.bodyStyle || "Not available";

  const continueToQuote = () => {
    navigate("/customer/policies/new", {
      state: { prefillVehicle: vehicle },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-white text-[#17152b]">
      <header className="shrink-0 border-b border-[#dedde4] bg-white">
        <div className="flex items-center justify-between px-[22px] pb-5 pt-[calc(env(safe-area-inset-top,0px)+16px)]">
          <button
            type="button"
            onClick={() => navigate("/customer")}
            aria-label="Close vehicle details"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#dedde4] bg-white"
          >
            <X size={29} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="More options"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#dedde4] bg-white"
          >
            <MoreHorizontal size={25} />
          </button>
        </div>

        <div className="px-[22px] pb-6">
          <h1 className="max-w-[90%] text-[29px] font-extrabold leading-[1.15] tracking-[-0.02em]">
            {vehicleTitle}
          </h1>
          <p className="mt-2 text-[18px] tracking-[0.02em] text-[#777487]">
            {vehicle.registration}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <StatusBadge label="MOT" />
            <StatusBadge label="Tax" />
          </div>
        </div>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto pb-32">
        <section className="grid grid-cols-3 border-b border-[#dedde4] px-3 py-8">
          <VehicleFact icon={<Settings2 size={30} strokeWidth={2.6} />} value={transmission} />
          <VehicleFact icon={<Fuel size={29} fill="currentColor" />} value={fuel} />
          <VehicleFact icon={<CarFront size={31} />} value={body} />
        </section>

        <section className="px-[22px] py-8">
          <h2 className="text-[23px] font-extrabold">Specs</h2>
          <dl className="mt-6 space-y-[22px]">
            <SpecRow label="Variant" value={displayValue(vehicle.variant || vehicle.model)} />
            <SpecRow label="Year" value={displayValue(vehicle.year)} />
            <SpecRow label="Colour" value={displayValue(vehicle.colour)} />
            <SpecRow label="Doors" value={vehicle.numberOfDoors ? `${vehicle.numberOfDoors} Doors` : "Not available"} />
            <SpecRow label="Engine" value={formatEngineSize(vehicle.engineCapacityCC)} />
          </dl>
        </section>
      </main>

      <div className="absolute inset-x-0 bottom-0 bg-white px-[22px] pb-[max(24px,calc(env(safe-area-inset-bottom,0px)+14px))] pt-5">
        <button
          type="button"
          onClick={continueToQuote}
          className="w-full rounded-full bg-[#6544e2] px-6 py-[17px] text-[18px] font-bold text-white shadow-[0_5px_14px_rgba(101,68,226,.18)] transition-colors active:bg-[#5133c7]"
        >
          Get a quote
        </button>
      </div>
    </div>
  );
}

function StatusBadge({ label }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f8ef] px-3 py-1.5 text-[14px] font-semibold text-[#168451]">
      <Check size={15} strokeWidth={2.8} />
      {label}
    </span>
  );
}

function VehicleFact({ icon, value }) {
  return (
    <div className="flex min-w-0 flex-col items-center text-center">
      <span className="flex h-9 items-center justify-center text-black">{icon}</span>
      <span className="mt-3 max-w-full truncate px-1 text-[17px] text-[#17152b]">{value}</span>
    </div>
  );
}

function SpecRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-6 text-[17px]">
      <dt className="shrink-0 text-[#777487]">{label}</dt>
      <dd className="max-w-[65%] text-right text-[#17152b]">{value}</dd>
    </div>
  );
}

function QuoteUnavailableView({ onHelp, onOk }) {
  return (
    <div className="fixed inset-0 z-[70] flex flex-col overflow-hidden bg-white text-[#17152b]">
      <div className="flex shrink-0 justify-end px-[22px] pb-3 pt-[calc(env(safe-area-inset-top,0px)+16px)]">
        <button type="button" onClick={onHelp} aria-label="Get help" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#dedde4] bg-white">
          <HelpCircle size={24} strokeWidth={1.8} />
        </button>
      </div>
      <main className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 pb-28 text-center">
        <h1 className="text-[29px] font-extrabold leading-tight">Sorry, we can&apos;t insure you</h1>
        <p className="mt-5 max-w-[520px] text-[17px] leading-[1.45] text-[#777487]">
          Something went wrong while preparing your quote. Please try again later or chat to us if you have any questions.
        </p>
        <button type="button" onClick={onHelp} className="mt-7 text-[16px] font-bold text-[#6544e2]">Learn more about who we can cover</button>
      </main>
      <div className="absolute inset-x-0 bottom-0 bg-white px-[22px] pb-[max(24px,calc(env(safe-area-inset-bottom,0px)+14px))] pt-5">
        <button type="button" onClick={onOk} className="w-full rounded-full bg-[#6544e2] px-6 py-[17px] text-[18px] font-bold text-white">OK</button>
      </div>
    </div>
  );
}
