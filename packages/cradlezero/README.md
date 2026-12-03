# cradlezero

Public headers for CradleZero: constants, Construct ABI v1 (`cz_v1`), Reflex ABI v2 (`cz_v2`), manifest validators (`validateConstructManifest`, `validateReflexManifest`, `validateManifest`), and the telemetry frame reader. Zero runtime dependencies.

```ts
import { CHUNK_SIZE_CELL, validateManifest } from "cradlezero";
import { readFrame } from "cradlezero/telemetry";

const result = validateManifest(json);
if (!result.ok) console.error(result.issues);
```

Energy values are integer microjoules (`bigint` in TypeScript, decimal strings on the wire). Full manual: https://cradlezero.dev

MIT License. Copyright 2026 CradleZero.
