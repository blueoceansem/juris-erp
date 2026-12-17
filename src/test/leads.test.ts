import { describe, expect, it } from "vitest";
import { leadSchema } from "@/lib/leads";

const valid = { name: "Clara Lima", email: "clara@empresa.com", phone: "(11) 98888-7777", company: "Loja Arco", role: "Gestor", offerings: ["Planos"] };

describe("lead form rules", () => {
  it("accepts a complete contact and keeps only the phone digits", () => {
    expect(leadSchema.parse(valid).phone).toBe("11988887777");
  });
  it("requires a phone with area code (10 or 11 digits)", () => {
    expect(leadSchema.safeParse({ ...valid, phone: "98888-7777" }).success).toBe(false);
  });
  it("requires a valid e-mail", () => {
    expect(leadSchema.safeParse({ ...valid, email: "clara@" }).success).toBe(false);
  });
  it("only accepts Gestor, Atendente or Vendedor as role", () => {
    expect(leadSchema.safeParse({ ...valid, role: "Outro" }).success).toBe(false);
  });
  it("treats what the company sells as optional", () => {
    const { offerings: _unused, ...rest } = valid;
    expect(leadSchema.parse(rest).offerings).toEqual([]);
  });
});
