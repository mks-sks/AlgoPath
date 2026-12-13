// Clang and LLD are themselves WebAssembly programs. Their virtual filesystem
// contains the packaged sysroot, the compatibility header and one source file.
import { runClang } from '@yowasp/clang';
import { readFileSync } from 'node:fs';
import { setImmediate } from 'node:timers/promises';

const files = {
  'solution.cpp': readFileSync(0, 'utf8'),
  bits: { 'stdc++.h': readFileSync(new URL('./cpp_include/bits/stdc++.h', import.meta.url)) },
};
const options = [
  'clang++',
  '-std=c++17',
  '-fno-exceptions',
  '-O1',
  '-I.',
  '-Werror=return-type',
  '-ftemplate-depth=128',
  '-fconstexpr-depth=128',
  '-ferror-limit=5',
  '-Wl,-z,stack-size=4194304',
  'solution.cpp',
  '-o',
  'solution.wasm',
];
let remaining = 32000;
function diagnostic(bytes) {
  if (!bytes || remaining <= 0) return;
  const chunk = bytes.subarray(0, remaining);
  process.stderr.write(chunk);
  remaining -= chunk.length;
}
try {
  // Fetch the bundled resources before invoking the driver so progress text
  // cannot be interleaved with the binary on stdout.
  await runClang(null, {}, { fetchProgress() {} });
  // Drop the temporary LLVM download buffers before loading the C++ headers.
  await setImmediate();
  globalThis.gc?.();
  const output = await runClang(options, files, {
    stderr: diagnostic,
    stdout: diagnostic,
    decodeASCII: false,
  });
  const wasm = output['solution.wasm'];
  if (!(wasm instanceof Uint8Array) || wasm.length > 8 * 1024 * 1024) {
    throw new Error('Invalid or oversized WebAssembly output.');
  }
  process.stdout.write(wasm);
} catch {
  if (remaining === 32000)
    process.stderr.write('C++ compilation failed or exceeded its resource budget.');
  process.exitCode = 1;
}
