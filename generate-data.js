import fs from 'fs';
import path from 'path';

const vars = ['count', 'index', 'total', 'sum', 'result', 'data', 'user', 'item', 'value', 'node', 'num', 'arr', 'map', 'str', 'obj'];
const nums = [5, 10, 42, 100, 256, 1, 0, 99, 1024, 3];
const strs = ['"hello"', '"world"', '"test"', '"admin"', '"active"', '"data"', '"file.txt"', '"user"', '"name"', '"id"'];

// Helper to replace generic tokens
function fill(template, vId, nId, sId) {
    let t = template;
    t = t.replace(/V1/g, vars[vId % vars.length]);
    t = t.replace(/V2/g, vars[(vId + 1) % vars.length]);
    t = t.replace(/N1/g, nums[nId % nums.length]);
    t = t.replace(/N2/g, nums[(nId + 1) % nums.length]);
    t = t.replace(/S1/g, strs[sId % strs.length]);
    return t;
}

const templates = {
    javascript: {
        beginner: [
            { t: '_____ V1 = N1;', a: 'let', o: ['let', 'int', 'def', 'var'], e: 'Use let or const to declare variables in modern JavaScript.' },
            { t: 'const V1 _____ N1;', a: '=', o: ['=', '==', ':=', '->'], e: 'Use a single = for assignment.' },
            { t: 'if (V1 _____ N1) { }', a: '===', o: ['===', '==', '=', 'equals'], e: 'Use === for strict equality comparison.' },
            { t: 'if (V1 > N1) { } _____ { }', a: 'else', o: ['else', 'elif', 'otherwise', 'then'], e: 'Use else as the fallback condition.' },
            { t: 'for (let V1 = 0; V1 < N1; V1_____) { }', a: '++', o: ['++', '+=1', '+1', 'p'], e: 'Use ++ to increment a variable by 1.' },
            { t: 'while (V1 < N1) _____', a: '{', o: ['{', 'do', 'begin', ':'], e: 'Blocks in JavaScript always use curly braces { }.' },
            { t: 'function V1() _____', a: '{', o: ['{', ':', '->', '=>'], e: 'Function bodies are enclosed in { }.' },
            { t: 'const obj = _____ V1: N1 };', a: '{', o: ['{', '[', '(', '<'], e: 'Object literals are defined with { }.' },
            { t: 'const arr = _____ N1, N2 ];', a: '[', o: ['[', '{', '(', '<'], e: 'Array literals are defined with [ ].' },
            { t: 'console._____("Hi");', a: 'log', o: ['log', 'print', 'out', 'write'], e: 'console.log outputs messages to the console.' }
        ],
        intermediate: [
            { t: 'const V1 = (x) _____ x * N1;', a: '=>', o: ['=>', '->', ':', '='], e: 'Arrow functions use the => syntax.' },
            { t: 'const { V1 } = _____', a: 'obj', o: ['obj', 'arr', 'str', 'num'], e: 'Object destructuring extracts properties from an object.' },
            { t: 'arr._____(V1);', a: 'push', o: ['push', 'add', 'append', 'insert'], e: 'push() adds an element to the end of an array.' },
            { t: 'const V1 = arr._____(x => x > N1);', a: 'filter', o: ['filter', 'select', 'find', 'where'], e: 'filter() creates an array with elements that pass the test.' },
            { t: 'export _____ V1;', a: 'default', o: ['default', 'main', 'class', 'module'], e: 'export default exports a single value as the module\'s default.' },
            { t: '_____ { V1 } from "./module";', a: 'import', o: ['import', 'require', 'include', 'use'], e: 'import pulls in exports from other modules.' },
            { t: 'try { } _____ (err) { }', a: 'catch', o: ['catch', 'except', 'error', 'rescue'], e: 'catch handles exceptions thrown in a try block.' },
            { t: 'V1 === null _____ V1 === undefined', a: '||', o: ['||', '&&', 'or', '|'], e: '|| is the logical OR operator.' },
            { t: 'const V1 = new _____((res, rej) => {});', a: 'Promise', o: ['Promise', 'Async', 'Task', 'Thread'], e: 'Promises represent eventual completion or failure.' },
            { t: 'const res = _____ fetch(S1);', a: 'await', o: ['await', 'async', 'wait', 'yield'], e: 'await pauses execution until a Promise settles.' }
        ],
        advanced: [
            { t: 'const V1 = arr.reduce((acc, val) => acc + val, _____);', a: '0', o: ['0', '[]', 'null', '1'], e: 'Provide 0 as the initial value for summing numbers.' },
            { t: 'class V1 _____ Component { }', a: 'extends', o: ['extends', 'inherits', 'implements', 'uses'], e: 'extends creates a child class.' },
            { t: '_____() { super(); }', a: 'constructor', o: ['constructor', 'init', 'create', 'build'], e: 'The constructor initializes a new class instance.' },
            { t: 'const V1 = Object._____({}, obj, obj2);', a: 'assign', o: ['assign', 'merge', 'copy', 'clone'], e: 'Object.assign copies properties to a target object.' },
            { t: 'const V1 = [ ...arr1, _____arr2 ];', a: '...', o: ['...', '..', '*', '&'], e: 'The spread ... operator expands an iterable.' },
            { t: 'V1?.prop_____safe', a: '?.', o: ['?.', '?', '?.?', '->'], e: '?. is optional chaining, safely accessing nested properties.' },
            { t: 'const V1 = a ?? _____', a: 'b', o: ['b', '||', '!', 'null'], e: '?? is the nullish coalescing operator.' },
            { t: 'function* V1() { _____ 1; }', a: 'yield', o: ['yield', 'return', 'await', 'give'], e: 'yield pauses a generator function.' },
            { t: 'Promise._____(promises).then(...)', a: 'all', o: ['all', 'any', 'race', 'group'], e: 'Promise.all waits for all promises to resolve.' },
            { t: 'const map = new _____();', a: 'Map', o: ['Map', 'Dict', 'Hash', 'Object'], e: 'Map creates a new key-value collection.' }
        ]
    },
    python: {
        beginner: [
            { t: '_____ = N1', a: 'V1', o: ['V1', 'let', 'var', 'def'], e: 'Variables are declared simply by assigning a value.' },
            { t: 'if V1 _____ N1:', a: '==', o: ['==', '=', '===', 'is'], e: 'Use == for value equality in Python.' },
            { t: 'if V1 > N1: pass\n_____ pass', a: 'else:', o: ['else:', 'else', 'elif:', 'otherwise:'], e: 'else is followed by a colon.' },
            { t: '_____ V1 < N1:', a: 'elif', o: ['elif', 'else if', 'elseif', 'if else'], e: 'elif stands for else if.' },
            { t: 'for V1 _____ range(N1):', a: 'in', o: ['in', 'of', 'from', 'to'], e: 'Use in to iterate over a sequence.' },
            { t: '_____ V1():', a: 'def', o: ['def', 'function', 'func', 'fn'], e: 'def defines a new function.' },
            { t: 'V1 = _____ N1, N2 ]', a: '[', o: ['[', '{', '(', '<'], e: 'Lists use square brackets.' },
            { t: 'V1 = _____ S1: N1 }', a: '{', o: ['{', '[', '(', '<'], e: 'Dictionaries use curly braces.' },
            { t: '_____(S1)', a: 'print', o: ['print', 'echo', 'console.log', 'Log'], e: 'print outputs to standard out.' },
            { t: 'while V1 < N1_____', a: ':', o: [':', '{', 'do', ';'], e: 'Control flow structures end with a colon.' }
        ],
        intermediate: [
            { t: 'V1 = [x _____ x in arr]', a: 'for', o: ['for', 'where', 'if', 'loop'], e: 'List comprehensions use for...in.' },
            { t: 'V1 = lambda x_____ x * N1', a: ':', o: [':', '=>', '->', '='], e: 'Lambda arguments are separated from the body with a colon.' },
            { t: 'import V1 _____ v', a: 'as', o: ['as', 'from', 'alias', 'like'], e: 'as aliases an imported module.' },
            { t: '_____ V1(Exception):', a: 'class', o: ['class', 'def', 'struct', 'type'], e: 'class defines a new object type.' },
            { t: 'def __init__(_____, val):', a: 'self', o: ['self', 'this', 'me', 'obj'], e: 'self refers to the instance object.' },
            { t: 'try: pass\n_____ Exception as e: pass', a: 'except', o: ['except', 'catch', 'error', 'rescue'], e: 'except catches exceptions.' },
            { t: 'with open(S1) _____ f:', a: 'as', o: ['as', 'is', 'in', 'load'], e: 'as assigns the context manager return value.' },
            { t: 'V1 = True _____ condition else False', a: 'if', o: ['if', 'when', '?', 'is'], e: 'Ternary in Python is: A if Condition else B.' },
            { t: 'if V1 _____ None:', a: 'is', o: ['is', '==', '=', '==='], e: 'Use is to check identity against None.' },
            { t: 'V1._____(val)', a: 'append', o: ['append', 'push', 'add', 'insert'], e: 'append adds an item to a list.' }
        ],
        advanced: [
            { t: '@_____', a: 'property', o: ['property', 'getter', 'attribute', 'get'], e: '@property creates a read-only attribute.' },
            { t: 'V1 = {k: v for k, v _____ dict.items()}', a: 'in', o: ['in', 'of', 'from', 'with'], e: 'Dict comprehensions use for...in.' },
            { t: 'def func(**_____):', a: 'kwargs', o: ['kwargs', 'args', 'dict', 'params'], e: '**kwargs collects keyword arguments.' },
            { t: 'def func(*_____):', a: 'args', o: ['args', 'kwargs', 'list', 'params'], e: '*args collects positional arguments.' },
            { t: 'class V1(metaclass=_____):', a: 'ABCMeta', o: ['ABCMeta', 'Abstract', 'Base', 'Interface'], e: 'ABCMeta is used for abstract base classes.' },
            { t: 'async _____ func():', a: 'def', o: ['def', 'function', 'task', 'await'], e: 'async def creates a coroutine.' },
            { t: '_____ asyncio.sleep(N1)', a: 'await', o: ['await', 'async', 'yield', 'wait'], e: 'await pauses a coroutine.' },
            { t: 'try: pass\nfinally_____ pass', a: ':', o: [':', '{', 'do', '->'], e: 'finally also ends with a colon.' },
            { t: 'V1 = set([N1]) _____ set([N2])', a: '|', o: ['|', '+', '&', 'U'], e: '| is the union operator for sets.' },
            { t: 'def V1(x: int) -> _____: return x', a: 'int', o: ['int', 'void', 'str', 'bool'], e: 'Type hinting the return value.' }
        ]
    },
    c: {
        beginner: [
            { t: '_____ V1 = N1;', a: 'int', o: ['int', 'var', 'let', 'number'], e: 'int declares an integer variable.' },
            { t: 'if (V1 _____ N1) { }', a: '==', o: ['==', '=', '!=', '==='], e: '== checks equality.' },
            { t: 'for (int V1 = 0; V1 < N1; V1_____) { }', a: '++', o: ['++', '+=1', '+1', 'p'], e: '++ increments.' },
            { t: '_____ (V1 < N1) { }', a: 'while', o: ['while', 'until', 'loop', 'for'], e: 'while loops continue while condition is true.' },
            { t: 'int V1(int x) _____ return x; }', a: '{', o: ['{', 'do', ':', 'begin'], e: 'Blocks use braces.' },
            { t: '_____("Value: %d\\n", V1);', a: 'printf', o: ['printf', 'print', 'cout', 'echo'], e: 'printf prints formatted output.' },
            { t: 'char V1[] = _____Hello";', a: '"', o: ['"', "'", '`', '<'], e: 'Strings use double quotes.' },
            { t: 'return _____;', a: '0', o: ['0', 'null', 'void', 'false'], e: 'main usually returns 0.' },
            { t: '#include <_____>', a: 'stdio.h', o: ['stdio.h', 'iostream', 'string.h', 'stdlib.h'], e: 'stdio.h is standard I/O.' },
            { t: 'int main(_____) { }', a: 'void', o: ['void', 'int', 'args', 'null'], e: 'void means no parameters.' }
        ],
        intermediate: [
            { t: 'int *V1 = _____N1;', a: '&', o: ['&', '*', '@', 'ptr'], e: '& gets the address of a variable.' },
            { t: 'printf("%d", _____V1);', a: '*', o: ['*', '&', '$', '#'], e: '* dereferences a pointer.' },
            { t: 'V1 = (int *)_____(N1 * sizeof(int));', a: 'malloc', o: ['malloc', 'alloc', 'new', 'create'], e: 'malloc allocates memory dynamically.' },
            { t: '_____(V1);', a: 'free', o: ['free', 'delete', 'release', 'destroy'], e: 'free deallocates heap memory.' },
            { t: 'struct _____ { int id; };', a: 'Node', o: ['Node', 'class', 'struct', 'type'], e: 'Declares a struct name.' },
            { t: 'typedef struct Node _____', a: 'Node;', o: ['Node;', 'node', 'Struct', 'new'], e: 'typedef aliases a type.' },
            { t: 'V1_____id = N1;', a: '->', o: ['->', '.', '::', '=>'], e: '-> accesses a struct member via pointer.' },
            { t: 'FILE *f = _____(S1, "r");', a: 'fopen', o: ['fopen', 'open', 'read', 'file'], e: 'fopen opens a file.' },
            { t: 'switch (V1) { _____ N1: break; }', a: 'case', o: ['case', 'if', 'when', 'match'], e: 'case branch in switch.' },
            { t: 'enum { A = 0, B = _____ };', a: '1', o: ['1', '2', '0', '10'], e: 'enums increment sequentially by default.' }
        ],
        advanced: [
            { t: 'void (*V1)(int) = _____func;', a: '&', o: ['&', '*', '@', 'func'], e: 'Address of a function.' },
            { t: 'volatile int _____ = N1;', a: 'V1', o: ['V1', 'var', 'let', 'val'], e: 'volatile informs compiler variable can change externally.' },
            { t: '#ifndef V1 \n #define _____ \n #endif', a: 'V1', o: ['V1', 'MACRO', 'INCLUDE', 'NULL'], e: 'Include guards.' },
            { t: 'V1 = realloc(V1, _____ * sizeof(int));', a: 'N1', o: ['N1', 'size', 'new', 'mem'], e: 'realloc resizes memory.' },
            { t: 'union _____ { int i; float f; };', a: 'V1', o: ['V1', 'type', 'struct', 'class'], e: 'union holds one of multiple types.' },
            { t: 'int V1[N1][_____];', a: 'N2', o: ['N2', 'N1', '0', 'int'], e: '2D array declaration.' },
            { t: 'sprintf(buf, "%d", _____);', a: 'V1', o: ['V1', 'buf', 'N1', '&'], e: 'sprintf writes to a string buffer.' },
            { t: 'pthread_create(&t, NULL, func, _____);', a: 'NULL', o: ['NULL', '0', 'args', 'void'], e: 'Passing args to thread.' },
            { t: 'pthread_mutex_lock(&_____);', a: 'V1', o: ['V1', 'mutex', 'lock', 'm'], e: 'Locking a mutex.' },
            { t: 'extern int _____;', a: 'V1', o: ['V1', 'global', 'var', 'ext'], e: 'extern declares an external variable.' }
        ]
    },
    java: {
        beginner: [
            { t: '_____ V1 = N1;', a: 'int', o: ['int', 'var', 'let', 'number'], e: 'int is a primitive type.' },
            { t: 'if (V1 _____ N1) { }', a: '==', o: ['==', '=', '===', 'eq'], e: '== compares primitives.' },
            { t: 'for (int V1 = 0; V1 < N1; V1_____) { }', a: '++', o: ['++', '+=1', '+1', 'p'], e: '++ increments.' },
            { t: '_____ (V1 < N1) { }', a: 'while', o: ['while', 'until', 'loop', 'for'], e: 'while loop.' },
            { t: 'public _____ V1() { }', a: 'void', o: ['void', 'int', 'empty', 'null'], e: 'void means no return.' },
            { t: 'System.out._____(V1);', a: 'println', o: ['println', 'print', 'log', 'out'], e: 'println prints a line.' },
            { t: 'import java.util._____;', a: 'List', o: ['List', 'Array', 'Collection', 'Map'], e: 'Importing from java.util.' },
            { t: 'public class _____ { }', a: 'Main', o: ['Main', 'class', 'App', 'Program'], e: 'Class declaration.' },
            { t: 'String V1 = _____Hello";', a: '"', o: ['"', "'", '`', '<'], e: 'Strings use double quotes.' },
            { t: 'return _____;', a: 'V1', o: ['V1', 'null', 'void', '0'], e: 'Returning a value.' }
        ],
        intermediate: [
            { t: 'List<String> V1 = new _____<>();', a: 'ArrayList', o: ['ArrayList', 'List', 'Array', 'LinkedList'], e: 'ArrayList is the implementation.' },
            { t: 'V1._____(val);', a: 'add', o: ['add', 'push', 'append', 'insert'], e: 'add() adds to a List.' },
            { t: 'public class V1 _____ Parent { }', a: 'extends', o: ['extends', 'implements', 'inherits', 'uses'], e: 'extends for inheritance.' },
            { t: 'public class V1 _____ Interface { }', a: 'implements', o: ['implements', 'extends', 'uses', 'obeys'], e: 'implements for interfaces.' },
            { t: 'try { } _____ (Exception e) { }', a: 'catch', o: ['catch', 'except', 'error', 'rescue'], e: 'catch block for exceptions.' },
            { t: 'throw new _____(S1);', a: 'Exception', o: ['Exception', 'Error', 'Throw', 'Fault'], e: 'Throwing an Exception.' },
            { t: 'Map<String, Integer> V1 = new _____<>();', a: 'HashMap', o: ['HashMap', 'Map', 'Dict', 'HashTable'], e: 'HashMap implements Map.' },
            { t: 'for (String s _____ list) { }', a: ':', o: [':', 'in', 'of', '->'], e: 'Enhanced for loop uses a colon.' },
            { t: 'V1._____(key, val);', a: 'put', o: ['put', 'add', 'set', 'insert'], e: 'put() adds to a Map.' },
            { t: '_____.length()', a: 'V1', o: ['V1', 'str', 'arr', 'len'], e: 'Calling length method.' }
        ],
        advanced: [
            { t: 'List<Integer> V1 = list.stream()._____(x -> x > N1).toList();', a: 'filter', o: ['filter', 'where', 'select', 'find'], e: 'filter() on streams.' },
            { t: 'public <_____> void print(T item) { }', a: 'T', o: ['T', 'Type', 'Gen', 'E'], e: 'Declaring a generic type T.' },
            { t: 'Thread t = new Thread(_____() -> { });', a: 'Runnable', o: ['Runnable', 'Thread', 'Task', 'Async'], e: 'Runnable lambda.' },
            { t: 'synchronized(_____) { }', a: 'this', o: ['this', 'lock', 'self', 'mutex'], e: 'Synchronizing on the current instance.' },
            { t: 'public static final int _____ = N1;', a: 'V1', o: ['V1', 'MAX', 'CONST', 'VAL'], e: 'Static final constants.' },
            { t: 'Class<?> clazz = V1._____();', a: 'getClass', o: ['getClass', 'class', 'type', 'Class'], e: 'Getting the runtime Class.' },
            { t: 'Optional<String> opt = Optional._____(V1);', a: 'ofNullable', o: ['ofNullable', 'of', 'empty', 'create'], e: 'Creating an Optional.' },
            { t: 'opt._____(val -> { });', a: 'ifPresent', o: ['ifPresent', 'then', 'map', 'get'], e: 'Executing if Optional has value.' },
            { t: 'executor._____(() -> { });', a: 'submit', o: ['submit', 'execute', 'run', 'add'], e: 'Submitting task to ExecutorService.' },
            { t: '@_____', a: 'Override', o: ['Override', 'Overload', 'Super', 'Parent'], e: 'Annotation for overridden methods.' }
        ]
    },
    cpp: {
        beginner: [
            { t: '_____ V1 = N1;', a: 'int', o: ['int', 'var', 'let', 'number'], e: 'int is an integer.' },
            { t: 'if (V1 _____ N1) { }', a: '==', o: ['==', '=', '!=', '==='], e: '== is equality.' },
            { t: 'for (int V1 = 0; V1 < N1; V1_____) { }', a: '++', o: ['++', '+=1', '+1', 'p'], e: '++ increments.' },
            { t: '_____ (V1 < N1) { }', a: 'while', o: ['while', 'until', 'loop', 'for'], e: 'while loop.' },
            { t: 'std::cout << V1 << std::_____;', a: 'endl', o: ['endl', 'nl', 'break', 'line'], e: 'endl flushes stream and adds newline.' },
            { t: '#include <_____>', a: 'iostream', o: ['iostream', 'stdio.h', 'string', 'vector'], e: 'iostream provides standard I/O.' },
            { t: 'using namespace _____;', a: 'std', o: ['std', 'c++', 'standard', 'core'], e: 'The standard namespace.' },
            { t: 'int main() { return _____; }', a: '0', o: ['0', 'void', 'null', '1'], e: 'main returns 0.' },
            { t: 'std::_____<int> V1;', a: 'vector', o: ['vector', 'array', 'list', 'set'], e: 'vector is a dynamic array.' },
            { t: 'V1._____(N1);', a: 'push_back', o: ['push_back', 'push', 'add', 'append'], e: 'push_back adds an element.' }
        ],
        intermediate: [
            { t: 'class V1 { _____:', a: 'public', o: ['public', 'export', 'open', 'visible'], e: 'public access specifier.' },
            { t: 'V1() : val(N1) _____}', a: '{', o: ['{', ':', ';', 'begin'], e: 'Constructor body.' },
            { t: 'V1* obj = _____ V1();', a: 'new', o: ['new', 'create', 'alloc', 'malloc'], e: 'new allocates on heap.' },
            { t: '_____ obj;', a: 'delete', o: ['delete', 'free', 'remove', 'destroy'], e: 'delete frees heap memory.' },
            { t: 'void func(int_____ val) { }', a: '&', o: ['&', '*', '#', '@'], e: 'Pass by reference.' },
            { t: 'std::_____<std::string, int> V1;', a: 'map', o: ['map', 'dict', 'hash', 'set'], e: 'std::map is a key-value container.' },
            { t: 'try { } _____ (const std::exception& e) { }', a: 'catch', o: ['catch', 'except', 'error', 'throw'], e: 'catch exceptions.' },
            { t: 'for (auto _____ x : V1) { }', a: '&', o: ['&', '*', 'in', 'of'], e: 'Range-based for loop by reference.' },
            { t: 'template <typename _____>', a: 'T', o: ['T', 'type', 'class', 'Gen'], e: 'Template parameter.' },
            { t: 'std::shared_ptr<V1> p = std::_____(N1);', a: 'make_shared', o: ['make_shared', 'new', 'shared', 'alloc'], e: 'Safely creates a shared pointer.' }
        ],
        advanced: [
            { t: 'std::vector<int> V1{N1, N2};', a: 'V1', o: ['V1', 'var', 'arr', 'vec'], e: 'List initialization.' },
            { t: 'auto it = std::find(V1.begin(), V1._____(), N1);', a: 'end', o: ['end', 'last', 'tail', 'finish'], e: 'end() points past the last element.' },
            { t: 'std::sort(V1.begin(), V1.end(), [](int a, int b) { return a _____ b; });', a: '<', o: ['<', '>', '==', '!='], e: 'Sorting lambda.' },
            { t: 'virtual void func() = _____;', a: '0', o: ['0', 'null', 'void', 'pure'], e: 'Pure virtual function.' },
            { t: 'constexpr int V1 = _____;', a: 'N1', o: ['N1', 'const', '0', 'val'], e: 'Compile-time constant.' },
            { t: 'std::move(_____)', a: 'V1', o: ['V1', 'obj', 'ptr', 'ref'], e: 'Casts an lvalue to an rvalue.' },
            { t: 'std::unique_ptr<V1> p = std::_____(N1);', a: 'make_unique', o: ['make_unique', 'unique', 'new', 'alloc'], e: 'Creates a unique pointer safely.' },
            { t: 'std::lock_guard<std::mutex> lock(_____);', a: 'V1', o: ['V1', 'm', 'mutex', 'lock'], e: 'RAII lock guard.' },
            { t: 'decltype(_____) x = y;', a: 'V1', o: ['V1', 'type', 'auto', 'var'], e: 'decltype inspects declared type.' },
            { t: '[[_____]] void unused_func() {}', a: 'maybe_unused', o: ['maybe_unused', 'unused', 'ignore', 'skip'], e: 'Attribute to suppress warnings.' }
        ]
    },
    ruby: {
        beginner: [
            { t: '_____ = N1', a: 'V1', o: ['V1', 'var', 'let', 'def'], e: 'Local variables are just words.' },
            { t: 'if V1 _____ N1', a: '==', o: ['==', '=', '===', 'eq'], e: 'Equality operator.' },
            { t: 'elsif V1 < N1_____', a: ' ', o: [' ', ':', ';', '{'], e: 'No syntax needed after an elsif.' },
            { t: 'V1._____ do |i|', a: 'each', o: ['each', 'for', 'map', 'loop'], e: 'each iterates a collection.' },
            { t: 'def _____(val)', a: 'V1', o: ['V1', 'func', 'method', 'proc'], e: 'def starts a method.' },
            { t: '_____ V1', a: 'end', o: ['end', '}', 'done', 'stop'], e: 'end closes a block or method.' },
            { t: 'puts _____', a: 'V1', o: ['V1', '()', 'out', 'print'], e: 'puts prints with a newline.' },
            { t: 'V1 = [N1, N2, _____]', a: 'N1', o: ['N1', 'arr', 'end', 'val'], e: 'Array declaration.' },
            { t: 'V1 = { a: N1, b: _____ }', a: 'N2', o: ['N2', 'val', 'key', 'c'], e: 'Hash symbol keys.' },
            { t: 'V1 = "value is #{_____}"', a: 'N1', o: ['N1', 'var', 'val', 'V1'], e: 'String interpolation uses #{}.' }
        ],
        intermediate: [
            { t: 'class _____', a: 'V1', o: ['V1', 'Class', 'Type', 'Def'], e: 'class keyword.' },
            { t: 'def _____()', a: 'initialize', o: ['initialize', 'new', 'init', 'constructor'], e: 'initialize is the Ruby constructor.' },
            { t: '@_____ = val', a: 'V1', o: ['V1', 'var', 'attr', 'prop'], e: '@ denotes an instance variable.' },
            { t: 'attr_accessor :_____', a: 'V1', o: ['V1', 'var', 'prop', 'getter'], e: 'attr_accessor defines get/set methods.' },
            { t: 'V1.map { |x| x * _____ }', a: 'N1', o: ['N1', 'val', '10', '0'], e: 'map transforms a collection.' },
            { t: 'module _____', a: 'V1', o: ['V1', 'Mod', 'Include', 'Base'], e: 'module encapsulates behavior.' },
            { t: 'include _____', a: 'V1', o: ['V1', 'Mod', 'Mix', 'Base'], e: 'include mixes a module into a class.' },
            { t: 'V1.select { |x| x._____? }', a: 'even', o: ['even', 'is_even', 'even()', 'Even'], e: 'Predicate methods end with ?.' },
            { t: 'raise _____.new(S1)', a: 'StandardError', o: ['StandardError', 'Error', 'Exception', 'Fail'], e: 'raise throws an Exception.' },
            { t: 'begin ... _____ e ... end', a: 'rescue', o: ['rescue', 'catch', 'except', 'error'], e: 'rescue handles errors in a begin block.' }
        ],
        advanced: [
            { t: 'V1 ||= _____', a: 'N1', o: ['N1', 'val', '0', 'null'], e: '||= assigns only if V1 is nil/false.' },
            { t: 'yield _____ if block_given?', a: 'V1', o: ['V1', 'block', 'val', 'args'], e: 'yield calls the attached block.' },
            { t: 'V1.class_eval do _____ end', a: 'def', o: ['def', 'eval', 'class', 'method'], e: 'class_eval evaluates code in class context.' },
            { t: 'def self._____', a: 'V1', o: ['V1', 'method', 'class', 'new'], e: 'def self.method defines a class method.' },
            { t: 'alias_method :new_V1, :_____', a: 'V1', o: ['V1', 'old', 'method', 'func'], e: 'alias_method renames a method.' },
            { t: 'lambda { |x| x + _____ }', a: 'N1', o: ['N1', 'val', '1', 'v'], e: 'lambda creates a closure.' },
            { t: 'Proc._____{ |x| x }', a: 'new', o: ['new', 'create', 'call', 'do'], e: 'Proc.new creates a Proc object.' },
            { t: 'V1 = %w[_____, V2]', a: 'V1', o: ['V1', 'str', 'a', '"a"'], e: '%w creates an array of strings.' },
            { t: 'V1.inject(0) { |sum, x| sum _____ x }', a: '+', o: ['+', '+=', 'add', 'p'], e: 'inject acts like reduce.' },
            { t: 'private :_____', a: 'V1', o: ['V1', 'method', 'func', 'all'], e: 'private makes methods private.' }
        ]
    },
    go: {
        beginner: [
            { t: '_____ := N1', a: 'V1', o: ['V1', 'var', 'let', 'def'], e: ':= is the short variable declaration.' },
            { t: 'if V1 _____ N1 { }', a: '==', o: ['==', '=', ':=', 'eq'], e: '== matches value.' },
            { t: 'for i := 0; i < N1; i_____ { }', a: '++', o: ['++', '+=1', '+1', 'p'], e: '++ increments.' },
            { t: 'func _____() { }', a: 'V1', o: ['V1', 'main', 'fn', 'do'], e: 'func declares a function.' },
            { t: 'fmt._____(V1)', a: 'Println', o: ['Println', 'print', 'Log', 'echo'], e: 'fmt.Println outputs text.' },
            { t: 'import "_____"   ', a: 'fmt', o: ['fmt', 'log', 'io', 'std'], e: 'fmt is the formatting package.' },
            { t: 'package _____', a: 'main', o: ['main', 'exe', 'bin', 'root'], e: 'Executable programs are in package main.' },
            { t: '_____ V1 int', a: 'var', o: ['var', 'let', 'int', 'def'], e: 'var declares a variable.' },
            { t: 'V1 = append(V1, _____)', a: 'N1', o: ['N1', 'val', 'arr', 'v'], e: 'append adds to a slice.' },
            { t: 'return _____, err', a: 'V1', o: ['V1', 'nil', '0', 'null'], e: 'Go often returns (value, error).' }
        ],
        intermediate: [
            { t: '_____ V1 struct { }', a: 'type', o: ['type', 'struct', 'class', 'var'], e: 'type declares a new custom type.' },
            { t: 'V1 := make([]int, _____)', a: 'N1', o: ['N1', 'len', '0', 'size'], e: 'make initializes slices/maps/channels.' },
            { t: 'for i, v := _____ V1 { }', a: 'range', o: ['range', 'in', 'of', 'over'], e: 'range iterates slices and maps.' },
            { t: 'm := make(map[string]_____)', a: 'int', o: ['int', 'val', 'type', 'string'], e: 'map values must have a defined type.' },
            { t: 'func (v *V1) ____() { }', a: 'V2', o: ['V2', 'method', 'fn', 'action'], e: 'Method defined on a pointer receiver.' },
            { t: '_____, ok := m[S1]', a: 'V1', o: ['V1', 'val', 'v', 'res'], e: 'Map lookup returns value and bool.' },
            { t: 'if err != _____ { }', a: 'nil', o: ['nil', 'null', '0', 'false'], e: 'nil is the zero value for errors.' },
            { t: 'go _____()', a: 'V1', o: ['V1', 'run', 'thread', 'async'], e: 'go starts a new goroutine.' },
            { t: 'ch <- _____', a: 'V1', o: ['V1', 'nil', 'msg', 'send'], e: '<- sends a value to a channel.' },
            { t: 'V1 := <-_____', a: 'ch', o: ['ch', 'chan', 'recv', 'msg'], e: '<- receives a value from a channel.' }
        ],
        advanced: [
            { t: 'type V1 _____ { method() }', a: 'interface', o: ['interface', 'struct', 'class', 'trait'], e: 'interface defines method signatures.' },
            { t: 'select { _____ msg := <-ch: }', a: 'case', o: ['case', 'if', 'when', 'default'], e: 'select uses case blocks for channels.' },
            { t: 'defer _____.Close()', a: 'V1', o: ['V1', 'file', 'db', 'fn'], e: 'defer defers execution until return.' },
            { t: 'ctx, cancel := context._____(ctx, time.Second)', a: 'WithTimeout', o: ['WithTimeout', 'Timeout', 'Timer', 'Wait'], e: 'context.WithTimeout creates a timed context.' },
            { t: 'err := json._____(data, &V1)', a: 'Unmarshal', o: ['Unmarshal', 'Decode', 'Parse', 'Read'], e: 'Unmarshal parses JSON into a struct.' },
            { t: 'sync._____', a: 'Mutex', o: ['Mutex', 'Lock', 'Group', 'Wait'], e: 'sync.Mutex provides mutual exclusion.' },
            { t: '_____.Lock()', a: 'V1', o: ['V1', 'm', 'mutex', 'sync'], e: 'Locking a Mutex.' },
            { t: 'n := V1.(_____) // Type assertion', a: 'int', o: ['int', 'type', 'int32', 'N1'], e: 'Type assertions extract concrete values.' },
            { t: '_____ func() { }()', a: 'go', o: ['go', 'async', 'defer', 'run'], e: 'Anonymous goroutines run immediately.' },
            { t: '_____{}', a: 'interface', o: ['interface', 'struct', 'any', 'empty'], e: 'interface{} is the empty interface.' }
        ]
    }
}

