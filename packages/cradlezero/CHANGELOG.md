# cradlezero

## 0.5.0

- Strictly additive Reflex ABI v2 (`cz_v2`) headers and frozen specification constants: 5 host imports (`cz_v2_vital`, `cz_v2_radar`, `cz_v2_cell`, `cz_v2_scratch_read`, `cz_v2_scratch_write`), `cz_decide() -> i64` export, `[i64; 8]` host-persisted scratchpad, 25,000 gas ceiling, 1 to 2 memory pages, and public vital, radar, cell, and bit-packed action opcode tables (`ABI_V2_*`).
- Additive manifest validation for `abi_version: 2`: `ReflexManifestV2`, `ReflexManifestResult`, `validateReflexManifest()`, `AnyManifestResult`, and unified `validateManifest()` dispatching on `abi_version`. Existing `ConstructManifestV1`, `ManifestResult`, and `validateConstructManifest()` remain unchanged.
- Golden fixtures for Manifest v2 (`fixtures/manifest/v2/`) and tolerant telemetry reading of optional reflex attribution fields (`fixtures/telemetry/v1/tick-reflex-attribution.json`).
- The cradlezero.dev manual adds the Reflex ABI v2 specification (`abi/v2.html`), substrate dictionary terms (`reflex`, `scratchpad`), and updated `llms.txt` / `llms-full.txt` indexes.

## 0.4.0

- `cradlezero/telemetry` reads and writes `ignition` frames: energy added to the Sun, with the reserve and daily output after it landed, a callsign and a source. New exports: `IgnitionFrame`, `IGNITION_PHENOMENA`, `IGNITION_SOURCES`, `ANONYMOUS_CALLSIGN`.
- Golden fixtures `ignition.json` and `ignition-anonymous-unknown-field.json`.
- The cradlezero.dev manual documents the ignition frame.

## 0.3.0

- Breaking: removed `JOULES_PER_DOLLAR` (named `JOULES_PER_USD` in 0.1.0). Energy in CradleZero is measured only in joules; the package no longer defines any conversion from money.
- The cradlezero.dev dictionary entry for the Sun no longer describes its joules as treasury-backed.

## 0.2.2

- First release published to npm from `cradle-zero/sdk`, with provenance. The npm page now links to this repository.
- Package metadata lists the sdk issue tracker.
- No API changes from 0.2.0.

## 0.2.1

- Tagged but never published to npm: the release job read the tarball path as a git URL. 0.2.2 carries the same package.

## 0.2.0

- Typed ESM package with declarations, built from TypeScript.
- `validateConstructManifest()` for ABI v1 manifests (snake_case fields).
- ABI v1 import and export descriptors (`cz_v1_*`).
- `cradlezero/telemetry`: tolerant reader and writer for public telemetry frames, with golden fixtures under `cradlezero/fixtures/*`.
- Repository moved to `cradle-zero/sdk`.

## 0.1.0

- Initial placeholder release.
