import { z } from "zod";

export const LEAD_ROLES = ["Gestor", "Atendente", "Vendedor"] as const;
export const LEAD_OFFERINGS = ["Produtos", "Serviços", "Planos"] as const;

/** Validates a contact sent by the landing page form. Phone is digits only, with area code. */
export const leadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .pipe(z.string().min(10).max(11)),
  company: z.string().trim().min(1).max(160),
  role: z.enum(LEAD_ROLES),
  offerings: z.array(z.enum(LEAD_OFFERINGS)).max(LEAD_OFFERINGS.length).default([]),
});
export type LeadInput = z.input<typeof leadSchema>;
