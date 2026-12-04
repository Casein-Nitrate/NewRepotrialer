import { describe, expect, it } from "vitest";
import { normalizeUrl, domainKey } from "./normalize";
describe("normalizeUrl", () => { it("removes tracking, fragments and www", () => { expect(normalizeUrl("https://www.Example.com/a/?utm_source=x&b=2#top")).toBe("https://example.com/a?b=2"); }); it("rejects non-http schemes", () => { expect(() => normalizeUrl("javascript:alert(1)")).toThrow(); }); it("sorts query parameters", () => { expect(normalizeUrl("https://example.com/?z=1&a=2")).toBe("https://example.com/?a=2&z=1"); }); });
describe("domainKey", () => { it("returns normalized hostname", () => expect(domainKey("https://www.example.com/path")).toBe("example.com")); });
