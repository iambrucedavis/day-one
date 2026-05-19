import type { UISpec } from "./schemas";

import startingMonday from "@/data/precomputed/starting-monday.json";
import benefits from "@/data/precomputed/benefits.json";
import firstWeek from "@/data/precomputed/first-week.json";
import itSetup from "@/data/precomputed/it-setup.json";
import meetTeam from "@/data/precomputed/meet-team.json";

export interface Sample {
  id: string;
  label: string;
  utterance: string;
  precomputed: UISpec;
}

/**
 * Five precomputed prompts. Each `precomputed` UI spec is hand-authored to
 * match the live model output shape, so the demo works instantly with no
 * API key. Picking a sample renders its spec with zero network calls.
 */
export const SAMPLES: Sample[] = [
  {
    id: "starting-monday",
    label: "Starting Monday",
    utterance: "I'm starting Monday, help me get set up",
    precomputed: startingMonday as unknown as UISpec,
  },
  {
    id: "benefits",
    label: "My benefits",
    utterance: "What benefits do I get?",
    precomputed: benefits as unknown as UISpec,
  },
  {
    id: "first-week",
    label: "My first week",
    utterance: "What does my first week look like?",
    precomputed: firstWeek as unknown as UISpec,
  },
  {
    id: "it-setup",
    label: "IT setup",
    utterance: "What do I need from IT?",
    precomputed: itSetup as unknown as UISpec,
  },
  {
    id: "meet-team",
    label: "Meet the team",
    utterance: "Who's on my team?",
    precomputed: meetTeam as unknown as UISpec,
  },
];

export function getSample(id: string): Sample | undefined {
  return SAMPLES.find((s) => s.id === id);
}
