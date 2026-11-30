import { describe, expect, it } from "vitest";
import { validateInquiry } from "@/components/site/validation";

const ok = { name: "Ana López", email: "ana@correo.com", phone: "", category: "Pinturas y arte", piece: "Paisaje", message: "Hola" };

describe("validateInquiry", () => {
  it("accepts a complete form without phone", () => expect(validateInquiry(ok)).toEqual({}));
  it("requires the mandatory fields", () => {
    const e = validateInquiry({ name: "", email: "", phone: "", category: "", piece: "", message: "" });
    expect(Object.keys(e).sort()).toEqual(["category", "email", "message", "name", "piece"]);
  });
  it("rejects a malformed email", () => expect(validateInquiry({ ...ok, email: "ana@correo" }).email).toBeDefined());
});
