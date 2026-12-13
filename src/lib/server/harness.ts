import type { Language, ParamType, ProblemSignature } from '@/lib/types';

export interface WrappedExecution {
  source: string;
  comparison: 'json' | 'stdio';
}

const CPP_JSON_RUNTIME = `
#line 10000 "algopath_harness.cpp"
namespace _ap {
struct Val {
    enum Kind { Null, Bool, Num, Str, Arr, Obj } kind = Null;
    bool b = false;
    double d = 0;
    long long i = 0;
    bool is_int = false;
    std::string s;
    std::vector<Val> a;
    std::vector<std::pair<std::string, Val>> o;
    const Val* get(const std::string& k) const {
        for (const auto& kv : o) if (kv.first == k) return &kv.second;
        return nullptr;
    }
};

// WASI libc++ does not require exception support. Reject malformed input
// without throwing across the learner's program.
[[noreturn]] inline const Val& invalid(const char* message) {
    std::cerr << message << std::endl;
    std::exit(1);
}
struct Parser {
    const std::string& src;
    size_t pos = 0;
    void skip() {
        while (pos < src.size() && (src[pos] == ' ' || src[pos] == '\\t' || src[pos] == '\\n' || src[pos] == '\\r')) pos++;
    }
    bool eof() { skip(); return pos >= src.size(); }
    Val parse() {
        skip();
        if (pos >= src.size()) _ap::invalid("Unexpected end of input");
        char c = src[pos];
        if (c == 'n') { pos += 4; return Val{}; }
        if (c == 't') { pos += 4; Val v; v.kind = Val::Bool; v.b = true; return v; }
        if (c == 'f') { pos += 5; Val v; v.kind = Val::Bool; v.b = false; return v; }
        if (c == '"') { Val v; v.kind = Val::Str; v.s = parseStr(); return v; }
        if (c == '[') return parseArr();
        if (c == '{') return parseObj();
        return parseNum();
    }
    std::string parseStr() {
        pos++; // skip '"'
        std::string out;
        while (pos < src.size()) {
            char c = src[pos++];
            if (c == '"') return out;
            if (c == '\\\\' && pos < src.size()) {
                char e = src[pos++];
                if (e == '"' || e == '\\\\' || e == '/') out.push_back(e);
                else if (e == 'b') out.push_back('\\b');
                else if (e == 'f') out.push_back('\\f');
                else if (e == 'n') out.push_back('\\n');
                else if (e == 'r') out.push_back('\\r');
                else if (e == 't') out.push_back('\\t');
                else if (e == 'u' && pos + 4 <= src.size()) {
                    unsigned cp = std::stoul(src.substr(pos, 4), nullptr, 16);
                    pos += 4;
                    if (cp < 0x80) out.push_back(static_cast<char>(cp));
                    else if (cp < 0x800) {
                        out.push_back(static_cast<char>(0xC0 | (cp >> 6)));
                        out.push_back(static_cast<char>(0x80 | (cp & 0x3F)));
                    } else {
                        out.push_back(static_cast<char>(0xE0 | (cp >> 12)));
                        out.push_back(static_cast<char>(0x80 | ((cp >> 6) & 0x3F)));
                        out.push_back(static_cast<char>(0x80 | (cp & 0x3F)));
                    }
                }
            } else {
                out.push_back(c);
            }
        }
        _ap::invalid("Unterminated string");
    }
    Val parseNum() {
        size_t start = pos;
        if (src[pos] == '-') pos++;
        while (pos < src.size() && std::isdigit(static_cast<unsigned char>(src[pos]))) pos++;
        bool fp = false;
        if (pos < src.size() && src[pos] == '.') {
            fp = true; pos++;
            while (pos < src.size() && std::isdigit(static_cast<unsigned char>(src[pos]))) pos++;
        }
        if (pos < src.size() && (src[pos] == 'e' || src[pos] == 'E')) {
            fp = true; pos++;
            if (pos < src.size() && (src[pos] == '+' || src[pos] == '-')) pos++;
            while (pos < src.size() && std::isdigit(static_cast<unsigned char>(src[pos]))) pos++;
        }
        std::string tok = src.substr(start, pos - start);
        if (tok.empty()) _ap::invalid("Expected number");
        Val v;
        v.kind = Val::Num;
        if (!fp) {
            errno = 0;
            char* end = nullptr;
            v.i = std::strtoll(tok.c_str(), &end, 10);
            if (errno == ERANGE || end != tok.c_str() + tok.size()) invalid("Invalid integer");
            v.is_int = true;
            v.d = static_cast<double>(v.i);
        } else {
            v.d = std::stod(tok);
            v.i = static_cast<long long>(v.d);
        }
        return v;
    }
    Val parseArr() {
        pos++;
        Val v; v.kind = Val::Arr;
        skip();
        if (pos < src.size() && src[pos] == ']') { pos++; return v; }
        while (pos < src.size()) {
            v.a.push_back(parse());
            skip();
            if (pos < src.size() && src[pos] == ',') { pos++; continue; }
            if (pos < src.size() && src[pos] == ']') { pos++; return v; }
            _ap::invalid("Malformed array");
        }
        _ap::invalid("Unterminated array");
    }
    Val parseObj() {
        pos++;
        Val v; v.kind = Val::Obj;
        skip();
        if (pos < src.size() && src[pos] == '}') { pos++; return v; }
        while (pos < src.size()) {
            skip();
            std::string key = parseStr();
            skip();
            if (pos >= src.size() || src[pos] != ':') _ap::invalid("Expected ':'");
            pos++;
            v.o.push_back({key, parse()});
            skip();
            if (pos < src.size() && src[pos] == ',') { pos++; continue; }
            if (pos < src.size() && src[pos] == '}') { pos++; return v; }
            _ap::invalid("Malformed object");
        }
        _ap::invalid("Unterminated object");
    }
};

inline int as_int(const Val& v) { return static_cast<int>(v.is_int ? v.i : static_cast<long long>(v.d)); }
inline long long as_long(const Val& v) { return v.is_int ? v.i : static_cast<long long>(v.d); }
inline double as_double(const Val& v) { return v.is_int ? static_cast<double>(v.i) : v.d; }
inline bool as_bool(const Val& v) { return v.b; }
inline std::string as_string(const Val& v) {
  if (v.kind == Val::Str) return v.s;
  if (v.kind == Val::Num) return v.is_int ? std::to_string(v.i) : std::to_string(v.d);
  if (v.kind == Val::Bool) return v.b ? "true" : "false";
  return "";
}
inline std::vector<int> as_int_vec(const Val& v) {
    std::vector<int> r; r.reserve(v.a.size());
    for (const auto& x : v.a) r.push_back(as_int(x));
    return r;
}
inline std::vector<long long> as_long_vec(const Val& v) {
    std::vector<long long> r; r.reserve(v.a.size());
    for (const auto& x : v.a) r.push_back(as_long(x));
    return r;
}
inline std::vector<double> as_double_vec(const Val& v) {
    std::vector<double> r; r.reserve(v.a.size());
    for (const auto& x : v.a) r.push_back(as_double(x));
    return r;
}
inline std::vector<bool> as_bool_vec(const Val& v) {
    std::vector<bool> r; r.reserve(v.a.size());
    for (const auto& x : v.a) r.push_back(as_bool(x));
    return r;
}
inline std::vector<std::string> as_string_vec(const Val& v) {
    std::vector<std::string> r; r.reserve(v.a.size());
    for (const auto& x : v.a) r.push_back(as_string(x));
    return r;
}
inline std::vector<std::optional<int>> as_int_opt_vec(const Val& v) {
    std::vector<std::optional<int>> r; r.reserve(v.a.size());
    for (const auto& x : v.a) {
        if (x.kind == Val::Null) r.push_back(std::nullopt);
        else r.push_back(as_int(x));
    }
    return r;
}
inline std::vector<std::optional<std::string>> as_string_opt_vec(const Val& v) {
    std::vector<std::optional<std::string>> r; r.reserve(v.a.size());
    for (const auto& x : v.a) {
        if (x.kind == Val::Null) r.push_back(std::nullopt);
        else r.push_back(as_string(x));
    }
    return r;
}
inline std::vector<std::vector<int>> as_int_mat(const Val& v) {
    std::vector<std::vector<int>> r; r.reserve(v.a.size());
    for (const auto& x : v.a) r.push_back(as_int_vec(x));
    return r;
}
inline std::vector<std::vector<std::string>> as_string_mat(const Val& v) {
    std::vector<std::vector<std::string>> r; r.reserve(v.a.size());
    for (const auto& x : v.a) r.push_back(as_string_vec(x));
    return r;
}

inline void write_json(std::ostream& os, int v) { os << v; }
inline void write_json(std::ostream& os, long long v) { os << v; }
inline void write_json(std::ostream& os, double v) { os << std::setprecision(15) << v; }
inline void write_json(std::ostream& os, bool v) { os << (v ? "true" : "false"); }
inline void write_json(std::ostream& os, const std::string& s) {
    os << '"';
    for (unsigned char c : s) {
        if (c == '"') os << "\\\\\\"";
        else if (c == '\\\\') os << "\\\\\\\\";
        else if (c == '\\b') os << "\\\\b";
        else if (c == '\\f') os << "\\\\f";
        else if (c == '\\n') os << "\\\\n";
        else if (c == '\\r') os << "\\\\r";
        else if (c == '\\t') os << "\\\\t";
        else if (c < 0x20) {
            char buf[7];
            std::snprintf(buf, sizeof(buf), "\\\\u%04x", c);
            os << buf;
        } else os << static_cast<char>(c);
    }
    os << '"';
}
template <typename T>
inline void write_json(std::ostream& os, const std::vector<T>& v) {
    os << '[';
    for (size_t i = 0; i < v.size(); ++i) {
        if (i) os << ',';
        write_json(os, v[i]);
    }
    os << ']';
}
inline void write_json(std::ostream& os, const std::vector<bool>& v) {
    os << '[';
    for (size_t i = 0; i < v.size(); ++i) {
        if (i) os << ',';
        os << (v[i] ? "true" : "false");
    }
    os << ']';
}
template <typename T>
inline void write_json(std::ostream& os, const std::optional<T>& v) {
    if (!v.has_value()) os << "null";
    else write_json(os, *v);
}
} // namespace _ap
`;

