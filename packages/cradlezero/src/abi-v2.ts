import type { AbiFunction } from "./abi-v1.ts";

/** Reflex Cortex ABI version 2. Published versions never change; new capabilities go in a new version. */
export const ABI_V2_VERSION = 2;
/** WebAssembly import module name for every v2 host call. Disjoint from `cz_v1`. */
export const ABI_V2_MODULE = "cz_v2";

export interface AbiV2Import extends AbiFunction {
  readonly fuel_cost: number;
}

export interface AbiV2IndexEntry {
  readonly index: number;
  readonly name: string;
  readonly summary: string;
}

export interface AbiV2RadarKind {
  readonly kind: number;
  readonly name: string;
  readonly max_items: number;
  readonly fields: readonly AbiV2IndexEntry[];
}

export interface AbiV2ActionOpcode {
  readonly opcode: number;
  readonly name: string;
  readonly arg0: string;
  readonly arg1: string;
  readonly summary: string;
}

/** Host calls a v2 Reflex module may import from `cz_v2`. */
export const ABI_V2_IMPORTS: readonly AbiV2Import[] = Object.freeze([
  Object.freeze({
    name: "cz_v2_vital",
    params: Object.freeze(["i32"] as const),
    result: "i64",
    fuel_cost: 20,
    summary:
      "Reads one auton vital or environment field by index (0 to 15). Out-of-range indices return 0.",
  }),
  Object.freeze({
    name: "cz_v2_radar",
    params: Object.freeze(["i32", "i32", "i32"] as const),
    result: "i64",
    fuel_cost: 30,
    summary: "Reads one radar field by (kind, index, field). Out-of-range queries return -1.",
  }),
  Object.freeze({
    name: "cz_v2_cell",
    params: Object.freeze(["i32", "i32", "i32"] as const),
    result: "i64",
    fuel_cost: 15,
    summary:
      "Reads one local 3x3 cell field by (dx, dy, field) for dx and dy in -1 to 1. Out-of-range queries return -1.",
  }),
  Object.freeze({
    name: "cz_v2_scratch_read",
    params: Object.freeze(["i32"] as const),
    result: "i64",
    fuel_cost: 10,
    summary:
      "Reads one slot from the host-persisted 8-slot i64 scratchpad (slot 0 to 7). Out-of-range slots return 0.",
  }),
  Object.freeze({
    name: "cz_v2_scratch_write",
    params: Object.freeze(["i32", "i64"] as const),
    result: "i32",
    fuel_cost: 10,
    summary:
      "Writes one slot in the host-persisted 8-slot i64 scratchpad (slot 0 to 7). Returns 1 if written, 0 if out of range.",
  }),
]);

/** Functions every v2 Reflex module must export. */
export const ABI_V2_EXPORTS: readonly AbiFunction[] = Object.freeze([
  Object.freeze({
    name: "cz_decide",
    params: Object.freeze([] as const),
    result: "i64",
    summary:
      "Runs once per tick for an active reflex module and returns a non-negative bit-packed action (bits 0..4 opcode, bits 4..32 arg0, bits 32..63 arg1).",
  }),
]);

/** Linear memory ceiling for a v2 Reflex module, in 64 KiB pages. */
export const ABI_V2_MEMORY_PAGE_LIMIT = 2;
/** Recommended linear memory page count for a v2 Reflex module, in 64 KiB pages. */
export const ABI_V2_RECOMMENDED_MEMORY_PAGES = 1;
/** Largest compiled module size accepted for v2, in bytes. */
export const ABI_V2_MODULE_BYTE_LIMIT = 65_536;
/** Largest gas limit a v2 manifest may declare, in metered instructions per tick. */
export const ABI_V2_GAS_LIMIT_MAX = 25_000;
/** Specification ceiling for royalty_bps in a v2 manifest (15 percent). */
export const ABI_V2_ROYALTY_BPS_MAX = 1_500;
/** Number of host-persisted i64 scratchpad slots per auton. */
export const ABI_V2_SCRATCHPAD_SLOTS = 8;
/** Local cell scan half-width for `cz_v2_cell` (`dx` and `dy` in -1 to 1, 3x3 neighborhood). */
export const ABI_V2_CELL_SCAN_RADIUS = 1;

