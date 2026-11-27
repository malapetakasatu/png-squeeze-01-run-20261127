/**
 * libdeflate compiled to WebAssembly: raw DEFLATE, zlib and gzip at levels 0 to 12.
 *
 * Call `init()` once (async), then every function below is synchronous. One compressor per
 * level is allocated on first use and reused; input and output buffers live in wasm memory only
 * for the duration of a call.
 */
/** What `init` accepts: a URL of the .wasm file, its bytes, a fetch `Response` or a compiled module. */
type WasmSource = URL | string | Response | BufferSource | WebAssembly.Module;
/** Highest level libdeflate supports. 12 is its slowest, smallest setting. */
declare const MAX_LEVEL = 12;
/** Level used when none is given. */
declare const DEFAULT_LEVEL = 12;
/** Largest input any function takes: 1 GiB. Compression needs about twice that in wasm memory. */
declare const MAX_INPUT = 1073741824;
/** Largest output the decompressors produce: 2 GiB minus 64 KiB. */
declare const MAX_OUTPUT = 2147418112;
/**
 * Loads and instantiates the wasm module. Safe to call many times; later calls return the first
 * promise. Without an argument the file next to this module (`libdeflate.wasm`) is used.
 */
declare function init(source?: WasmSource): Promise<void>;
/** Synchronous `init` for callers that already hold the bytes or a compiled module. */
declare function initSync(source: BufferSource | WebAssembly.Module): void;
/** True once `init` or `initSync` has finished. */
declare function isReady(): boolean;
/** Raw DEFLATE (RFC 1951), no header or checksum. */
declare function deflate(data: Uint8Array, level?: number): Uint8Array;
/** zlib stream (RFC 1950): what PDF `/FlateDecode` and PNG `IDAT` expect. */
declare function zlib(data: Uint8Array, level?: number): Uint8Array;
/** gzip member (RFC 1952) with an empty header (no name, mtime 0), like `libdeflate-gzip -c`. */
declare function gzip(data: Uint8Array, level?: number): Uint8Array;
/**
 * Decompresses raw DEFLATE. Pass `size` when the exact output length is known (faster).
 * Decoding stops at the end of the first stream; bytes after it are ignored.
 */
declare function inflate(data: Uint8Array, size?: number): Uint8Array;
/** Decompresses a zlib stream. Bytes after its Adler-32 are ignored (PDF streams often have an EOL). */
declare function unzlib(data: Uint8Array, size?: number): Uint8Array;
/** Decompresses the first gzip member; further members and trailing bytes are ignored. */
declare function gunzip(data: Uint8Array, size?: number): Uint8Array;
/**
 * Frees the cached compressors and decompressor (levels 10 to 12 hold about 8.6 MB each). wasm
 * memory never shrinks, but freed space is reused by later calls.
 */
declare function release(): void;

export { DEFAULT_LEVEL, MAX_INPUT, MAX_LEVEL, MAX_OUTPUT, type WasmSource, deflate, gunzip, gzip, inflate, init, initSync, isReady, release, unzlib, zlib };
