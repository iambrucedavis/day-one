"use client";

import { motion } from "framer-motion";
import type { UIBlock, UISpec } from "@/lib/schemas";
import { ProfileWizard } from "./blocks/ProfileWizard";
import { ProgressRing } from "./blocks/ProgressRing";
import { BenefitsSelector } from "./blocks/BenefitsSelector";
import { EquipmentChecklist } from "./blocks/EquipmentChecklist";
import { TeamCard } from "./blocks/TeamCard";
import { ScheduleTimeline } from "./blocks/ScheduleTimeline";

/**
 * The component registry. Each block type maps to one interactive component.
 * Switching on the discriminated union gives full type-narrowing on props —
 * no casts, exhaustive by construction.
 */
function renderBlock(block: UIBlock) {
  switch (block.type) {
    case "profile_wizard":
      return <ProfileWizard {...block.props} />;
    case "progress_ring":
      return <ProgressRing {...block.props} />;
    case "benefits_selector":
      return <BenefitsSelector {...block.props} />;
    case "equipment_checklist":
      return <EquipmentChecklist {...block.props} />;
    case "team_card":
      return <TeamCard {...block.props} />;
    case "schedule_timeline":
      return <ScheduleTimeline {...block.props} />;
    default: {
      const _exhaustive: never = block;
      return _exhaustive;
    }
  }
}

/**
 * Renders a UI spec: a friendly lead-in, then the typed blocks, each mounting
 * its real interactive component. Nothing here is hardcoded to a screen — the
 * spec drives everything.
 */
export function GenerativeSurface({ spec }: { spec: UISpec }) {
  return (
    <div className="flex flex-col gap-5">
      <p className="font-serif text-[18px] italic leading-relaxed text-ink-soft">
        {spec.summary}
      </p>
      {spec.blocks.map((block, i) => (
        <motion.div
          key={`${block.type}-${i}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.09, duration: 0.36, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {renderBlock(block)}
        </motion.div>
      ))}
    </div>
  );
}
