import React, { useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarClock,
  Check,
  ChevronRight,
  Clock3,
  FileText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import DurationPickerSheet from "../../components/customer/DurationPickerSheet";
import StartTimePickerSheet from "../../components/customer/StartTimePickerSheet";
import StatementsConfirmationModal from "../../components/customer/StatementsConfirmationModal";
import { calculatePremium, calculateExtensionCost } from "../../utils/calculatePremium";

export default function PolicyQuotePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const vehicle = location.state?.prefillVehicle || {
    make: "Vehicle",
    model: "",
    registration: searchParams.get("plate") || "",
  };

  const [durationHours, setDurationHours] = useState(1);
  const [isDurationSheetOpen, setDurationSheetOpen] = useState(false);
  const [startMode, setStartMode] = useState("immediate");
  const [scheduledStartDate, setScheduledStartDate] = useState(null);
  const [isStartSheetOpen, setStartSheetOpen] = useState(false);
  const [isStatementsModalOpen, setStatementsModalOpen] = useState(false);
  const coverageType = "Comprehensive";

  const quote = useMemo(
    () => calculatePremium({ durationHours, vehicle, coverageType }),
    [durationHours, vehicle],
  );

  const endDate = useMemo(
    () => new Date((startMode === "scheduled" && scheduledStartDate ? scheduledStartDate.getTime() : Date.now()) + durationHours * 60 * 60 * 1000),
    [durationHours, startMode, scheduledStartDate],
  );

  const formatDateTime = (date) => date.toLocaleString([], {
    weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false,
  });

  const durationLabel = durationHours === 1 ? "1 hour" : `${durationHours} hours`;
  const startLabel = startMode === "immediate"
    ? "As soon as you pay"
    : scheduledStartDate
      ? formatDateTime(scheduledStartDate)
      : "Choose a start time";

  const DURATION_TIERS = [1, 2, 3, 6, 24];
  const nextTier = DURATION_TIERS.find((hours) => hours > durationHours);
  const extensionCost = nextTier
    ? calculateExtensionCost({ durationHours, vehicle, coverageType }, nextTier - durationHours)
    : null;

  const handleStatementsConfirm = () => {
    setStatementsModalOpen(false);
    navigate("/customer/policies/photos/front", {
      state: {
        vehicle,
        durationHours,
        coverageType,
        premiumAmount: quote.premiumGBP,
        excess: quote.excess,
      },
    });
  };

  const vehicleName = [vehicle.make, vehicle.model].filter(Boolean).join(" ") || "Your vehicle";

  return (
    <div className="min-h-[calc(100dvh-env(safe-area-inset-top,0px))] bg-[#f7f6fb] pb-8 text-[#17152b]">
      <header className="sticky top-0 z-20 border-b border-[#eceaf2] bg-white/95 px-5 pb-4 pt-3 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[560px] items-center justify-between">
          <button type="button" onClick={() => navigate(-1)} aria-label="Go back" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8e6ef] bg-white text-[#17152b]">
            <ArrowLeft size={19} />
          </button>
          <img src={`${import.meta.env.BASE_URL}cuvva-logo-grey.png`} alt="Cuvva" className="h-6 w-auto object-contain" />
          <span className="w-10" aria-hidden="true" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[560px] px-5 pb-32 pt-7">
        <div className="mb-7">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eeeaff] px-3 py-1.5 text-[12px] font-bold uppercase tracking-[.08em] text-[#6544e2]">
            <Sparkles size={14} /> Your quote
          </div>
          <h1 className="text-[30px] font-extrabold leading-[1.12] tracking-[-.04em] text-[#17152b]">
            Get covered in minutes
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-[#777487]">
            Choose when you need your cover to start and how long you need it for.
          </p>
        </div>

        <section className="rounded-[24px] border border-[#eceaf2] bg-white p-5 shadow-[0_8px_28px_rgba(31,24,66,.045)]">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[12px] font-bold uppercase tracking-[.08em] text-[#9290a0]">Your vehicle</p>
              <h2 className="mt-1 truncate text-[20px] font-extrabold text-[#17152b]">{vehicleName}</h2>
              <p className="mt-1 text-[14px] font-semibold tracking-[.08em] text-[#777487]">{vehicle.registration || "Registration not supplied"}</p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f1edff] text-[#6544e2]">
              <ShieldCheck size={25} />
            </div>
          </div>
          <div className="mt-5 flex items-center gap-2 border-t border-[#f0eef4] pt-4 text-[13px] font-semibold text-[#168451]">
            <Check size={16} strokeWidth={2.8} />
            Fully comprehensive cover
          </div>
        </section>

        <section className="mt-5 overflow-hidden rounded-[24px] border border-[#eceaf2] bg-white shadow-[0_8px_28px_rgba(31,24,66,.045)]">
          <div className="px-5 pb-3 pt-5">
            <h2 className="text-[18px] font-extrabold">Your cover details</h2>
            <p className="mt-1 text-[13px] text-[#777487]">You can change these before continuing.</p>
          </div>
          <button type="button" onClick={() => setStartSheetOpen(true)} className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-[#faf9fd]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f1edff] text-[#6544e2]"><CalendarClock size={21} /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] text-[#777487]">Cover starts</span>
              <span className="mt-0.5 block truncate text-[15px] font-bold text-[#17152b]">{startLabel}</span>
            </span>
            <ChevronRight size={19} className="text-[#9995a8]" />
          </button>
          <div className="mx-5 h-px bg-[#f0eef4]" />
          <button type="button" onClick={() => setDurationSheetOpen(true)} className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-[#faf9fd]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f1edff] text-[#6544e2]"><Clock3 size={21} /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] text-[#777487]">Cover duration</span>
              <span className="mt-0.5 block text-[15px] font-bold text-[#17152b]">{durationLabel}</span>
              <span className="mt-0.5 block text-[12px] text-[#777487]">Ends {formatDateTime(endDate)}</span>
            </span>
            <ChevronRight size={19} className="text-[#9995a8]" />
          </button>
        </section>

        <section className="mt-5 rounded-[24px] border border-[#eceaf2] bg-white p-5 shadow-[0_8px_28px_rgba(31,24,66,.045)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[13px] font-semibold text-[#777487]">Your quote</p>
              <p className="mt-1 text-[34px] font-extrabold tracking-[-.04em] text-[#17152b]">£{quote.premiumGBP.toFixed(2)}</p>
              <p className="mt-1 text-[12px] text-[#777487]">Total price for {durationLabel}</p>
            </div>
            <span className="rounded-full bg-[#e8f8ef] px-3 py-1.5 text-[12px] font-bold text-[#168451]">No hidden fees</span>
          </div>
          <div className="mt-5 space-y-3 border-t border-[#f0eef4] pt-4">
            <IncludedRow text="Fully comprehensive temporary cover" />
            <IncludedRow text={`Cover for ${durationLabel}`} />
            <IncludedRow text={`Excess: £${quote.excess}`} />
          </div>
        </section>

        {nextTier && extensionCost != null && (
          <button type="button" onClick={() => setDurationHours(nextTier)} className="mt-4 flex w-full items-center justify-between gap-3 rounded-2xl border border-[#e6e0ff] bg-[#f0ecff] px-4 py-3.5 text-left">
            <span className="text-[13px] leading-snug text-[#51418e]">Need longer? Get {nextTier} hours for an extra <strong>£{extensionCost.toFixed(2)}</strong>.</span>
            <span className="shrink-0 text-[13px] font-extrabold text-[#6544e2]">Add</span>
          </button>
        )}

        <div className="mt-5 flex gap-3 rounded-2xl bg-[#eeedf3] p-4 text-[12px] leading-relaxed text-[#777487]">
          <FileText size={18} className="mt-0.5 shrink-0 text-[#6544e2]" />
          <p>Before your cover can be confirmed, we’ll ask you to review a few important statements and provide the required vehicle photos.</p>
        </div>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#eceaf2] bg-white/95 px-5 pb-[max(18px,env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[520px] items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[.07em] text-[#9290a0]">Total price</p>
            <p className="text-[24px] font-extrabold leading-tight text-[#17152b]">£{quote.premiumGBP.toFixed(2)}</p>
          </div>
          <button type="button" onClick={() => setStatementsModalOpen(true)} className="min-w-[180px] rounded-full bg-[#6544e2] px-7 py-4 text-[15px] font-extrabold text-white shadow-[0_6px_18px_rgba(101,68,226,.2)] transition-transform active:scale-[.98]">
            Continue
          </button>
        </div>
      </div>

      <DurationPickerSheet
        open={isDurationSheetOpen}
        vehicle={vehicle}
        coverageType={coverageType}
        initialHours={durationHours}
        onClose={() => setDurationSheetOpen(false)}
        onConfirm={(hours) => { setDurationHours(hours); setDurationSheetOpen(false); }}
      />
      <StartTimePickerSheet
        open={isStartSheetOpen}
        initialMode={startMode}
        initialDate={scheduledStartDate}
        onClose={() => setStartSheetOpen(false)}
        onConfirm={(result) => {
          setStartMode(result.mode);
          setScheduledStartDate(result.mode === "scheduled" ? result.date : null);
          setStartSheetOpen(false);
        }}
      />
      <StatementsConfirmationModal
        open={isStatementsModalOpen}
        onClose={() => setStatementsModalOpen(false)}
        onConfirm={handleStatementsConfirm}
      />
    </div>
  );
}

function IncludedRow({ text }) {
  return (
    <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#4f4d5e]">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e8f8ef] text-[#168451]"><Check size={13} strokeWidth={3} /></span>
      {text}
    </div>
  );
}