const db = {};

let totalQuestions = 0;

for (const lang of Object.keys(templates)) {
    db[lang] = [];
    let id_counter = 1;
    for (const diff of ['beginner', 'intermediate', 'advanced']) {
        const arr = templates[lang][diff];
        // Generate 20 questions from the 10 templates by varying the template arguments
        for (let i = 0; i < 10; i++) {
            // Variation 1
            db[lang].push({
                id: id_counter++,
                type: arr[i].o ? 'choice' : 'typing',
                difficulty: diff,
                code: fill(arr[i].t, i, i, i),
                answer: arr[i].a,
                options: arr[i].o ? [...arr[i].o].sort(() => Math.random() - 0.5) : [],
                explanation: arr[i].e
            });
            // Variation 2
            db[lang].push({
                id: id_counter++,
                type: arr[i].o ? 'typing' : 'choice', // flip type for variety where possible
                difficulty: diff,
                code: fill(arr[i].t, i + 3, i + 3, i + 3),
                answer: arr[i].a,
                options: arr[i].o ? [...arr[i].o].sort(() => Math.random() - 0.5) : [arr[i].a, '!' + arr[i].a, 'wrong', arr[i].a + '()'],
                explanation: arr[i].e
            });
            totalQuestions += 2;
        }
    }
}

const outContent = `export const mockData = ${JSON.stringify(db, null, 2)};\n`;

fs.writeFileSync('./src/data.js', outContent, 'utf-8');
console.log(`Generated ${totalQuestions} questions successfully!`);