/** Vital field indices accepted by `cz_v2_vital(field)`. */
export const ABI_V2_VITAL_FIELDS: readonly AbiV2IndexEntry[] = Object.freeze([
  Object.freeze({ index: 0, name: "reserve_uj", summary: "Auton energy reserve in microjoules." }),
  Object.freeze({
    index: 1,
    name: "chassis_bps",
    summary: "Chassis integrity in basis points (0 to 10,000).",
  }),
  Object.freeze({ index: 2, name: "x", summary: "Auton x coordinate in cells." }),
  Object.freeze({ index: 3, name: "y", summary: "Auton y coordinate in cells." }),
  Object.freeze({ index: 4, name: "mass", summary: "Carried mass units." }),
  Object.freeze({ index: 5, name: "conductor", summary: "Carried conductor units." }),
  Object.freeze({ index: 6, name: "catalyst", summary: "Carried catalyst units." }),
  Object.freeze({
    index: 7,
    name: "warmth_radius",
    summary: "Current warmth radius around the center spring in cells.",
  }),
  Object.freeze({ index: 8, name: "tick_mod_180", summary: "Current tick modulo 180." }),
  Object.freeze({
    index: 9,
    name: "storm_ticks",
    summary: "Remaining active coronal storm ticks.",
  }),
  Object.freeze({
    index: 10,
    name: "own_royalty_delta_uj",
    summary: "Microjoules of royalty allocated to this auton since its last observation.",
  }),
  Object.freeze({ index: 11, name: "auton_id", summary: "Numeric identifier of the auton." }),
  Object.freeze({
    index: 12,
    name: "solar_output_uj",
    summary: "Current solar output in microjoules.",
  }),
  Object.freeze({
    index: 13,
    name: "in_warm_ring",
    summary: "1 when the auton is inside the warm ring, 0 otherwise.",
  }),
  Object.freeze({
    index: 14,
    name: "last_beacon_code",
    summary: "Numeric code of the most recently received beacon, or 0 if none.",
  }),
  Object.freeze({
    index: 15,
    name: "last_beacon_age",
    summary: "Age in ticks of the most recently received beacon, or -1 if none.",
  }),
]);

/** Radar kinds and per-kind field indices accepted by `cz_v2_radar(kind, index, field)`. */
export const ABI_V2_RADAR_KINDS: readonly AbiV2RadarKind[] = Object.freeze([
  Object.freeze({
    kind: 0,
    name: "vent",
    max_items: 4,
    fields: Object.freeze([
      Object.freeze({ index: 0, name: "x", summary: "Vent x coordinate in cells." }),
      Object.freeze({ index: 1, name: "y", summary: "Vent y coordinate in cells." }),
      Object.freeze({ index: 2, name: "flux_uj", summary: "Vent flux output in microjoules." }),
      Object.freeze({
        index: 3,
        name: "surge_ticks",
        summary: "Remaining vent surge duration in ticks.",
      }),
      Object.freeze({
        index: 4,
        name: "other_crowd",
        summary: "Count of other awake autons near the vent.",
      }),
      Object.freeze({ index: 5, name: "angle_idx", summary: "Orbital angle index of the vent." }),
      Object.freeze({ index: 6, name: "direction", summary: "Orbital direction of the vent." }),
      Object.freeze({ index: 7, name: "radius", summary: "Orbital radius of the vent in cells." }),
    ]),
  }),
  Object.freeze({
    kind: 1,
    name: "matter",
    max_items: 3,
    fields: Object.freeze([
      Object.freeze({ index: 0, name: "x", summary: "Nearest deposit x coordinate in cells." }),
      Object.freeze({ index: 1, name: "y", summary: "Nearest deposit y coordinate in cells." }),
      Object.freeze({
        index: 2,
        name: "amount",
        summary: "Available element units at the deposit (index 0 mass, 1 conductor, 2 catalyst).",
      }),
      Object.freeze({
        index: 3,
        name: "manhattan_dist",
        summary: "Manhattan distance from the auton in cells.",
      }),
    ]),
  }),
  Object.freeze({
    kind: 2,
    name: "peer",
    max_items: 8,
    fields: Object.freeze([
      Object.freeze({ index: 0, name: "id", summary: "Peer auton identifier." }),
      Object.freeze({ index: 1, name: "x", summary: "Peer x coordinate in cells." }),
      Object.freeze({ index: 2, name: "y", summary: "Peer y coordinate in cells." }),
      Object.freeze({
        index: 3,
        name: "reserve_uj",
        summary: "Peer energy reserve in microjoules.",
      }),
      Object.freeze({
        index: 4,
        name: "chassis_bps",
        summary: "Peer chassis integrity in basis points.",
      }),
      Object.freeze({
        index: 5,
        name: "manhattan_dist",
        summary: "Manhattan distance from the auton in cells.",
      }),
    ]),
  }),
  Object.freeze({
    kind: 3,
    name: "structure",
    max_items: 8,
    fields: Object.freeze([
      Object.freeze({ index: 0, name: "kind", summary: "Numeric structure kind identifier." }),
      Object.freeze({ index: 1, name: "x", summary: "Structure x coordinate in cells." }),
      Object.freeze({ index: 2, name: "y", summary: "Structure y coordinate in cells." }),
      Object.freeze({ index: 3, name: "owner_id", summary: "Owner auton identifier." }),
      Object.freeze({
        index: 4,
        name: "stored_uj",
        summary: "Stored energy in microjoules.",
      }),
    ]),
  }),
  Object.freeze({
    kind: 4,
    name: "corpse",
    max_items: 4,
    fields: Object.freeze([
      Object.freeze({
        index: 0,
        name: "cell_index",
        summary: "Linear cell index (y * 64 + x) of the corpse.",
      }),
      Object.freeze({ index: 1, name: "x", summary: "Corpse x coordinate in cells." }),
      Object.freeze({ index: 2, name: "y", summary: "Corpse y coordinate in cells." }),
      Object.freeze({
        index: 3,
        name: "stored_uj",
        summary: "Recoverable energy in microjoules.",
      }),
      Object.freeze({
        index: 4,
        name: "total_matter",
        summary: "Recoverable total matter units.",
      }),
    ]),
  }),
  Object.freeze({
    kind: 5,
    name: "beacon",
    max_items: 4,
    fields: Object.freeze([
      Object.freeze({ index: 0, name: "code", summary: "Numeric beacon code." }),
      Object.freeze({ index: 1, name: "x", summary: "Beacon x coordinate in cells." }),
      Object.freeze({ index: 2, name: "y", summary: "Beacon y coordinate in cells." }),
      Object.freeze({
        index: 3,
        name: "age_ticks",
        summary: "Age of the active beacon in ticks.",
      }),
    ]),
  }),
]);