const CPP_NODE_DEFS = `
struct ListNode {
    int val;
    ListNode* next;
    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode* n) : val(x), next(n) {}
};
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode* l, TreeNode* r) : val(x), left(l), right(r) {}
};
`;

const CPP_NODE_HELPERS = `
namespace _ap {
inline ListNode* as_list_node(const Val& v) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (const auto& x : v.a) {
        tail->next = new ListNode(as_int(x));
        tail = tail->next;
    }
    return dummy.next;
}
inline TreeNode* as_tree_node(const Val& v) {
    if (v.a.empty() || v.a[0].kind == Val::Null) return nullptr;
    TreeNode* root = new TreeNode(as_int(v.a[0]));
    std::queue<TreeNode*> q;
    q.push(root);
    size_t i = 1;
    while (!q.empty() && i < v.a.size()) {
        TreeNode* cur = q.front(); q.pop();
        if (i < v.a.size() && v.a[i].kind != Val::Null) {
            cur->left = new TreeNode(as_int(v.a[i]));
            q.push(cur->left);
        }
        i++;
        if (i < v.a.size() && v.a[i].kind != Val::Null) {
            cur->right = new TreeNode(as_int(v.a[i]));
            q.push(cur->right);
        }
        i++;
    }
    return root;
}
inline void write_json(std::ostream& os, ListNode* head) {
    os << '[';
    bool first = true;
    int guard = 0;
    while (head && guard++ < 100000) {
        if (!first) os << ',';
        first = false;
        os << head->val;
        head = head->next;
    }
    os << ']';
}
inline void write_json(std::ostream& os, TreeNode* root) {
    if (!root) { os << "[]"; return; }
    std::vector<std::string> out;
    std::queue<TreeNode*> q;
    q.push(root);
    int guard = 0;
    while (!q.empty() && guard++ < 100000) {
        TreeNode* cur = q.front(); q.pop();
        if (!cur) { out.push_back("null"); continue; }
        out.push_back(std::to_string(cur->val));
        q.push(cur->left);
        q.push(cur->right);
    }
    while (!out.empty() && out.back() == "null") out.pop_back();
    os << '[';
    for (size_t i = 0; i < out.size(); ++i) {
        if (i) os << ',';
        os << out[i];
    }
    os << ']';
}
} // namespace _ap
`;

