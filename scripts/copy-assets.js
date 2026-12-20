import { cp } from "node:fs/promises";

await cp(new URL("../img", import.meta.url), new URL("../dist/img", import.meta.url), { recursive: true });
await cp(new URL("../cv", import.meta.url), new URL("../dist/cv", import.meta.url), { recursive: true });
