"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

/**
 * A titled list of label/text rows read from `${ns}.${section}`. With
 * `numbered`, the rows are steps and show their position.
 */
export default function RowsSection({
  ns,
  section,
  rows,
  numbered = false,
  alt = false,
}: {
  ns: string;
  section: string;
  rows: readonly string[];
  numbered?: boolean;
  alt?: boolean;
}) {
  const { t } = useLanguage();
  const base = `${ns}.${section}`;
  const List = numbered ? "ol" : "ul";

  return (
    <section className={`py-20 sm:py-28 px-6 ${alt ? "bg-surface-alt" : ""}`}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 text-center"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-3">{t(`${base}.title`)}</h2>
          <p className="text-base text-text-secondary font-light max-w-xl mx-auto leading-relaxed">
            {t(`${base}.subtitle`)}
          </p>
        </motion.div>

        <List className="space-y-2">
          {rows.map((row, i) => (
            <li
              key={row}
              className="grid grid-cols-1 sm:grid-cols-[13rem_1fr] gap-1 sm:gap-4 rounded-xl border border-border bg-surface-elevated px-4 py-3"
            >
              <p className="font-mono text-sm font-semibold text-text-primary break-words">
                {numbered && <span className="text-text-tertiary">{i + 1}. </span>}
                {t(`${base}.rows.${row}.label`)}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">{t(`${base}.rows.${row}.text`)}</p>
            </li>
          ))}
        </List>
        <p className="font-mono text-[11px] text-text-tertiary text-center mt-6 max-w-xl mx-auto leading-relaxed">
          {t(`${base}.note`)}
        </p>
      </div>
    </section>
  );
}