function cppConv(type: ParamType): string {
  switch (type) {
    case 'int':
      return '_ap::as_int';
    case 'long':
      return '_ap::as_long';
    case 'double':
      return '_ap::as_double';
    case 'bool':
      return '_ap::as_bool';
    case 'string':
      return '_ap::as_string';
    case 'int[]':
      return '_ap::as_int_vec';
    case 'long[]':
      return '_ap::as_long_vec';
    case 'double[]':
      return '_ap::as_double_vec';
    case 'bool[]':
      return '_ap::as_bool_vec';
    case 'string[]':
      return '_ap::as_string_vec';
    case 'int_opt[]':
      return '_ap::as_int_opt_vec';
    case 'string_opt[]':
      return '_ap::as_string_opt_vec';
    case 'int[][]':
      return '_ap::as_int_mat';
    case 'string[][]':
      return '_ap::as_string_mat';
    case 'ListNode':
      return '_ap::as_list_node';
    case 'TreeNode':
      return '_ap::as_tree_node';
  }
}

function cppDeclType(type: ParamType): string {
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
      return 'std::string';
    case 'int[]':
      return 'std::vector<int>';
    case 'long[]':
      return 'std::vector<long long>';
    case 'double[]':
      return 'std::vector<double>';
    case 'bool[]':
      return 'std::vector<bool>';
    case 'string[]':
      return 'std::vector<std::string>';
    case 'int_opt[]':
      return 'std::vector<std::optional<int>>';
    case 'string_opt[]':
      return 'std::vector<std::optional<std::string>>';
    case 'int[][]':
      return 'std::vector<std::vector<int>>';
    case 'string[][]':
      return 'std::vector<std::vector<std::string>>';
    case 'ListNode':
      return 'ListNode*';
    case 'TreeNode':
      return 'TreeNode*';
  }
}

