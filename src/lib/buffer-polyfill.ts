import { Buffer } from "buffer";

const g = globalThis as typeof globalThis & { Buffer?: typeof Buffer; global?: unknown };
if (!g.Buffer) g.Buffer = Buffer;
if (!g.global) g.global = globalThis;

export {};
