"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { SectionHeading, Slider, Stat } from "@/components/draft/Controls";
import { K, UNCONFIGURED, active, query, schedule } from "./reserve";

export const SET_BLOCK = 100;
const TARGETS = [0, 5, 100] as const;

export default function ReserveScheduleSection() {
  const { t } = useLanguage();
  const [target, setTarget] = useState<number>(100);
  const [block, setBlock] = useState(SET_BLOCK);

  // The account is unconfigured, then calls setReserveBalance(target) in block 100.
  const record = schedule(UNCONFIGURED, SET_BLOCK, target)!;
  const [activeReserve, pendingReserve, validFrom] = query(record, block);
  const canSetAgain = schedule(record, block, target) !== null;

  return (
    <section className="py-20 sm:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title={t("mip23.schedule.title")} subtitle={t("mip23.schedule.subtitle")} />

        <div className="rounded-2xl border border-border bg-surface-elevated p-4 sm:p-5 mb-4 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] tracking-widest uppercase text-text-tertiary">
              {t("mip23.schedule.newReserve")}
            </span>
            {TARGETS.map((value) => (
              <button
                key={value}
                onClick={() => setTarget(value)}
                aria-pressed={value === target}
                className={`font-mono text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  value === target
                    ? "bg-text-primary text-surface border-text-primary"
                    : "bg-surface text-text-secondary border-border hover:border-text-tertiary"
                }`}
              >
                {value} MON
              </button>
            ))}
          </div>
          <Slider
            label={t("mip23.schedule.block")}
            display={String(block)}
            value={block}
            min={SET_BLOCK}
            max={SET_BLOCK + 2 * K}
            step={1}
            onChange={setBlock}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Stat
            label={t("mip23.schedule.active")}
            value={`${active(record, block)} MON`}
            note={block < record.validFrom ? t("mip23.schedule.activeBefore") : t("mip23.schedule.activeAfter")}
          />
          <Stat
            label="getReserveBalance"
            value={`(${activeReserve}, ${pendingReserve}, ${validFrom})`}
            note={t("mip23.schedule.queryNote")}
          />
          <Stat
            label={t("mip23.schedule.setAgain")}
            value={canSetAgain ? t("mip23.schedule.succeeds") : t("mip23.schedule.fails")}
            bad={!canSetAgain}
            note={
              block === SET_BLOCK
                ? t("mip23.schedule.sameBlock")
                : canSetAgain
                  ? t("mip23.schedule.afterActivation")
                  : t("mip23.schedule.locked")
            }
          />
        </div>

        <p className="text-sm text-text-secondary text-center mt-6 max-w-2xl mx-auto leading-relaxed">
          {t("mip23.schedule.note")}
        </p>
      </div>
    </section>
  );
}
