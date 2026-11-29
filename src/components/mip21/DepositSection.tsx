"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { SectionHeading, Slider, Stat } from "@/components/draft/Controls";
import {
  CREATE2_MAX_CODE_SIZE,
  MAX_DEPLOY_CODE_SIZE,
  create2DepositGas,
  createBigDeposit,
} from "./deposit";

const fmt = (n: number) => n.toLocaleString("en-US");

export default function DepositSection() {
  const { t } = useLanguage();
  const [kib, setKib] = useState(256);
  const [baseFee, setBaseFee] = useState(100);

  const size = kib * 1024;
  const create2Gas = create2DepositGas(size);
  const create2Allowed = size <= CREATE2_MAX_CODE_SIZE;
  const big = createBigDeposit(size, baseFee);

  return (
    <section className="py-20 sm:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title={t("mip21.deposit.title")} subtitle={t("mip21.deposit.subtitle")} />

        <div className="rounded-2xl border border-border bg-surface-elevated p-4 sm:p-5 mb-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Slider
            label={t("mip21.deposit.size")}
            display={`${kib} KiB (${fmt(size)} bytes)`}
            value={kib}
            min={8}
            max={MAX_DEPLOY_CODE_SIZE / 1024}
            step={8}
            onChange={setKib}
          />
          <Slider
            label={t("mip21.deposit.baseFee")}
            display={`${baseFee} gwei`}
            value={baseFee}
            min={50}
            max={500}
            step={50}
            onChange={setBaseFee}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="font-mono text-sm font-semibold text-text-primary">CREATE2</p>
            <Stat
              label={t("mip21.deposit.depositGas")}
              value={fmt(create2Gas)}
              bad={!create2Allowed}
              note={
!create2Allowed ? t("mip21.deposit.overLimit") : t("mip21.deposit.allGas")
              }
            />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-sm font-semibold text-text-primary">CREATEBIG</p>
            <Stat label={t("mip21.deposit.depositGas")} value={fmt(big.gas)} note={t("mip21.deposit.gasPart")} />
            <Stat
              label={t("mip21.deposit.depositMon")}
              value={`${big.valueMon.toFixed(4)} MON`}
              note={t("mip21.deposit.monPart")}
            />
          </div>
        </div>

        <p className="text-sm text-text-secondary text-center mt-6 max-w-2xl mx-auto leading-relaxed">
          {t("mip21.deposit.note")}
        </p>
      </div>
    </section>
  );
}
