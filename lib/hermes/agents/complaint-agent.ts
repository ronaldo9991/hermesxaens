import { z } from "zod";
import { generateJson } from "@/lib/openai/json";
import type { ComplaintSignal } from "@/types/hermes";

const complaintSchema = z.object({
  isComplaint: z.boolean(),
  angry: z.boolean(),
  urgent: z.boolean(),
  reason: z.string().optional()
});

export async function detectComplaint(message: string): Promise<ComplaintSignal> {
  const heuristic = complaintHeuristic(message);

  if (!heuristic.isComplaint) {
    return heuristic;
  }

  return generateJson({
    schema: complaintSchema,
    fallback: heuristic,
    system:
      "You are Hermes Complaint Agent. Detect angry customers, urgent escalation needs, refund issues, wrong orders, health/safety risks, and severe delivery delays.",
    user: JSON.stringify({
      message
    })
  });
}

function complaintHeuristic(message: string): ComplaintSignal {
  const lower = message.toLowerCase();
  const isComplaint =
    /(complaint|angry|bad|worst|refund|wrong|late|delay|spoiled|cold|not received|cancel|mosam|semma late)/.test(
      lower
    );
  const urgent =
    /(refund|spoiled|sick|health|allergy|not received|paid|money|urgent|immediately)/.test(
      lower
    );

  return {
    isComplaint,
    angry: /(angry|worst|bad|terrible|mosam|refund)/.test(lower),
    urgent,
    reason: isComplaint ? "Complaint keywords detected" : undefined
  };
}