function usesNodes(sig: ProblemSignature): boolean {
  return (
    sig.returnType === 'ListNode' ||
    sig.returnType === 'TreeNode' ||
    sig.params.some((p) => p.type === 'ListNode' || p.type === 'TreeNode')
  );
}

function wrapCppFunction(sig: ProblemSignature, userSource: string): string {
  const sanitized = userSource.replace(/^\s*#\s*line\b.*$/gm, '');
  const needNodes = usesNodes(sig);
  const header = [
    '#include <algorithm>',
    '#include <array>',
    '#include <bitset>',
    '#include <cctype>',
    '#include <cerrno>',
    '#include <cstdlib>',
    '#include <climits>',
    '#include <cmath>',
    '#include <cstdint>',
    '#include <cstdio>',
    '#include <cstring>',
    '#include <deque>',
    '#include <functional>',
    '#include <iomanip>',
    '#include <iostream>',
    '#include <limits>',
    '#include <list>',
    '#include <map>',
    '#include <memory>',
    '#include <numeric>',
    '#include <optional>',
    '#include <queue>',
    '#include <set>',
    '#include <sstream>',
    '#include <stack>',
    '#include <stdexcept>',
    '#include <string>',
    '#include <tuple>',
    '#include <unordered_map>',
    '#include <unordered_set>',
    '#include <utility>',
    '#include <vector>',
    'using namespace std;',
    needNodes ? CPP_NODE_DEFS : '',
  ]
    .filter(Boolean)
    .join('\n');

  const paramLoads = sig.params
    .map((p, idx) => {
      const fetchExpr = `(_raw_is_obj ? (_root.get("${p.name}") ? *_root.get("${p.name}") : (_pos_vals.size() > ${idx} ? _pos_vals[${idx}] : _ap::invalid("Missing parameter ${p.name}"))) : (_pos_vals.size() > ${idx} ? _pos_vals[${idx}] : _ap::invalid("Missing parameter ${idx}")))`;
      return `    ${cppDeclType(p.type)} _arg_${idx} = ${cppConv(p.type)}(${fetchExpr});`;
    })
    .join('\n');

  const callArgs = sig.params.map((_, idx) => `_arg_${idx}`).join(', ');
  const invoke = sig.inPlace
    ? `    _sol.${sig.method}(${callArgs});\n    auto _ans = _arg_0;`
    : `    auto _ans = _sol.${sig.method}(${callArgs});`;

  const mainFn = `
int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::ostringstream _buf;
    _buf << std::cin.rdbuf();
    std::string _input = _buf.str();
    _ap::Parser _parser{_input};
    _ap::Val _root;
    std::vector<_ap::Val> _pos_vals;
    bool _raw_is_obj = false;
    _parser.skip();
    if (!_parser.eof()) {
        if (_input[_parser.pos] == '{') {
            _root = _parser.parse();
            _raw_is_obj = (_root.kind == _ap::Val::Obj);
        } else {
            while (!_parser.eof()) {
                _pos_vals.push_back(_parser.parse());
            }
        }
    }
${paramLoads}
    Solution _sol;
    std::streambuf* _old_cout = std::cout.rdbuf(std::cerr.rdbuf());
${invoke}
    std::cout.flush();
    std::cout.rdbuf(_old_cout);
    _ap::write_json(std::cout, _ans);
    std::cout << '\\n';
    return 0;
}
`;
  return (
    header +
    '\n#line 1 "solution.cpp"\n' +
    sanitized +
    '\n' +
    CPP_JSON_RUNTIME +
    (needNodes ? CPP_NODE_HELPERS : '') +
    mainFn
  );
}

const PY_NODE_HELPERS = `
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def _ap_to_list(arr):
    dummy = ListNode(0)
    tail = dummy
    for v in arr:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next

def _ap_from_list(head):
    out = []
    seen = 0
    while head is not None and seen < 100000:
        out.append(head.val)
        head = head.next
        seen += 1
    return out

def _ap_to_tree(arr):
    if not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    q = [root]
    qi = 0
    i = 1
    while qi < len(q) and i < len(arr):
        cur = q[qi]
        qi += 1
        if i < len(arr) and arr[i] is not None:
            cur.left = TreeNode(arr[i])
            q.append(cur.left)
        i += 1
        if i < len(arr) and arr[i] is not None:
            cur.right = TreeNode(arr[i])
            q.append(cur.right)
        i += 1
    return root

def _ap_from_tree(root):
    if root is None:
        return []
    out = []
    q = [root]
    qi = 0
    while qi < len(q) and len(out) < 100000:
        cur = q[qi]
        qi += 1
        if cur is None:
            out.append(None)
        else:
            out.append(cur.val)
            q.append(cur.left)
            q.append(cur.right)
    while out and out[-1] is None:
        out.pop()
    return out
`;

function wrapPythonFunction(sig: ProblemSignature, userSource: string): string {
  const needNodes = usesNodes(sig);
  const paramMeta = JSON.stringify(sig.params);
  return `import json
import sys
from typing import List, Optional, Dict, Set, Tuple
from collections import deque, defaultdict, Counter
import heapq
import bisect
import math
${needNodes ? PY_NODE_HELPERS : ''}
${userSource}

def _ap_parse_input(raw: str, params_meta):
    text = raw.strip()
    if not text:
        return []
    if text.startswith("{"):
        obj = json.loads(text)
        return [obj[p["name"]] for p in params_meta]
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    vals = []
    for idx, line in enumerate(lines):
        try:
            vals.append(json.loads(line))
        except Exception:
            if idx < len(params_meta) and params_meta[idx]["type"] == "string":
                vals.append(line)
            else:
                raise
    return vals

if __name__ == "__main__":
    _params_meta = ${paramMeta}
    _raw_args = _ap_parse_input(sys.stdin.read(), _params_meta)
    _args = []
    for _meta, _val in zip(_params_meta, _raw_args):
        if _meta["type"] == "ListNode":
            _args.append(_ap_to_list(_val))
        elif _meta["type"] == "TreeNode":
            _args.append(_ap_to_tree(_val))
        else:
            _args.append(_val)
    _orig_stdout = sys.stdout
    sys.stdout = sys.stderr
    try:
        if "Solution" in globals():
            _res = getattr(Solution(), ${JSON.stringify(sig.method)})(*_args)
        else:
            _res = globals()[${JSON.stringify(sig.method)}](*_args)
    finally:
        sys.stdout.flush()
        sys.stdout = _orig_stdout
    if ${sig.inPlace ? 'True' : 'False'}:
        _res = _args[0]
    if ${sig.returnType === 'ListNode' ? 'True' : 'False'}:
        _res = _ap_from_list(_res)
    elif ${sig.returnType === 'TreeNode' ? 'True' : 'False'}:
        _res = _ap_from_tree(_res)
    print(json.dumps(_res))
`;
}

const JS_NODE_HELPERS = `
function ListNode(val, next) {
  this.val = (val === undefined ? 0 : val);
  this.next = (next === undefined ? null : next);
}
function TreeNode(val, left, right) {
  this.val = (val === undefined ? 0 : val);
  this.left = (left === undefined ? null : left);
  this.right = (right === undefined ? null : right);
}
function _apToList(arr) {
  const dummy = new ListNode(0);
  let tail = dummy;
  for (const v of arr) { tail.next = new ListNode(v); tail = tail.next; }
  return dummy.next;
}
function _apFromList(head) {
  const out = [];
  let guard = 0;
  while (head && guard++ < 100000) { out.push(head.val); head = head.next; }
  return out;
}
function _apToTree(arr) {
  if (!arr || !arr.length || arr[0] === null) return null;
  const root = new TreeNode(arr[0]);
  const q = [root];
  let qi = 0, i = 1;
  while (qi < q.length && i < arr.length) {
    const cur = q[qi++];
    if (i < arr.length && arr[i] !== null) { cur.left = new TreeNode(arr[i]); q.push(cur.left); }
    i++;
    if (i < arr.length && arr[i] !== null) { cur.right = new TreeNode(arr[i]); q.push(cur.right); }
    i++;
  }
  return root;
}
function _apFromTree(root) {
  if (!root) return [];
  const out = [], q = [root];
  let qi = 0;
  while (qi < q.length && out.length < 100000) {
    const cur = q[qi++];
    if (!cur) out.push(null);
    else { out.push(cur.val); q.push(cur.left); q.push(cur.right); }
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}
`;

function wrapJsFunction(sig: ProblemSignature, userSource: string): string {
  const needNodes = usesNodes(sig);
  const paramMeta = JSON.stringify(sig.params);
  return `${needNodes ? JS_NODE_HELPERS : ''}
${userSource}

;(function() {
  const _fs = require("fs");
  const _raw = _fs.readFileSync(0, "utf8").trim();
  const _meta = ${paramMeta};
  let _rawArgs = [];
  if (_raw) {
    if (_raw.startsWith("{")) {
      const _obj = JSON.parse(_raw);
      _rawArgs = _meta.map((p) => _obj[p.name]);
    } else {
      _rawArgs = _raw.split(/\\r?\\n/).filter((l) => l.trim().length > 0).map((line, i) => {
        try { return JSON.parse(line); }
        catch (err) {
          if (_meta[i] && _meta[i].type === "string") return line.trim();
          throw err;
        }
      });
    }
  }
  const _args = _rawArgs.map((val, i) => {
    const t = _meta[i] ? _meta[i].type : "";
    if (t === "ListNode") return _apToList(val);
    if (t === "TreeNode") return _apToTree(val);
    return val;
  });
  const _origLog = console.log;
  console.log = (...args) => console.error(...args);
  let _res;
  try {
    if (typeof ${sig.method} === "function") _res = ${sig.method}(..._args);
    else if (typeof Solution === "function") _res = new Solution().${sig.method}(..._args);
    else throw new Error("Expected function ${sig.method}");
  } finally {
    console.log = _origLog;
  }
  if (${sig.inPlace ? 'true' : 'false'}) _res = _args[0];
  if (${sig.returnType === 'ListNode' ? 'true' : 'false'}) _res = _apFromList(_res);
  else if (${sig.returnType === 'TreeNode' ? 'true' : 'false'}) _res = _apFromTree(_res);
  if (_res === undefined) _res = null;
  _origLog(JSON.stringify(_res));
})();
`;
}

function isStandaloneProgram(language: Language, source: string, method?: string): boolean {
  if (language === 'cpp') return /\bint\s+main\s*\(/.test(source);
  if (language === 'python') {
    if (method && new RegExp(`\\bdef\\s+${method}\\b`).test(source)) return false;
    return /(json\.loads|json\.load|sys\.stdin)/.test(source);
  }
  if (method && new RegExp(`\\bfunction\\s+${method}\\b`).test(source)) return false;
  return /(readFileSync|process\.stdin)/.test(source);
}

export function wrapSubmissionSource(
  problem: { format?: string; signature?: ProblemSignature },
  language: Language,
  source: string,
): WrappedExecution {
  if (problem.format === 'stdio') {
    return { source, comparison: 'stdio' };
  }
  if (
    problem.format === 'function' &&
    problem.signature &&
    !isStandaloneProgram(language, source, problem.signature.method)
  ) {
    if (language === 'cpp')
      return { source: wrapCppFunction(problem.signature, source), comparison: 'json' };
    if (language === 'python')
      return { source: wrapPythonFunction(problem.signature, source), comparison: 'json' };
    return { source: wrapJsFunction(problem.signature, source), comparison: 'json' };
  }
  return { source, comparison: 'json' };
}
