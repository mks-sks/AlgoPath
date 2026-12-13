import type { Language, ParamType, Problem, ProblemSignature } from './types';

function cppReturnType(type: ParamType): string {
  switch (type) {
    case 'int':
      return 'int';
    case 'long':
      return 'long long';
    case 'double':
      return 'double';
    case 'bool':
      return 'bool';
    case 'string':
      return 'string';
    case 'int[]':
      return 'vector<int>';
    case 'long[]':
      return 'vector<long long>';
    case 'double[]':
      return 'vector<double>';
    case 'bool[]':
      return 'vector<bool>';
    case 'string[]':
      return 'vector<string>';
    case 'int_opt[]':
      return 'vector<optional<int>>';
    case 'string_opt[]':
      return 'vector<optional<string>>';
    case 'int[][]':
      return 'vector<vector<int>>';
    case 'string[][]':
      return 'vector<vector<string>>';
    case 'ListNode':
      return 'ListNode*';
    case 'TreeNode':
      return 'TreeNode*';
  }
}

function cppParamType(type: ParamType): string {
  switch (type) {
    case 'int':
    case 'long':
    case 'double':
    case 'bool':
    case 'string':
    case 'ListNode':
    case 'TreeNode':
      return cppReturnType(type);
    default:
      return `${cppReturnType(type)}&`;
  }
}

function pyType(type: ParamType): string {
  switch (type) {
    case 'int':
    case 'long':
      return 'int';
    case 'double':
      return 'float';
    case 'bool':
      return 'bool';
    case 'string':
      return 'str';
    case 'int[]':
    case 'long[]':
      return 'list[int]';
    case 'double[]':
      return 'list[float]';
    case 'bool[]':
      return 'list[bool]';
    case 'string[]':
      return 'list[str]';
    case 'int_opt[]':
      return 'list[Optional[int]]';
    case 'string_opt[]':
      return 'list[Optional[str]]';
    case 'int[][]':
      return 'list[list[int]]';
    case 'string[][]':
      return 'list[list[str]]';
    case 'ListNode':
      return 'Optional[ListNode]';
    case 'TreeNode':
      return 'Optional[TreeNode]';
  }
}

function jsType(type: ParamType): string {
  switch (type) {
    case 'int':
    case 'long':
    case 'double':
      return 'number';
    case 'bool':
      return 'boolean';
    case 'string':
      return 'string';
    case 'int[]':
    case 'long[]':
    case 'double[]':
      return 'number[]';
    case 'bool[]':
      return 'boolean[]';
    case 'string[]':
      return 'string[]';
    case 'int_opt[]':
      return '(number | null)[]';
    case 'string_opt[]':
      return '(string | null)[]';
    case 'int[][]':
      return 'number[][]';
    case 'string[][]':
      return 'string[][]';
    case 'ListNode':
      return 'ListNode | null';
    case 'TreeNode':
      return 'TreeNode | null';
  }
}

function defaultCppReturn(type: ParamType): string {
  switch (type) {
    case 'int':
    case 'long':
      return '0';
    case 'double':
      return '0.0';
    case 'bool':
      return 'false';
    case 'string':
      return '""';
    case 'ListNode':
    case 'TreeNode':
      return 'nullptr';
    default:
      return '{}';
  }
}

export function buildFunctionStarter(
  sig: ProblemSignature,
  language: Language,
  comment = 'Write your solution here.',
): string {
  if (language === 'cpp') {
    const params = sig.params.map((p) => `${cppParamType(p.type)} ${p.name}`).join(', ');
    const ret = sig.inPlace ? 'void' : cppReturnType(sig.returnType);
    const body = sig.inPlace
      ? `        // ${comment}`
      : `        // ${comment}\n        return ${defaultCppReturn(sig.returnType)};`;
    return `class Solution {\npublic:\n    ${ret} ${sig.method}(${params}) {\n${body}\n    }\n};\n`;
  }
  if (language === 'python') {
    const params = sig.params.map((p) => `${p.name}: ${pyType(p.type)}`).join(', ');
    const ret = sig.inPlace ? 'None' : pyType(sig.returnType);
    const argList = params ? `self, ${params}` : 'self';
    return `class Solution:\n    def ${sig.method}(${argList}) -> ${ret}:\n        # ${comment}\n        pass\n`;
  }
  const jsDoc = sig.params
    .map((p) => ` * @param {${jsType(p.type)}} ${p.name}`)
    .concat([` * @return {${sig.inPlace ? 'void' : jsType(sig.returnType)}}`])
    .join('\n');
  const params = sig.params.map((p) => p.name).join(', ');
  return `/**\n${jsDoc}\n */\nfunction ${sig.method}(${params}) {\n  // ${comment}\n}\n`;
}

export function buildStdioStarter(
  language: Language,
  comment = 'Read from stdin and write to stdout.',
): string {
  if (language === 'cpp') {
    return `#include <iostream>\nusing namespace std;\n\nint main() {\n    // ${comment}\n    return 0;\n}\n`;
  }
  if (language === 'python') {
    return `import sys\n\ndef main():\n    # ${comment}\n    pass\n\nif __name__ == "__main__":\n    main()\n`;
  }
  return `const fs = require("fs");\nconst input = fs.readFileSync(0, "utf8").trim();\n// ${comment}\n`;
}

export function buildLegacyJsonStarter(
  language: Language,
  comment = 'Write your solution here.',
): string {
  if (language === 'cpp') {
    return `// Solve using standard input or update to class Solution.\n#include <iostream>\nusing namespace std;\n\nint main() {\n    // ${comment}\n    return 0;\n}\n`;
  }
  if (language === 'python') {
    return `import json\nimport sys\n\ndef solve(data):\n    # ${comment}\n    return None\n\ndata = json.loads(sys.stdin.read())\nprint(json.dumps(solve(data)))\n`;
  }
  return `function solve(data) {\n  // ${comment}\n  return null;\n}\n\nconst fs = require("fs");\nconst data = JSON.parse(fs.readFileSync(0, "utf8"));\nconsole.log(JSON.stringify(solve(data)));\n`;
}

export function blindStarterFor(problem: Problem, language: Language): string {
  if (problem.format === 'function' && problem.signature) {
    return buildFunctionStarter(problem.signature, language, 'Write your solution here.');
  }
  if (problem.format === 'stdio') {
    return buildStdioStarter(language, 'Write your solution here.');
  }
  return buildLegacyJsonStarter(language, 'Write your solution here.');
}
