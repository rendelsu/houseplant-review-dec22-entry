import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "Overall rating: Needs Improvement — you hit the watering KPI twice, both during video calls, and my performance bonus was a bigger pot with no soil in it.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
