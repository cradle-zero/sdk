import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  type AnyManifestResult,
  type ManifestResult,
  type ReflexManifestResult,
  validateConstructManifest,
  validateManifest,
  validateReflexManifest,
} from "../src/index.ts";

const fixtureV1 = (name: string): unknown =>
  JSON.parse(readFileSync(new URL(`../fixtures/manifest/v1/${name}`, import.meta.url), "utf8"));

const fixtureV2 = (name: string): unknown =>
  JSON.parse(readFileSync(new URL(`../fixtures/manifest/v2/${name}`, import.meta.url), "utf8"));

describe("validateConstructManifest", () => {
  it("accepts the valid v1 fixture", () => {
    const result: ManifestResult = validateConstructManifest(fixtureV1("valid.json"));
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.manifest.slug).toBe("thermal-harvester");
  });

  it("reports every problem in the invalid fixture", () => {
    const result = validateConstructManifest(fixtureV1("invalid.json"));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.issues.length).toBeGreaterThanOrEqual(6);
  });

  it("rejects unknown fields and future abi versions", () => {
    const valid = fixtureV1("valid.json") as Record<string, unknown>;
    expect(validateConstructManifest({ ...valid, extra: true }).ok).toBe(false);
    expect(validateConstructManifest({ ...valid, abi_version: 2 }).ok).toBe(false);
    expect(validateConstructManifest(null).ok).toBe(false);
  });
});

describe("validateReflexManifest", () => {
  it("accepts the valid v2 fixture and boundary values", () => {
    const result: ReflexManifestResult = validateReflexManifest(fixtureV2("valid.json"));
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.manifest).toEqual({
        abi_version: 2,
        slug: "solar-forager",
        author_id: "kip",
        gas_limit: 10_000,
        royalty_bps: 0,
        memory_page_limit: 1,
      });
    }

    const base = fixtureV2("valid.json") as Record<string, unknown>;
    expect(
      validateReflexManifest({
        ...base,
        gas_limit: 1,
        royalty_bps: 0,
        memory_page_limit: 1,
      }).ok,
    ).toBe(true);
    expect(
      validateReflexManifest({
        ...base,
        gas_limit: 25_000,
        royalty_bps: 1_500,
        memory_page_limit: 2,
      }).ok,
    ).toBe(true);
  });

  it("reports every problem in the invalid v2 fixture", () => {
    const result = validateReflexManifest(fixtureV2("invalid.json"));
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.length).toBe(6);
      expect(result.issues.some((i) => i.includes("geometry is not a v2 field"))).toBe(true);
      expect(result.issues.some((i) => i.includes("gas_limit"))).toBe(true);
      expect(result.issues.some((i) => i.includes("royalty_bps"))).toBe(true);
      expect(result.issues.some((i) => i.includes("memory_page_limit"))).toBe(true);
    }
  });

  it("rejects out-of-range limits, unknown fields, and abi_version mismatches", () => {
    const valid = fixtureV2("valid.json") as Record<string, unknown>;
    expect(validateReflexManifest({ ...valid, gas_limit: 0 }).ok).toBe(false);
    expect(validateReflexManifest({ ...valid, gas_limit: 25_001 }).ok).toBe(false);
    expect(validateReflexManifest({ ...valid, royalty_bps: -1 }).ok).toBe(false);
    expect(validateReflexManifest({ ...valid, royalty_bps: 1_501 }).ok).toBe(false);
    expect(validateReflexManifest({ ...valid, memory_page_limit: 0 }).ok).toBe(false);
    expect(validateReflexManifest({ ...valid, memory_page_limit: 3 }).ok).toBe(false);
    expect(validateReflexManifest({ ...valid, extra: true }).ok).toBe(false);
    expect(validateReflexManifest({ ...valid, abi_version: 1 }).ok).toBe(false);
    expect(validateReflexManifest(fixtureV1("valid.json")).ok).toBe(false);
    expect(validateReflexManifest(null).ok).toBe(false);
  });
});

describe("validateManifest", () => {
  it("dispatches v1 and v2 manifests by abi_version", () => {
    const v1: AnyManifestResult = validateManifest(fixtureV1("valid.json"));
    expect(v1.ok).toBe(true);
    if (v1.ok) {
      expect(v1.manifest.abi_version).toBe(1);
      if (v1.manifest.abi_version === 1) {
        expect(v1.manifest.geometry.shape).toBe("rect");
      }
    }

    const v2: AnyManifestResult = validateManifest(fixtureV2("valid.json"));
    expect(v2.ok).toBe(true);
    if (v2.ok) {
      expect(v2.manifest.abi_version).toBe(2);
      expect(v2.manifest.slug).toBe("solar-forager");
    }
  });

  it("rejects unsupported abi_version values and non-objects", () => {
    const validV2 = fixtureV2("valid.json") as Record<string, unknown>;
    expect(validateManifest({ ...validV2, abi_version: 3 }).ok).toBe(false);
    expect(validateManifest({ ...validV2, abi_version: "2" }).ok).toBe(false);
    expect(validateManifest({}).ok).toBe(false);
    expect(validateManifest(null).ok).toBe(false);
  });
});
