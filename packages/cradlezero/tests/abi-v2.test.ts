import { describe, expect, it } from "vitest";
import {
  ABI_V1_MODULE,
  ABI_V2_ACTION_OPCODES,
  ABI_V2_CELL_FIELDS,
  ABI_V2_CELL_SCAN_RADIUS,
  ABI_V2_EXPORTS,
  ABI_V2_GAS_LIMIT_MAX,
  ABI_V2_IMPORTS,
  ABI_V2_MEMORY_PAGE_LIMIT,
  ABI_V2_MODULE,
  ABI_V2_MODULE_BYTE_LIMIT,
  ABI_V2_RADAR_KINDS,
  ABI_V2_RECOMMENDED_MEMORY_PAGES,
  ABI_V2_ROYALTY_BPS_MAX,
  ABI_V2_SCRATCHPAD_SLOTS,
  ABI_V2_VERSION,
  ABI_V2_VITAL_FIELDS,
} from "../src/index.ts";

describe("ABI v2 specification constants", () => {
  it("defines frozen core limits disjoint from ABI v1", () => {
    expect(ABI_V2_VERSION).toBe(2);
    expect(ABI_V2_MODULE).toBe("cz_v2");
    expect(ABI_V2_MODULE).not.toBe(ABI_V1_MODULE);
    expect(ABI_V2_MEMORY_PAGE_LIMIT).toBe(2);
    expect(ABI_V2_RECOMMENDED_MEMORY_PAGES).toBe(1);
    expect(ABI_V2_MODULE_BYTE_LIMIT).toBe(65_536);
    expect(ABI_V2_GAS_LIMIT_MAX).toBe(25_000);
    expect(ABI_V2_ROYALTY_BPS_MAX).toBe(1_500);
    expect(ABI_V2_SCRATCHPAD_SLOTS).toBe(8);
    expect(ABI_V2_CELL_SCAN_RADIUS).toBe(1);
  });

  it("exposes the exact 5 cz_v2 host imports and cz_decide export", () => {
    expect(Object.isFrozen(ABI_V2_IMPORTS)).toBe(true);
    expect(Object.isFrozen(ABI_V2_EXPORTS)).toBe(true);

    expect(
      ABI_V2_IMPORTS.map(({ name, params, result, fuel_cost }) => ({
        name,
        params,
        result,
        fuel_cost,
      })),
    ).toEqual([
      { name: "cz_v2_vital", params: ["i32"], result: "i64", fuel_cost: 20 },
      { name: "cz_v2_radar", params: ["i32", "i32", "i32"], result: "i64", fuel_cost: 30 },
      { name: "cz_v2_cell", params: ["i32", "i32", "i32"], result: "i64", fuel_cost: 15 },
      { name: "cz_v2_scratch_read", params: ["i32"], result: "i64", fuel_cost: 10 },
      { name: "cz_v2_scratch_write", params: ["i32", "i64"], result: "i32", fuel_cost: 10 },
    ]);

    expect(ABI_V2_EXPORTS.map(({ name, params, result }) => ({ name, params, result }))).toEqual([
      { name: "cz_decide", params: [], result: "i64" },
    ]);
  });

  it("exposes contiguous frozen vital, radar, cell, and opcode tables", () => {
    expect(Object.isFrozen(ABI_V2_VITAL_FIELDS)).toBe(true);
    expect(ABI_V2_VITAL_FIELDS.map((f) => f.index)).toEqual(
      Array.from({ length: 16 }, (_, idx) => idx),
    );

    expect(Object.isFrozen(ABI_V2_RADAR_KINDS)).toBe(true);
    expect(ABI_V2_RADAR_KINDS.map((k) => [k.kind, k.name, k.max_items])).toEqual([
      [0, "vent", 4],
      [1, "matter", 3],
      [2, "peer", 8],
      [3, "structure", 8],
      [4, "corpse", 4],
      [5, "beacon", 4],
    ]);
    for (const kind of ABI_V2_RADAR_KINDS) {
      expect(Object.isFrozen(kind)).toBe(true);
      expect(Object.isFrozen(kind.fields)).toBe(true);
      expect(kind.fields.map((f) => f.index)).toEqual(
        Array.from({ length: kind.fields.length }, (_, idx) => idx),
      );
    }

    expect(Object.isFrozen(ABI_V2_CELL_FIELDS)).toBe(true);
    expect(ABI_V2_CELL_FIELDS.map((f) => f.index)).toEqual(
      Array.from({ length: 7 }, (_, idx) => idx),
    );

    expect(Object.isFrozen(ABI_V2_ACTION_OPCODES)).toBe(true);
    expect(ABI_V2_ACTION_OPCODES.map((o) => [o.opcode, o.name])).toEqual([
      [0, "sense"],
      [1, "move"],
      [2, "harvest"],
      [3, "repair"],
      [4, "build"],
      [5, "emit_beacon"],
      [6, "siphon"],
      [7, "strike"],
      [8, "transfer_joules"],
      [9, "loot_corpse"],
    ]);
  });
});