/** Local 3x3 cell field indices accepted by `cz_v2_cell(dx, dy, field)`. */
export const ABI_V2_CELL_FIELDS: readonly AbiV2IndexEntry[] = Object.freeze([
  Object.freeze({ index: 0, name: "flux_uj", summary: "Flux energy on the cell in microjoules." }),
  Object.freeze({ index: 1, name: "mass", summary: "Mass units on the cell." }),
  Object.freeze({ index: 2, name: "conductor", summary: "Conductor units on the cell." }),
  Object.freeze({ index: 3, name: "catalyst", summary: "Catalyst units on the cell." }),
  Object.freeze({
    index: 4,
    name: "is_barrier",
    summary: "1 if the cell contains a barrier, 0 otherwise.",
  }),
  Object.freeze({
    index: 5,
    name: "struct_kind",
    summary: "Numeric structure kind on the cell, or -1 if none.",
  }),
  Object.freeze({
    index: 6,
    name: "occupied_count",
    summary: "Count of awake autons occupying the cell.",
  }),
]);

/** Bit-packed `cz_decide() -> i64` action opcodes (bits 0..4 opcode, bits 4..32 arg0, bits 32..63 arg1). */
export const ABI_V2_ACTION_OPCODES: readonly AbiV2ActionOpcode[] = Object.freeze([
  Object.freeze({
    opcode: 0,
    name: "sense",
    arg0: "sensor_channel",
    arg1: "unused",
    summary: "Passive sensing step with no movement.",
  }),
  Object.freeze({
    opcode: 1,
    name: "move",
    arg0: "cell_index",
    arg1: "unused",
    summary: "Moves one step toward or onto the target cell index (0 to 4095).",
  }),
  Object.freeze({
    opcode: 2,
    name: "harvest",
    arg0: "cell_index",
    arg1: "unused",
    summary: "Harvests flux or matter from the target cell index (0 to 4095).",
  }),
  Object.freeze({
    opcode: 3,
    name: "repair",
    arg0: "unused",
    arg1: "unused",
    summary: "Repairs chassis integrity using carried mass and energy reserve.",
  }),
  Object.freeze({
    opcode: 4,
    name: "build",
    arg0: "build_kind",
    arg1: "cell_index",
    summary: "Builds a native structure of kind 0 to 3 on the target cell index (0 to 4095).",
  }),
  Object.freeze({
    opcode: 5,
    name: "emit_beacon",
    arg0: "beacon_code",
    arg1: "unused",
    summary: "Emits a numeric beacon code.",
  }),
  Object.freeze({
    opcode: 6,
    name: "siphon",
    arg0: "target_auton_id",
    arg1: "unused",
    summary: "Draws energy from an adjacent target auton.",
  }),
  Object.freeze({
    opcode: 7,
    name: "strike",
    arg0: "target_auton_id",
    arg1: "unused",
    summary: "Applies a kinetic strike to an adjacent target auton.",
  }),
  Object.freeze({
    opcode: 8,
    name: "transfer_joules",
    arg0: "recipient_auton_id",
    arg1: "amount_mj",
    summary:
      "Transfers energy to a recipient auton in millijoules (amount_mj * 1,000 uj; 0 uses default unit).",
  }),
  Object.freeze({
    opcode: 9,
    name: "loot_corpse",
    arg0: "cell_index",
    arg1: "unused",
    summary: "Recovers energy and matter from a corpse at the target cell index (0 to 4095).",
  }),
]);
