import { z } from "zod";

/**
 * The UI spec is the structured payload the model returns. It is an ordered
 * list of typed blocks — each block names a component and carries its props.
 * The app renders real interactive components from this; it never renders a
 * chat transcript.
 *
 * Zod is the runtime gate (the TypeScript-native equivalent of Pydantic).
 * Anthropic tool-use forces JSON shape; `UISpec.safeParse` enforces the
 * per-block contract after the tool call returns.
 */

export const TaskStatus = z.enum(["done", "active", "todo"]);
export type TaskStatus = z.infer<typeof TaskStatus>;

/* 1 — profile_wizard: a multi-step form */
const WizardField = z.object({
  id: z.string(),
  label: z.string(),
  kind: z.enum(["text", "select", "date"]),
  options: z.array(z.string()).optional(),
  placeholder: z.string().optional(),
});
export const ProfileWizardBlock = z.object({
  type: z.literal("profile_wizard"),
  props: z.object({
    heading: z.string(),
    steps: z
      .array(z.object({ title: z.string(), fields: z.array(WizardField).min(1) }))
      .min(1),
  }),
});

/* 2 — progress_ring: an onboarding completion ring + task list */
export const ProgressRingBlock = z.object({
  type: z.literal("progress_ring"),
  props: z.object({
    heading: z.string(),
    tasks: z.array(z.object({ label: z.string(), status: TaskStatus })).min(1),
  }),
});

/* 3 — benefits_selector: pickable plan cards + a live cost summary */
export const BenefitsSelectorBlock = z.object({
  type: z.literal("benefits_selector"),
  props: z.object({
    heading: z.string(),
    category: z.string(),
    plans: z
      .array(
        z.object({
          id: z.string(),
          name: z.string(),
          tagline: z.string(),
          monthlyCost: z.number().nonnegative(),
          highlights: z.array(z.string()).min(1),
          recommended: z.boolean().optional(),
        })
      )
      .min(2),
  }),
});

/* 4 — equipment_checklist: a checkable IT / access setup list */
export const EquipmentChecklistBlock = z.object({
  type: z.literal("equipment_checklist"),
  props: z.object({
    heading: z.string(),
    items: z
      .array(
        z.object({
          label: z.string(),
          detail: z.string().optional(),
          owner: z.string().optional(),
          preChecked: z.boolean().optional(),
        })
      )
      .min(1),
  }),
});

/* 5 — team_card: manager + teammates + an expandable org snippet */
export const TeamCardBlock = z.object({
  type: z.literal("team_card"),
  props: z.object({
    manager: z.object({
      name: z.string(),
      title: z.string(),
      note: z.string().optional(),
    }),
    teammates: z
      .array(z.object({ name: z.string(), title: z.string() }))
      .min(1),
    orgSnippet: z.string(),
  }),
});

/* 6 — schedule_timeline: day tabs + a per-day event timeline */
export const ScheduleTimelineBlock = z.object({
  type: z.literal("schedule_timeline"),
  props: z.object({
    heading: z.string(),
    days: z
      .array(
        z.object({
          day: z.string(),
          events: z
            .array(
              z.object({
                time: z.string(),
                title: z.string(),
                detail: z.string().optional(),
              })
            )
            .min(1),
        })
      )
      .min(1),
  }),
});

export type ProfileWizardProps = z.infer<typeof ProfileWizardBlock>["props"];
export type ProgressRingProps = z.infer<typeof ProgressRingBlock>["props"];
export type BenefitsSelectorProps = z.infer<typeof BenefitsSelectorBlock>["props"];
export type EquipmentChecklistProps = z.infer<typeof EquipmentChecklistBlock>["props"];
export type TeamCardProps = z.infer<typeof TeamCardBlock>["props"];
export type ScheduleTimelineProps = z.infer<typeof ScheduleTimelineBlock>["props"];

export const UIBlock = z.discriminatedUnion("type", [
  ProfileWizardBlock,
  ProgressRingBlock,
  BenefitsSelectorBlock,
  EquipmentChecklistBlock,
  TeamCardBlock,
  ScheduleTimelineBlock,
]);
export type UIBlock = z.infer<typeof UIBlock>;
export type BlockType = UIBlock["type"];

export const UISpec = z.object({
  intent: z.string(),
  summary: z.string(),
  blocks: z.array(UIBlock).min(1).max(4),
});
export type UISpec = z.infer<typeof UISpec>;

export const BLOCK_TYPES: BlockType[] = [
  "profile_wizard",
  "progress_ring",
  "benefits_selector",
  "equipment_checklist",
  "team_card",
  "schedule_timeline",
];

/**
 * JSON Schema mirror for Anthropic tool-use. Deliberately permissive on
 * `props` — tool-use handles deep discriminated unions unreliably, so the
 * tool only guarantees the envelope (a typed block list) and `UISpec`
 * does the real per-block validation. The exact props contract lives in
 * the system prompt.
 */
export const UISpecJsonSchema = {
  type: "object",
  required: ["intent", "summary", "blocks"],
  properties: {
    intent: { type: "string", description: "Short label for what the user asked for." },
    summary: {
      type: "string",
      description: "One friendly sentence introducing the rendered UI to the new hire.",
    },
    blocks: {
      type: "array",
      minItems: 1,
      maxItems: 4,
      items: {
        type: "object",
        required: ["type", "props"],
        properties: {
          type: { type: "string", enum: BLOCK_TYPES },
          props: {
            type: "object",
            description: "Props for the component named by `type`. Shape per the system prompt.",
          },
        },
      },
    },
  },
} as const;
