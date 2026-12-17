import { createServerFn } from "@tanstack/react-start";
import { leadSchema } from "./leads";

/** Public: stores a contact from the landing page form. The table itself is closed to visitors. */
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d) => leadSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("leads").insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company,
      role: data.role,
      offerings: [...new Set(data.offerings)],
      source: "jungle-erp-lp",
    });
    if (error) {
      console.error("lead insert failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
