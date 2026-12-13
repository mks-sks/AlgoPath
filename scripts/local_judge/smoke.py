"""Offline build gate for the packaged execution runtimes."""
import base64
import resource
import sys

from runtime import Runtime

runtime = Runtime()
programs = {
    54: '#include <bits/stdc++.h>\nint main(){int n;std::cin>>n;std::cout<<n+1;}',
    63: 'console.log(Number(require("fs").readFileSync(0, "utf8")) + 1);',
    71: 'print(int(input()) + 1)',
}
for language, source in programs.items():
    for value in (41, 6):
        result = runtime.run(language, source, str(value) + "\n", 2, 128000)
        if result["status"]["id"] != 3 or base64.b64decode(result["stdout"]).strip() != str(value+1).encode():
            raise SystemExit(f"Runtime smoke test failed for language {language}")
print("C++17, JavaScript and Python passed the WASI smoke test.")
if sys.platform == "linux":
    print("Peak RSS in MiB (judge, compiler):",
          resource.getrusage(resource.RUSAGE_SELF).ru_maxrss // 1024,
          resource.getrusage(resource.RUSAGE_CHILDREN).ru_maxrss // 1024)
