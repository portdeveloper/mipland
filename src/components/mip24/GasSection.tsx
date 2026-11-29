"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { SectionHeading, Slider, Stat } from "@/components/draft/Controls";
import { GAS_BASE, PK_LEN, SIG_LEN, inputLength, verifyGas } from "./gas";

const fmt = (n: number) => n.toLocaleString("en-US");

// Gas figures from the spec's Motivation table.
export const COMPARISON = [
  { key: "avg", precompile: 36_000, contract: 443_055, ratio: "12.3×" },
  { key: "worst", precompile: 36_000, contract: 796_684, ratio: "22.1×" },
  { key: "avgCalldata", precompile: 336_520, contract: 590_263, ratio: "1.75×" },
  { key: "worstCalldata", precompile: 336_520, contract: 943_892, ratio: "2.80×" },
] as const;

export default function GasSection() {
  const { t } = useLanguage();
  const [messageLength, setMessageLength] = useState(32);
  const length = inputLength(messageLength);

  return (
    <section className="py-20 sm:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title={t("mip24.gas.title")} subtitle={t("mip24.gas.subtitle")} />

        <div className="rounded-2xl border border-border bg-surface-elevated p-4 sm:p-5 mb-4">
          <Slider
            label={t("mip24.gas.message")}
            display={`${fmt(messageLength)} bytes`}
            value={messageLength}
            min={0}
            max={4096}
            step={32}
            onChange={setMessageLength}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Stat
            label={t("mip24.gas.input")}
            value={`${fmt(length)} bytes`}
            note={`${PK_LEN} + ${fmt(SIG_LEN)} + ${fmt(messageLength)}`}
          />
          <Stat label={t("mip24.gas.cost")} value={fmt(verifyGas(length))} note={t("mip24.gas.costNote")} />
          <Stat label={t("mip24.gas.base")} value={fmt(GAS_BASE)} note={t("mip24.gas.baseNote")} />
        </div>

        <div className="rounded-2xl border border-border bg-surface-elevated p-4 sm:p-5 overflow-x-auto">
          <table className="w-full font-mono text-xs">
            <thead>
              <tr className="text-left text-text-tertiary">
                <th className="font-normal pb-2 pr-3">{t("mip24.gas.case")}</th>
                <th className="font-normal pb-2 pr-3 text-right">{t("mip24.gas.withPrecompile")}</th>
                <th className="font-normal pb-2 pr-3 text-right">{t("mip24.gas.withoutPrecompile")}</th>
                <th className="font-normal pb-2 text-right">{t("mip24.gas.ratio")}</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.key} className="border-t border-border-soft">
                  <td className="py-2 pr-3 text-text-primary">{t(`mip24.gas.cases.${row.key}`)}</td>
                  <td className="py-2 pr-3 text-right text-solution-accent">{fmt(row.precompile)}</td>
                  <td className="py-2 pr-3 text-right text-text-secondary">{fmt(row.contract)}</td>
                  <td className="py-2 text-right text-text-primary">{row.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-text-secondary text-center mt-6 max-w-2xl mx-auto leading-relaxed">
          {t("mip24.gas.note")}
        </p>
      </div>
    </section>
  );
}
