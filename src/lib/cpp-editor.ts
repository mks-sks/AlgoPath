import { StreamLanguage } from '@codemirror/language';
import { autocompletion, completeFromList, type Completion } from '@codemirror/autocomplete';

const CPP_KEYWORDS = new Set([
  'alignas',
  'alignof',
  'and',
  'and_eq',
  'asm',
  'auto',
  'bitand',
  'bitor',
  'break',
  'case',
  'catch',
  'class',
  'compl',
  'const',
  'constexpr',
  'const_cast',
  'continue',
  'decltype',
  'default',
  'delete',
  'do',
  'dynamic_cast',
  'else',
  'enum',
  'explicit',
  'export',
  'extern',
  'for',
  'friend',
  'goto',
  'if',
  'inline',
  'mutable',
  'namespace',
  'new',
  'noexcept',
  'not',
  'not_eq',
  'nullptr',
  'operator',
  'or',
  'or_eq',
  'private',
  'protected',
  'public',
  'register',
  'reinterpret_cast',
  'return',
  'sizeof',
  'static',
  'static_assert',
  'static_cast',
  'struct',
  'switch',
  'template',
  'this',
  'throw',
  'try',
  'typedef',
  'typeid',
  'typename',
  'union',
  'using',
  'virtual',
  'volatile',
  'while',
  'xor',
  'xor_eq',
]);

const CPP_TYPES = new Set([
  'bool',
  'char',
  'char16_t',
  'char32_t',
  'double',
  'float',
  'int',
  'int8_t',
  'int16_t',
  'int32_t',
  'int64_t',
  'long',
  'short',
  'signed',
  'size_t',
  'string',
  'string_view',
  'uint8_t',
  'uint16_t',
  'uint32_t',
  'uint64_t',
  'unsigned',
  'void',
  'wchar_t',
  'vector',
  'array',
  'deque',
  'list',
  'forward_list',
  'stack',
  'queue',
  'priority_queue',
  'set',
  'unordered_set',
  'multiset',
  'map',
  'unordered_map',
  'multimap',
  'pair',
  'tuple',
  'bitset',
  'optional',
  'variant',
  'ListNode',
  'TreeNode',
  'Solution',
]);

const CPP_ATOMS = new Set([
  'true',
  'false',
  'nullptr',
  'NULL',
  'INT_MAX',
  'INT_MIN',
  'LLONG_MAX',
  'LLONG_MIN',
]);

const CPP_BUILTINS = new Set([
  'std',
  'cin',
  'cout',
  'cerr',
  'endl',
  'sort',
  'stable_sort',
  'partial_sort',
  'lower_bound',
  'upper_bound',
  'binary_search',
  'reverse',
  'rotate',
  'unique',
  'min',
  'max',
  'minmax',
  'min_element',
  'max_element',
  'accumulate',
  'iota',
  'fill',
  'swap',
  'abs',
  'sqrt',
  'pow',
  'floor',
  'ceil',
  'make_pair',
  'make_tuple',
  'get',
  'tie',
  'push_back',
  'emplace_back',
  'pop_back',
  'push',
  'pop',
  'top',
  'front',
  'back',
  'begin',
  'end',
  'rbegin',
  'rend',
  'size',
  'empty',
  'clear',
  'find',
  'count',
  'insert',
  'erase',
  'substr',
  'getline',
  'to_string',
  'stoi',
  'stoll',
  'stod',
]);

interface CppState {
  inComment: boolean;
  inString: string | null;
}

export const cppLanguage = StreamLanguage.define<CppState>({
  name: 'cpp',
  startState: () => ({ inComment: false, inString: null }),
  token(stream, state) {
    if (state.inComment) {
      while (!stream.eol()) {
        if (stream.match('*/')) {
          state.inComment = false;
          return 'comment';
        }
        stream.next();
      }
      return 'comment';
    }
    if (state.inString) {
      const quote = state.inString;
      let escaped = false;
      while (!stream.eol()) {
        const ch = stream.next();
        if (escaped) {
          escaped = false;
        } else if (ch === '\\') {
          escaped = true;
        } else if (ch === quote) {
          state.inString = null;
          return 'string';
        }
      }
      state.inString = null;
      return 'string';
    }
    if (stream.eatSpace()) return null;
    if (stream.match('//')) {
      stream.skipToEnd();
      return 'comment';
    }
    if (stream.match('/*')) {
      state.inComment = true;
      return 'comment';
    }
    if (stream.sol() && stream.match(/#\s*\w+/)) {
      stream.skipToEnd();
      return 'meta';
    }
    const ch = stream.peek();
    if (ch === '"' || ch === "'") {
      stream.next();
      state.inString = ch;
      return 'string';
    }
    if (
      stream.match(/0x[0-9a-fA-F]+[uUlL]*/i) ||
      stream.match(/\d+(\.\d+)?([eE][+-]?\d+)?[uUlLfF]*/)
    ) {
      return 'number';
    }
    if (stream.match(/[a-zA-Z_]\w*/)) {
      const word = stream.current();
      if (CPP_KEYWORDS.has(word)) return 'keyword';
      if (CPP_TYPES.has(word)) return 'typeName';
      if (CPP_ATOMS.has(word)) return 'atom';
      if (CPP_BUILTINS.has(word)) return 'variableName.standard';
      return 'variableName';
    }
    if (stream.match(/<<|>>|<=|>=|==|!=|&&|\|\||->|::|\+\+|--|[+\-*/%&|^~!=<>?:]/)) {
      return 'operator';
    }
    stream.next();
    return null;
  },
  languageData: {
    commentTokens: { line: '//', block: { open: '/*', close: '*/' } },
    closeBrackets: { brackets: ['(', '[', '{', '"', "'"] },
  },
});

const CPP_COMPLETIONS: Completion[] = [
  ...Array.from(CPP_KEYWORDS).map((label) => ({ label, type: 'keyword' })),
  ...Array.from(CPP_TYPES).map((label) => ({ label, type: 'type' })),
  ...Array.from(CPP_BUILTINS).map((label) => ({ label, type: 'function' })),
  { label: 'vector<int>', type: 'type', detail: 'Dynamic integer array' },
  { label: 'vector<vector<int>>', type: 'type', detail: '2D integer matrix' },
  { label: 'unordered_map<int, int>', type: 'type', detail: 'Hash map' },
  { label: 'unordered_set<int>', type: 'type', detail: 'Hash set' },
  { label: 'priority_queue<int>', type: 'type', detail: 'Max-heap' },
  { label: 'priority_queue<int, vector<int>, greater<int>>', type: 'type', detail: 'Min-heap' },
  { label: 'sort(v.begin(), v.end())', type: 'function', detail: 'Sort ascending O(n log n)' },
  { label: 'lower_bound(v.begin(), v.end(), x)', type: 'function', detail: 'First >= x' },
  { label: 'upper_bound(v.begin(), v.end(), x)', type: 'function', detail: 'First > x' },
  { label: '#include <iostream>', type: 'keyword' },
  { label: '#include <vector>', type: 'keyword' },
  { label: '#include <algorithm>', type: 'keyword' },
  { label: 'using namespace std;', type: 'keyword' },
  { label: 'ios::sync_with_stdio(false); cin.tie(nullptr);', type: 'snippet', detail: 'Fast I/O' },
];

export function cppSupport() {
  return [cppLanguage, autocompletion({ override: [completeFromList(CPP_COMPLETIONS)] })];
}
