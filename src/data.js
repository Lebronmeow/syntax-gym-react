export const mockData = {
  "javascript": [
    {
      "id": 1,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ count = 5;",
      "answer": "let",
      "options": [
        "let",
        "int",
        "def",
        "var"
      ],
      "explanation": "Use let or const to declare variables in modern JavaScript."
    },
    {
      "id": 2,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ sum = 100;",
      "answer": "let",
      "options": [
        "int",
        "var",
        "def",
        "let"
      ],
      "explanation": "Use let or const to declare variables in modern JavaScript."
    },
    {
      "id": 3,
      "type": "choice",
      "difficulty": "beginner",
      "code": "const index _____ 10;",
      "answer": "=",
      "options": [
        "=",
        "==",
        "->",
        ":="
      ],
      "explanation": "Use a single = for assignment."
    },
    {
      "id": 4,
      "type": "typing",
      "difficulty": "beginner",
      "code": "const result _____ 256;",
      "answer": "=",
      "options": [
        "->",
        ":=",
        "==",
        "="
      ],
      "explanation": "Use a single = for assignment."
    },
    {
      "id": 5,
      "type": "choice",
      "difficulty": "beginner",
      "code": "if (total _____ 42) { }",
      "answer": "===",
      "options": [
        "===",
        "==",
        "=",
        "equals"
      ],
      "explanation": "Use === for strict equality comparison."
    },
    {
      "id": 6,
      "type": "typing",
      "difficulty": "beginner",
      "code": "if (data _____ 1) { }",
      "answer": "===",
      "options": [
        "==",
        "===",
        "equals",
        "="
      ],
      "explanation": "Use === for strict equality comparison."
    },
    {
      "id": 7,
      "type": "choice",
      "difficulty": "beginner",
      "code": "if (sum > 100) { } _____ { }",
      "answer": "else",
      "options": [
        "otherwise",
        "elif",
        "then",
        "else"
      ],
      "explanation": "Use else as the fallback condition."
    },
    {
      "id": 8,
      "type": "typing",
      "difficulty": "beginner",
      "code": "if (user > 0) { } _____ { }",
      "answer": "else",
      "options": [
        "then",
        "otherwise",
        "elif",
        "else"
      ],
      "explanation": "Use else as the fallback condition."
    },
    {
      "id": 9,
      "type": "choice",
      "difficulty": "beginner",
      "code": "for (let result = 0; result < 256; result_____) { }",
      "answer": "++",
      "options": [
        "+=1",
        "++",
        "+1",
        "p"
      ],
      "explanation": "Use ++ to increment a variable by 1."
    },
    {
      "id": 10,
      "type": "typing",
      "difficulty": "beginner",
      "code": "for (let item = 0; item < 99; item_____) { }",
      "answer": "++",
      "options": [
        "p",
        "+1",
        "+=1",
        "++"
      ],
      "explanation": "Use ++ to increment a variable by 1."
    },
    {
      "id": 11,
      "type": "choice",
      "difficulty": "beginner",
      "code": "while (data < 1) _____",
      "answer": "{",
      "options": [
        "{",
        "begin",
        "do",
        ":"
      ],
      "explanation": "Blocks in JavaScript always use curly braces { }."
    },
    {
      "id": 12,
      "type": "typing",
      "difficulty": "beginner",
      "code": "while (value < 1024) _____",
      "answer": "{",
      "options": [
        ":",
        "do",
        "{",
        "begin"
      ],
      "explanation": "Blocks in JavaScript always use curly braces { }."
    },
    {
      "id": 13,
      "type": "choice",
      "difficulty": "beginner",
      "code": "function user() _____",
      "answer": "{",
      "options": [
        "->",
        "=>",
        ":",
        "{"
      ],
      "explanation": "Function bodies are enclosed in { }."
    },
    {
      "id": 14,
      "type": "typing",
      "difficulty": "beginner",
      "code": "function node() _____",
      "answer": "{",
      "options": [
        "{",
        ":",
        "=>",
        "->"
      ],
      "explanation": "Function bodies are enclosed in { }."
    },
    {
      "id": 15,
      "type": "choice",
      "difficulty": "beginner",
      "code": "const obj = _____ item: 99 };",
      "answer": "{",
      "options": [
        "<",
        "(",
        "[",
        "{"
      ],
      "explanation": "Object literals are defined with { }."
    },
    {
      "id": 16,
      "type": "typing",
      "difficulty": "beginner",
      "code": "const obj = _____ num: 5 };",
      "answer": "{",
      "options": [
        "[",
        "{",
        "<",
        "("
      ],
      "explanation": "Object literals are defined with { }."
    },
    {
      "id": 17,
      "type": "choice",
      "difficulty": "beginner",
      "code": "const arr = _____ 1024, 3 ];",
      "answer": "[",
      "options": [
        "(",
        "[",
        "<",
        "{"
      ],
      "explanation": "Array literals are defined with [ ]."
    },
    {
      "id": 18,
      "type": "typing",
      "difficulty": "beginner",
      "code": "const arr = _____ 10, 42 ];",
      "answer": "[",
      "options": [
        "(",
        "<",
        "{",
        "["
      ],
      "explanation": "Array literals are defined with [ ]."
    },
    {
      "id": 19,
      "type": "choice",
      "difficulty": "beginner",
      "code": "console._____(\"Hi\");",
      "answer": "log",
      "options": [
        "print",
        "log",
        "out",
        "write"
      ],
      "explanation": "console.log outputs messages to the console."
    },
    {
      "id": 20,
      "type": "typing",
      "difficulty": "beginner",
      "code": "console._____(\"Hi\");",
      "answer": "log",
      "options": [
        "log",
        "print",
        "out",
        "write"
      ],
      "explanation": "console.log outputs messages to the console."
    },
    {
      "id": 21,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "const count = (x) _____ x * 5;",
      "answer": "=>",
      "options": [
        "=>",
        "->",
        ":",
        "="
      ],
      "explanation": "Arrow functions use the => syntax."
    },
    {
      "id": 22,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "const sum = (x) _____ x * 100;",
      "answer": "=>",
      "options": [
        "=",
        ":",
        "->",
        "=>"
      ],
      "explanation": "Arrow functions use the => syntax."
    },
    {
      "id": 23,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "const { index } = _____",
      "answer": "obj",
      "options": [
        "obj",
        "arr",
        "str",
        "num"
      ],
      "explanation": "Object destructuring extracts properties from an object."
    },
    {
      "id": 24,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "const { result } = _____",
      "answer": "obj",
      "options": [
        "str",
        "arr",
        "obj",
        "num"
      ],
      "explanation": "Object destructuring extracts properties from an object."
    },
    {
      "id": 25,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "arr._____(total);",
      "answer": "push",
      "options": [
        "add",
        "append",
        "push",
        "insert"
      ],
      "explanation": "push() adds an element to the end of an array."
    },
    {
      "id": 26,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "arr._____(data);",
      "answer": "push",
      "options": [
        "insert",
        "append",
        "add",
        "push"
      ],
      "explanation": "push() adds an element to the end of an array."
    },
    {
      "id": 27,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "const sum = arr._____(x => x > 100);",
      "answer": "filter",
      "options": [
        "find",
        "where",
        "select",
        "filter"
      ],
      "explanation": "filter() creates an array with elements that pass the test."
    },
    {
      "id": 28,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "const user = arr._____(x => x > 0);",
      "answer": "filter",
      "options": [
        "select",
        "where",
        "filter",
        "find"
      ],
      "explanation": "filter() creates an array with elements that pass the test."
    },
    {
      "id": 29,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "export _____ result;",
      "answer": "default",
      "options": [
        "default",
        "main",
        "class",
        "module"
      ],
      "explanation": "export default exports a single value as the module's default."
    },
    {
      "id": 30,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "export _____ item;",
      "answer": "default",
      "options": [
        "class",
        "default",
        "module",
        "main"
      ],
      "explanation": "export default exports a single value as the module's default."
    },
    {
      "id": 31,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "_____ { data } from \"./module\";",
      "answer": "import",
      "options": [
        "use",
        "require",
        "import",
        "include"
      ],
      "explanation": "import pulls in exports from other modules."
    },
    {
      "id": 32,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "_____ { value } from \"./module\";",
      "answer": "import",
      "options": [
        "import",
        "include",
        "use",
        "require"
      ],
      "explanation": "import pulls in exports from other modules."
    },
    {
      "id": 33,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "try { } _____ (err) { }",
      "answer": "catch",
      "options": [
        "rescue",
        "error",
        "except",
        "catch"
      ],
      "explanation": "catch handles exceptions thrown in a try block."
    },
    {
      "id": 34,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "try { } _____ (err) { }",
      "answer": "catch",
      "options": [
        "catch",
        "except",
        "error",
        "rescue"
      ],
      "explanation": "catch handles exceptions thrown in a try block."
    },
    {
      "id": 35,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "item === null _____ item === undefined",
      "answer": "||",
      "options": [
        "||",
        "&&",
        "or",
        "|"
      ],
      "explanation": "|| is the logical OR operator."
    },
    {
      "id": 36,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "num === null _____ num === undefined",
      "answer": "||",
      "options": [
        "|",
        "or",
        "&&",
        "||"
      ],
      "explanation": "|| is the logical OR operator."
    },
    {
      "id": 37,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "const value = new _____((res, rej) => {});",
      "answer": "Promise",
      "options": [
        "Thread",
        "Task",
        "Async",
        "Promise"
      ],
      "explanation": "Promises represent eventual completion or failure."
    },
    {
      "id": 38,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "const arr = new _____((res, rej) => {});",
      "answer": "Promise",
      "options": [
        "Thread",
        "Task",
        "Async",
        "Promise"
      ],
      "explanation": "Promises represent eventual completion or failure."
    },
    {
      "id": 39,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "const res = _____ fetch(\"id\");",
      "answer": "await",
      "options": [
        "await",
        "yield",
        "async",
        "wait"
      ],
      "explanation": "await pauses execution until a Promise settles."
    },
    {
      "id": 40,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "const res = _____ fetch(\"test\");",
      "answer": "await",
      "options": [
        "await",
        "async",
        "wait",
        "yield"
      ],
      "explanation": "await pauses execution until a Promise settles."
    },
    {
      "id": 41,
      "type": "choice",
      "difficulty": "advanced",
      "code": "const count = arr.reduce((acc, val) => acc + val, _____);",
      "answer": "0",
      "options": [
        "[]",
        "1",
        "null",
        "0"
      ],
      "explanation": "Provide 0 as the initial value for summing numbers."
    },
    {
      "id": 42,
      "type": "typing",
      "difficulty": "advanced",
      "code": "const sum = arr.reduce((acc, val) => acc + val, _____);",
      "answer": "0",
      "options": [
        "[]",
        "1",
        "0",
        "null"
      ],
      "explanation": "Provide 0 as the initial value for summing numbers."
    },
    {
      "id": 43,
      "type": "choice",
      "difficulty": "advanced",
      "code": "class index _____ Component { }",
      "answer": "extends",
      "options": [
        "extends",
        "implements",
        "uses",
        "inherits"
      ],
      "explanation": "extends creates a child class."
    },
    {
      "id": 44,
      "type": "typing",
      "difficulty": "advanced",
      "code": "class result _____ Component { }",
      "answer": "extends",
      "options": [
        "extends",
        "uses",
        "implements",
        "inherits"
      ],
      "explanation": "extends creates a child class."
    },
    {
      "id": 45,
      "type": "choice",
      "difficulty": "advanced",
      "code": "_____() { super(); }",
      "answer": "constructor",
      "options": [
        "init",
        "create",
        "build",
        "constructor"
      ],
      "explanation": "The constructor initializes a new class instance."
    },
    {
      "id": 46,
      "type": "typing",
      "difficulty": "advanced",
      "code": "_____() { super(); }",
      "answer": "constructor",
      "options": [
        "constructor",
        "init",
        "create",
        "build"
      ],
      "explanation": "The constructor initializes a new class instance."
    },
    {
      "id": 47,
      "type": "choice",
      "difficulty": "advanced",
      "code": "const sum = Object._____({}, obj, obj2);",
      "answer": "assign",
      "options": [
        "assign",
        "merge",
        "clone",
        "copy"
      ],
      "explanation": "Object.assign copies properties to a target object."
    },
    {
      "id": 48,
      "type": "typing",
      "difficulty": "advanced",
      "code": "const user = Object._____({}, obj, obj2);",
      "answer": "assign",
      "options": [
        "copy",
        "clone",
        "merge",
        "assign"
      ],
      "explanation": "Object.assign copies properties to a target object."
    },
    {
      "id": 49,
      "type": "choice",
      "difficulty": "advanced",
      "code": "const result = [ ...arr1, _____arr2 ];",
      "answer": "...",
      "options": [
        "...",
        "&",
        "..",
        "*"
      ],
      "explanation": "The spread ... operator expands an iterable."
    },
    {
      "id": 50,
      "type": "typing",
      "difficulty": "advanced",
      "code": "const item = [ ...arr1, _____arr2 ];",
      "answer": "...",
      "options": [
        "&",
        "...",
        "..",
        "*"
      ],
      "explanation": "The spread ... operator expands an iterable."
    },
    {
      "id": 51,
      "type": "choice",
      "difficulty": "advanced",
      "code": "data?.prop_____safe",
      "answer": "?.",
      "options": [
        "->",
        "?",
        "?.",
        "?.?"
      ],
      "explanation": "?. is optional chaining, safely accessing nested properties."
    },
    {
      "id": 52,
      "type": "typing",
      "difficulty": "advanced",
      "code": "value?.prop_____safe",
      "answer": "?.",
      "options": [
        "?.?",
        "?",
        "->",
        "?."
      ],
      "explanation": "?. is optional chaining, safely accessing nested properties."
    },
    {
      "id": 53,
      "type": "choice",
      "difficulty": "advanced",
      "code": "const user = a ?? _____",
      "answer": "b",
      "options": [
        "b",
        "||",
        "!",
        "null"
      ],
      "explanation": "?? is the nullish coalescing operator."
    },
    {
      "id": 54,
      "type": "typing",
      "difficulty": "advanced",
      "code": "const node = a ?? _____",
      "answer": "b",
      "options": [
        "b",
        "||",
        "!",
        "null"
      ],
      "explanation": "?? is the nullish coalescing operator."
    },
    {
      "id": 55,
      "type": "choice",
      "difficulty": "advanced",
      "code": "function* item() { _____ 1; }",
      "answer": "yield",
      "options": [
        "await",
        "return",
        "yield",
        "give"
      ],
      "explanation": "yield pauses a generator function."
    },
    {
      "id": 56,
      "type": "typing",
      "difficulty": "advanced",
      "code": "function* num() { _____ 1; }",
      "answer": "yield",
      "options": [
        "yield",
        "return",
        "await",
        "give"
      ],
      "explanation": "yield pauses a generator function."
    },
    {
      "id": 57,
      "type": "choice",
      "difficulty": "advanced",
      "code": "Promise._____(promises).then(...)",
      "answer": "all",
      "options": [
        "all",
        "any",
        "race",
        "group"
      ],
      "explanation": "Promise.all waits for all promises to resolve."
    },
    {
      "id": 58,
      "type": "typing",
      "difficulty": "advanced",
      "code": "Promise._____(promises).then(...)",
      "answer": "all",
      "options": [
        "group",
        "race",
        "any",
        "all"
      ],
      "explanation": "Promise.all waits for all promises to resolve."
    },
    {
      "id": 59,
      "type": "choice",
      "difficulty": "advanced",
      "code": "const map = new _____();",
      "answer": "Map",
      "options": [
        "Object",
        "Hash",
        "Dict",
        "Map"
      ],
      "explanation": "Map creates a new key-value collection."
    },
    {
      "id": 60,
      "type": "typing",
      "difficulty": "advanced",
      "code": "const map = new _____();",
      "answer": "Map",
      "options": [
        "Object",
        "Hash",
        "Dict",
        "Map"
      ],
      "explanation": "Map creates a new key-value collection."
    }
  ],
  "python": [
    {
      "id": 1,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ = 5",
      "answer": "V1",
      "options": [
        "V1",
        "def",
        "let",
        "var"
      ],
      "explanation": "Variables are declared simply by assigning a value."
    },
    {
      "id": 2,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ = 100",
      "answer": "V1",
      "options": [
        "var",
        "let",
        "V1",
        "def"
      ],
      "explanation": "Variables are declared simply by assigning a value."
    },
    {
      "id": 3,
      "type": "choice",
      "difficulty": "beginner",
      "code": "if index _____ 10:",
      "answer": "==",
      "options": [
        "is",
        "===",
        "=",
        "=="
      ],
      "explanation": "Use == for value equality in Python."
    },
    {
      "id": 4,
      "type": "typing",
      "difficulty": "beginner",
      "code": "if result _____ 256:",
      "answer": "==",
      "options": [
        "is",
        "===",
        "==",
        "="
      ],
      "explanation": "Use == for value equality in Python."
    },
    {
      "id": 5,
      "type": "choice",
      "difficulty": "beginner",
      "code": "if total > 42: pass\n_____ pass",
      "answer": "else:",
      "options": [
        "elif:",
        "else",
        "otherwise:",
        "else:"
      ],
      "explanation": "else is followed by a colon."
    },
    {
      "id": 6,
      "type": "typing",
      "difficulty": "beginner",
      "code": "if data > 1: pass\n_____ pass",
      "answer": "else:",
      "options": [
        "else",
        "otherwise:",
        "else:",
        "elif:"
      ],
      "explanation": "else is followed by a colon."
    },
    {
      "id": 7,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ sum < 100:",
      "answer": "elif",
      "options": [
        "elif",
        "else if",
        "elseif",
        "if else"
      ],
      "explanation": "elif stands for else if."
    },
    {
      "id": 8,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ user < 0:",
      "answer": "elif",
      "options": [
        "elif",
        "if else",
        "else if",
        "elseif"
      ],
      "explanation": "elif stands for else if."
    },
    {
      "id": 9,
      "type": "choice",
      "difficulty": "beginner",
      "code": "for result _____ range(256):",
      "answer": "in",
      "options": [
        "to",
        "in",
        "from",
        "of"
      ],
      "explanation": "Use in to iterate over a sequence."
    },
    {
      "id": 10,
      "type": "typing",
      "difficulty": "beginner",
      "code": "for item _____ range(99):",
      "answer": "in",
      "options": [
        "from",
        "of",
        "in",
        "to"
      ],
      "explanation": "Use in to iterate over a sequence."
    },
    {
      "id": 11,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ data():",
      "answer": "def",
      "options": [
        "def",
        "function",
        "func",
        "fn"
      ],
      "explanation": "def defines a new function."
    },
    {
      "id": 12,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ value():",
      "answer": "def",
      "options": [
        "fn",
        "def",
        "func",
        "function"
      ],
      "explanation": "def defines a new function."
    },
    {
      "id": 13,
      "type": "choice",
      "difficulty": "beginner",
      "code": "user = _____ 0, 99 ]",
      "answer": "[",
      "options": [
        "[",
        "{",
        "<",
        "("
      ],
      "explanation": "Lists use square brackets."
    },
    {
      "id": 14,
      "type": "typing",
      "difficulty": "beginner",
      "code": "node = _____ 3, 5 ]",
      "answer": "[",
      "options": [
        "[",
        "(",
        "<",
        "{"
      ],
      "explanation": "Lists use square brackets."
    },
    {
      "id": 15,
      "type": "choice",
      "difficulty": "beginner",
      "code": "item = _____ \"user\": 99 }",
      "answer": "{",
      "options": [
        "{",
        "[",
        "(",
        "<"
      ],
      "explanation": "Dictionaries use curly braces."
    },
    {
      "id": 16,
      "type": "typing",
      "difficulty": "beginner",
      "code": "num = _____ \"hello\": 5 }",
      "answer": "{",
      "options": [
        "{",
        "<",
        "[",
        "("
      ],
      "explanation": "Dictionaries use curly braces."
    },
    {
      "id": 17,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____(\"name\")",
      "answer": "print",
      "options": [
        "print",
        "echo",
        "console.log",
        "Log"
      ],
      "explanation": "print outputs to standard out."
    },
    {
      "id": 18,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____(\"world\")",
      "answer": "print",
      "options": [
        "console.log",
        "Log",
        "echo",
        "print"
      ],
      "explanation": "print outputs to standard out."
    },
    {
      "id": 19,
      "type": "choice",
      "difficulty": "beginner",
      "code": "while node < 3_____",
      "answer": ":",
      "options": [
        ":",
        ";",
        "{",
        "do"
      ],
      "explanation": "Control flow structures end with a colon."
    },
    {
      "id": 20,
      "type": "typing",
      "difficulty": "beginner",
      "code": "while map < 42_____",
      "answer": ":",
      "options": [
        ";",
        "do",
        "{",
        ":"
      ],
      "explanation": "Control flow structures end with a colon."
    },
    {
      "id": 21,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "count = [x _____ x in arr]",
      "answer": "for",
      "options": [
        "loop",
        "if",
        "where",
        "for"
      ],
      "explanation": "List comprehensions use for...in."
    },
    {
      "id": 22,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "sum = [x _____ x in arr]",
      "answer": "for",
      "options": [
        "where",
        "for",
        "loop",
        "if"
      ],
      "explanation": "List comprehensions use for...in."
    },
    {
      "id": 23,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "index = lambda x_____ x * 10",
      "answer": ":",
      "options": [
        ":",
        "->",
        "=>",
        "="
      ],
      "explanation": "Lambda arguments are separated from the body with a colon."
    },
    {
      "id": 24,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "result = lambda x_____ x * 256",
      "answer": ":",
      "options": [
        "=>",
        "=",
        "->",
        ":"
      ],
      "explanation": "Lambda arguments are separated from the body with a colon."
    },
    {
      "id": 25,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "import total _____ v",
      "answer": "as",
      "options": [
        "from",
        "alias",
        "like",
        "as"
      ],
      "explanation": "as aliases an imported module."
    },
    {
      "id": 26,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "import data _____ v",
      "answer": "as",
      "options": [
        "like",
        "alias",
        "from",
        "as"
      ],
      "explanation": "as aliases an imported module."
    },
    {
      "id": 27,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "_____ sum(Exception):",
      "answer": "class",
      "options": [
        "type",
        "def",
        "struct",
        "class"
      ],
      "explanation": "class defines a new object type."
    },
    {
      "id": 28,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "_____ user(Exception):",
      "answer": "class",
      "options": [
        "class",
        "def",
        "struct",
        "type"
      ],
      "explanation": "class defines a new object type."
    },
    {
      "id": 29,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "def __init__(_____, val):",
      "answer": "self",
      "options": [
        "obj",
        "self",
        "this",
        "me"
      ],
      "explanation": "self refers to the instance object."
    },
    {
      "id": 30,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "def __init__(_____, val):",
      "answer": "self",
      "options": [
        "obj",
        "me",
        "this",
        "self"
      ],
      "explanation": "self refers to the instance object."
    },
    {
      "id": 31,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "try: pass\n_____ Exception as e: pass",
      "answer": "except",
      "options": [
        "catch",
        "error",
        "except",
        "rescue"
      ],
      "explanation": "except catches exceptions."
    },
    {
      "id": 32,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "try: pass\n_____ Exception as e: pass",
      "answer": "except",
      "options": [
        "except",
        "rescue",
        "catch",
        "error"
      ],
      "explanation": "except catches exceptions."
    },
    {
      "id": 33,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "with open(\"file.txt\") _____ f:",
      "answer": "as",
      "options": [
        "load",
        "in",
        "is",
        "as"
      ],
      "explanation": "as assigns the context manager return value."
    },
    {
      "id": 34,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "with open(\"id\") _____ f:",
      "answer": "as",
      "options": [
        "as",
        "in",
        "load",
        "is"
      ],
      "explanation": "as assigns the context manager return value."
    },
    {
      "id": 35,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "item = True _____ condition else False",
      "answer": "if",
      "options": [
        "is",
        "?",
        "when",
        "if"
      ],
      "explanation": "Ternary in Python is: A if Condition else B."
    },
    {
      "id": 36,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "num = True _____ condition else False",
      "answer": "if",
      "options": [
        "is",
        "?",
        "when",
        "if"
      ],
      "explanation": "Ternary in Python is: A if Condition else B."
    },
    {
      "id": 37,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "if value _____ None:",
      "answer": "is",
      "options": [
        "is",
        "==",
        "=",
        "==="
      ],
      "explanation": "Use is to check identity against None."
    },
    {
      "id": 38,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "if arr _____ None:",
      "answer": "is",
      "options": [
        "===",
        "=",
        "==",
        "is"
      ],
      "explanation": "Use is to check identity against None."
    },
    {
      "id": 39,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "node._____(val)",
      "answer": "append",
      "options": [
        "append",
        "push",
        "add",
        "insert"
      ],
      "explanation": "append adds an item to a list."
    },
    {
      "id": 40,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "map._____(val)",
      "answer": "append",
      "options": [
        "insert",
        "add",
        "push",
        "append"
      ],
      "explanation": "append adds an item to a list."
    },
    {
      "id": 41,
      "type": "choice",
      "difficulty": "advanced",
      "code": "@_____",
      "answer": "property",
      "options": [
        "getter",
        "property",
        "get",
        "attribute"
      ],
      "explanation": "@property creates a read-only attribute."
    },
    {
      "id": 42,
      "type": "typing",
      "difficulty": "advanced",
      "code": "@_____",
      "answer": "property",
      "options": [
        "attribute",
        "property",
        "get",
        "getter"
      ],
      "explanation": "@property creates a read-only attribute."
    },
    {
      "id": 43,
      "type": "choice",
      "difficulty": "advanced",
      "code": "index = {k: v for k, v _____ dict.items()}",
      "answer": "in",
      "options": [
        "of",
        "from",
        "with",
        "in"
      ],
      "explanation": "Dict comprehensions use for...in."
    },
    {
      "id": 44,
      "type": "typing",
      "difficulty": "advanced",
      "code": "result = {k: v for k, v _____ dict.items()}",
      "answer": "in",
      "options": [
        "in",
        "of",
        "from",
        "with"
      ],
      "explanation": "Dict comprehensions use for...in."
    },
    {
      "id": 45,
      "type": "choice",
      "difficulty": "advanced",
      "code": "def func(**_____):",
      "answer": "kwargs",
      "options": [
        "dict",
        "args",
        "kwargs",
        "params"
      ],
      "explanation": "**kwargs collects keyword arguments."
    },
    {
      "id": 46,
      "type": "typing",
      "difficulty": "advanced",
      "code": "def func(**_____):",
      "answer": "kwargs",
      "options": [
        "kwargs",
        "dict",
        "args",
        "params"
      ],
      "explanation": "**kwargs collects keyword arguments."
    },
    {
      "id": 47,
      "type": "choice",
      "difficulty": "advanced",
      "code": "def func(*_____):",
      "answer": "args",
      "options": [
        "args",
        "kwargs",
        "list",
        "params"
      ],
      "explanation": "*args collects positional arguments."
    },
    {
      "id": 48,
      "type": "typing",
      "difficulty": "advanced",
      "code": "def func(*_____):",
      "answer": "args",
      "options": [
        "args",
        "list",
        "params",
        "kwargs"
      ],
      "explanation": "*args collects positional arguments."
    },
    {
      "id": 49,
      "type": "choice",
      "difficulty": "advanced",
      "code": "class result(metaclass=_____):",
      "answer": "ABCMeta",
      "options": [
        "Interface",
        "ABCMeta",
        "Abstract",
        "Base"
      ],
      "explanation": "ABCMeta is used for abstract base classes."
    },
    {
      "id": 50,
      "type": "typing",
      "difficulty": "advanced",
      "code": "class item(metaclass=_____):",
      "answer": "ABCMeta",
      "options": [
        "ABCMeta",
        "Abstract",
        "Interface",
        "Base"
      ],
      "explanation": "ABCMeta is used for abstract base classes."
    },
    {
      "id": 51,
      "type": "choice",
      "difficulty": "advanced",
      "code": "async _____ func():",
      "answer": "def",
      "options": [
        "await",
        "def",
        "function",
        "task"
      ],
      "explanation": "async def creates a coroutine."
    },
    {
      "id": 52,
      "type": "typing",
      "difficulty": "advanced",
      "code": "async _____ func():",
      "answer": "def",
      "options": [
        "function",
        "def",
        "task",
        "await"
      ],
      "explanation": "async def creates a coroutine."
    },
    {
      "id": 53,
      "type": "choice",
      "difficulty": "advanced",
      "code": "_____ asyncio.sleep(0)",
      "answer": "await",
      "options": [
        "async",
        "wait",
        "await",
        "yield"
      ],
      "explanation": "await pauses a coroutine."
    },
    {
      "id": 54,
      "type": "typing",
      "difficulty": "advanced",
      "code": "_____ asyncio.sleep(3)",
      "answer": "await",
      "options": [
        "wait",
        "yield",
        "async",
        "await"
      ],
      "explanation": "await pauses a coroutine."
    },
    {
      "id": 55,
      "type": "choice",
      "difficulty": "advanced",
      "code": "try: pass\nfinally_____ pass",
      "answer": ":",
      "options": [
        ":",
        "{",
        "do",
        "->"
      ],
      "explanation": "finally also ends with a colon."
    },
    {
      "id": 56,
      "type": "typing",
      "difficulty": "advanced",
      "code": "try: pass\nfinally_____ pass",
      "answer": ":",
      "options": [
        ":",
        "{",
        "->",
        "do"
      ],
      "explanation": "finally also ends with a colon."
    },
    {
      "id": 57,
      "type": "choice",
      "difficulty": "advanced",
      "code": "value = set([1024]) _____ set([3])",
      "answer": "|",
      "options": [
        "U",
        "&",
        "+",
        "|"
      ],
      "explanation": "| is the union operator for sets."
    },
    {
      "id": 58,
      "type": "typing",
      "difficulty": "advanced",
      "code": "arr = set([10]) _____ set([42])",
      "answer": "|",
      "options": [
        "&",
        "+",
        "|",
        "U"
      ],
      "explanation": "| is the union operator for sets."
    },
    {
      "id": 59,
      "type": "choice",
      "difficulty": "advanced",
      "code": "def node(x: int) -> _____: return x",
      "answer": "int",
      "options": [
        "bool",
        "str",
        "void",
        "int"
      ],
      "explanation": "Type hinting the return value."
    },
    {
      "id": 60,
      "type": "typing",
      "difficulty": "advanced",
      "code": "def map(x: int) -> _____: return x",
      "answer": "int",
      "options": [
        "int",
        "void",
        "str",
        "bool"
      ],
      "explanation": "Type hinting the return value."
    }
  ],
  "c": [
    {
      "id": 1,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ count = 5;",
      "answer": "int",
      "options": [
        "var",
        "int",
        "number",
        "let"
      ],
      "explanation": "int declares an integer variable."
    },
    {
      "id": 2,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ sum = 100;",
      "answer": "int",
      "options": [
        "let",
        "var",
        "number",
        "int"
      ],
      "explanation": "int declares an integer variable."
    },
    {
      "id": 3,
      "type": "choice",
      "difficulty": "beginner",
      "code": "if (index _____ 10) { }",
      "answer": "==",
      "options": [
        "!=",
        "===",
        "=",
        "=="
      ],
      "explanation": "== checks equality."
    },
    {
      "id": 4,
      "type": "typing",
      "difficulty": "beginner",
      "code": "if (result _____ 256) { }",
      "answer": "==",
      "options": [
        "=",
        "===",
        "!=",
        "=="
      ],
      "explanation": "== checks equality."
    },
    {
      "id": 5,
      "type": "choice",
      "difficulty": "beginner",
      "code": "for (int total = 0; total < 42; total_____) { }",
      "answer": "++",
      "options": [
        "p",
        "+1",
        "+=1",
        "++"
      ],
      "explanation": "++ increments."
    },
    {
      "id": 6,
      "type": "typing",
      "difficulty": "beginner",
      "code": "for (int data = 0; data < 1; data_____) { }",
      "answer": "++",
      "options": [
        "+=1",
        "++",
        "+1",
        "p"
      ],
      "explanation": "++ increments."
    },
    {
      "id": 7,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ (sum < 100) { }",
      "answer": "while",
      "options": [
        "for",
        "while",
        "until",
        "loop"
      ],
      "explanation": "while loops continue while condition is true."
    },
    {
      "id": 8,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ (user < 0) { }",
      "answer": "while",
      "options": [
        "for",
        "loop",
        "until",
        "while"
      ],
      "explanation": "while loops continue while condition is true."
    },
    {
      "id": 9,
      "type": "choice",
      "difficulty": "beginner",
      "code": "int result(int x) _____ return x; }",
      "answer": "{",
      "options": [
        "{",
        ":",
        "begin",
        "do"
      ],
      "explanation": "Blocks use braces."
    },
    {
      "id": 10,
      "type": "typing",
      "difficulty": "beginner",
      "code": "int item(int x) _____ return x; }",
      "answer": "{",
      "options": [
        "{",
        "do",
        ":",
        "begin"
      ],
      "explanation": "Blocks use braces."
    },
    {
      "id": 11,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____(\"Value: %d\\n\", data);",
      "answer": "printf",
      "options": [
        "printf",
        "print",
        "cout",
        "echo"
      ],
      "explanation": "printf prints formatted output."
    },
    {
      "id": 12,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____(\"Value: %d\\n\", value);",
      "answer": "printf",
      "options": [
        "echo",
        "cout",
        "print",
        "printf"
      ],
      "explanation": "printf prints formatted output."
    },
    {
      "id": 13,
      "type": "choice",
      "difficulty": "beginner",
      "code": "char user[] = _____Hello\";",
      "answer": "\"",
      "options": [
        "'",
        "`",
        "\"",
        "<"
      ],
      "explanation": "Strings use double quotes."
    },
    {
      "id": 14,
      "type": "typing",
      "difficulty": "beginner",
      "code": "char node[] = _____Hello\";",
      "answer": "\"",
      "options": [
        "<",
        "\"",
        "'",
        "`"
      ],
      "explanation": "Strings use double quotes."
    },
    {
      "id": 15,
      "type": "choice",
      "difficulty": "beginner",
      "code": "return _____;",
      "answer": "0",
      "options": [
        "void",
        "false",
        "null",
        "0"
      ],
      "explanation": "main usually returns 0."
    },
    {
      "id": 16,
      "type": "typing",
      "difficulty": "beginner",
      "code": "return _____;",
      "answer": "0",
      "options": [
        "void",
        "null",
        "false",
        "0"
      ],
      "explanation": "main usually returns 0."
    },
    {
      "id": 17,
      "type": "choice",
      "difficulty": "beginner",
      "code": "#include <_____>",
      "answer": "stdio.h",
      "options": [
        "string.h",
        "iostream",
        "stdlib.h",
        "stdio.h"
      ],
      "explanation": "stdio.h is standard I/O."
    },
    {
      "id": 18,
      "type": "typing",
      "difficulty": "beginner",
      "code": "#include <_____>",
      "answer": "stdio.h",
      "options": [
        "stdio.h",
        "iostream",
        "string.h",
        "stdlib.h"
      ],
      "explanation": "stdio.h is standard I/O."
    },
    {
      "id": 19,
      "type": "choice",
      "difficulty": "beginner",
      "code": "int main(_____) { }",
      "answer": "void",
      "options": [
        "void",
        "int",
        "args",
        "null"
      ],
      "explanation": "void means no parameters."
    },
    {
      "id": 20,
      "type": "typing",
      "difficulty": "beginner",
      "code": "int main(_____) { }",
      "answer": "void",
      "options": [
        "args",
        "null",
        "void",
        "int"
      ],
      "explanation": "void means no parameters."
    },
    {
      "id": 21,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "int *count = _____5;",
      "answer": "&",
      "options": [
        "&",
        "*",
        "@",
        "ptr"
      ],
      "explanation": "& gets the address of a variable."
    },
    {
      "id": 22,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "int *sum = _____100;",
      "answer": "&",
      "options": [
        "*",
        "ptr",
        "&",
        "@"
      ],
      "explanation": "& gets the address of a variable."
    },
    {
      "id": 23,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "printf(\"%d\", _____index);",
      "answer": "*",
      "options": [
        "$",
        "#",
        "*",
        "&"
      ],
      "explanation": "* dereferences a pointer."
    },
    {
      "id": 24,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "printf(\"%d\", _____result);",
      "answer": "*",
      "options": [
        "#",
        "$",
        "&",
        "*"
      ],
      "explanation": "* dereferences a pointer."
    },
    {
      "id": 25,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "total = (int *)_____(42 * sizeof(int));",
      "answer": "malloc",
      "options": [
        "alloc",
        "create",
        "new",
        "malloc"
      ],
      "explanation": "malloc allocates memory dynamically."
    },
    {
      "id": 26,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "data = (int *)_____(1 * sizeof(int));",
      "answer": "malloc",
      "options": [
        "create",
        "malloc",
        "alloc",
        "new"
      ],
      "explanation": "malloc allocates memory dynamically."
    },
    {
      "id": 27,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "_____(sum);",
      "answer": "free",
      "options": [
        "free",
        "destroy",
        "delete",
        "release"
      ],
      "explanation": "free deallocates heap memory."
    },
    {
      "id": 28,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "_____(user);",
      "answer": "free",
      "options": [
        "destroy",
        "release",
        "delete",
        "free"
      ],
      "explanation": "free deallocates heap memory."
    },
    {
      "id": 29,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "struct _____ { int id; };",
      "answer": "Node",
      "options": [
        "Node",
        "struct",
        "class",
        "type"
      ],
      "explanation": "Declares a struct name."
    },
    {
      "id": 30,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "struct _____ { int id; };",
      "answer": "Node",
      "options": [
        "type",
        "Node",
        "class",
        "struct"
      ],
      "explanation": "Declares a struct name."
    },
    {
      "id": 31,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "typedef struct Node _____",
      "answer": "Node;",
      "options": [
        "Node;",
        "node",
        "Struct",
        "new"
      ],
      "explanation": "typedef aliases a type."
    },
    {
      "id": 32,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "typedef struct Node _____",
      "answer": "Node;",
      "options": [
        "new",
        "node",
        "Struct",
        "Node;"
      ],
      "explanation": "typedef aliases a type."
    },
    {
      "id": 33,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "user_____id = 0;",
      "answer": "->",
      "options": [
        ".",
        "::",
        "->",
        "=>"
      ],
      "explanation": "-> accesses a struct member via pointer."
    },
    {
      "id": 34,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "node_____id = 3;",
      "answer": "->",
      "options": [
        "->",
        ".",
        "::",
        "=>"
      ],
      "explanation": "-> accesses a struct member via pointer."
    },
    {
      "id": 35,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "FILE *f = _____(\"user\", \"r\");",
      "answer": "fopen",
      "options": [
        "file",
        "read",
        "open",
        "fopen"
      ],
      "explanation": "fopen opens a file."
    },
    {
      "id": 36,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "FILE *f = _____(\"hello\", \"r\");",
      "answer": "fopen",
      "options": [
        "fopen",
        "file",
        "open",
        "read"
      ],
      "explanation": "fopen opens a file."
    },
    {
      "id": 37,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "switch (value) { _____ 1024: break; }",
      "answer": "case",
      "options": [
        "if",
        "when",
        "match",
        "case"
      ],
      "explanation": "case branch in switch."
    },
    {
      "id": 38,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "switch (arr) { _____ 10: break; }",
      "answer": "case",
      "options": [
        "if",
        "case",
        "when",
        "match"
      ],
      "explanation": "case branch in switch."
    },
    {
      "id": 39,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "enum { A = 0, B = _____ };",
      "answer": "1",
      "options": [
        "0",
        "2",
        "10",
        "1"
      ],
      "explanation": "enums increment sequentially by default."
    },
    {
      "id": 40,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "enum { A = 0, B = _____ };",
      "answer": "1",
      "options": [
        "0",
        "10",
        "2",
        "1"
      ],
      "explanation": "enums increment sequentially by default."
    },
    {
      "id": 41,
      "type": "choice",
      "difficulty": "advanced",
      "code": "void (*count)(int) = _____func;",
      "answer": "&",
      "options": [
        "&",
        "*",
        "@",
        "func"
      ],
      "explanation": "Address of a function."
    },
    {
      "id": 42,
      "type": "typing",
      "difficulty": "advanced",
      "code": "void (*sum)(int) = _____func;",
      "answer": "&",
      "options": [
        "&",
        "*",
        "@",
        "func"
      ],
      "explanation": "Address of a function."
    },
    {
      "id": 43,
      "type": "choice",
      "difficulty": "advanced",
      "code": "volatile int _____ = 10;",
      "answer": "V1",
      "options": [
        "val",
        "let",
        "V1",
        "var"
      ],
      "explanation": "volatile informs compiler variable can change externally."
    },
    {
      "id": 44,
      "type": "typing",
      "difficulty": "advanced",
      "code": "volatile int _____ = 256;",
      "answer": "V1",
      "options": [
        "var",
        "let",
        "val",
        "V1"
      ],
      "explanation": "volatile informs compiler variable can change externally."
    },
    {
      "id": 45,
      "type": "choice",
      "difficulty": "advanced",
      "code": "#ifndef total \n #define _____ \n #endif",
      "answer": "V1",
      "options": [
        "V1",
        "MACRO",
        "NULL",
        "INCLUDE"
      ],
      "explanation": "Include guards."
    },
    {
      "id": 46,
      "type": "typing",
      "difficulty": "advanced",
      "code": "#ifndef data \n #define _____ \n #endif",
      "answer": "V1",
      "options": [
        "MACRO",
        "V1",
        "NULL",
        "INCLUDE"
      ],
      "explanation": "Include guards."
    },
    {
      "id": 47,
      "type": "choice",
      "difficulty": "advanced",
      "code": "sum = realloc(sum, _____ * sizeof(int));",
      "answer": "N1",
      "options": [
        "mem",
        "N1",
        "new",
        "size"
      ],
      "explanation": "realloc resizes memory."
    },
    {
      "id": 48,
      "type": "typing",
      "difficulty": "advanced",
      "code": "user = realloc(user, _____ * sizeof(int));",
      "answer": "N1",
      "options": [
        "new",
        "mem",
        "size",
        "N1"
      ],
      "explanation": "realloc resizes memory."
    },
    {
      "id": 49,
      "type": "choice",
      "difficulty": "advanced",
      "code": "union _____ { int i; float f; };",
      "answer": "V1",
      "options": [
        "struct",
        "class",
        "type",
        "V1"
      ],
      "explanation": "union holds one of multiple types."
    },
    {
      "id": 50,
      "type": "typing",
      "difficulty": "advanced",
      "code": "union _____ { int i; float f; };",
      "answer": "V1",
      "options": [
        "class",
        "V1",
        "type",
        "struct"
      ],
      "explanation": "union holds one of multiple types."
    },
    {
      "id": 51,
      "type": "choice",
      "difficulty": "advanced",
      "code": "int data[1][_____];",
      "answer": "N2",
      "options": [
        "int",
        "N2",
        "N1",
        "0"
      ],
      "explanation": "2D array declaration."
    },
    {
      "id": 52,
      "type": "typing",
      "difficulty": "advanced",
      "code": "int value[1024][_____];",
      "answer": "N2",
      "options": [
        "N2",
        "N1",
        "int",
        "0"
      ],
      "explanation": "2D array declaration."
    },
    {
      "id": 53,
      "type": "choice",
      "difficulty": "advanced",
      "code": "sprintf(buf, \"%d\", _____);",
      "answer": "V1",
      "options": [
        "&",
        "N1",
        "buf",
        "V1"
      ],
      "explanation": "sprintf writes to a string buffer."
    },
    {
      "id": 54,
      "type": "typing",
      "difficulty": "advanced",
      "code": "sprintf(buf, \"%d\", _____);",
      "answer": "V1",
      "options": [
        "&",
        "N1",
        "buf",
        "V1"
      ],
      "explanation": "sprintf writes to a string buffer."
    },
    {
      "id": 55,
      "type": "choice",
      "difficulty": "advanced",
      "code": "pthread_create(&t, NULL, func, _____);",
      "answer": "NULL",
      "options": [
        "NULL",
        "void",
        "0",
        "args"
      ],
      "explanation": "Passing args to thread."
    },
    {
      "id": 56,
      "type": "typing",
      "difficulty": "advanced",
      "code": "pthread_create(&t, NULL, func, _____);",
      "answer": "NULL",
      "options": [
        "NULL",
        "void",
        "0",
        "args"
      ],
      "explanation": "Passing args to thread."
    },
    {
      "id": 57,
      "type": "choice",
      "difficulty": "advanced",
      "code": "pthread_mutex_lock(&_____);",
      "answer": "V1",
      "options": [
        "V1",
        "mutex",
        "m",
        "lock"
      ],
      "explanation": "Locking a mutex."
    },
    {
      "id": 58,
      "type": "typing",
      "difficulty": "advanced",
      "code": "pthread_mutex_lock(&_____);",
      "answer": "V1",
      "options": [
        "lock",
        "mutex",
        "m",
        "V1"
      ],
      "explanation": "Locking a mutex."
    },
    {
      "id": 59,
      "type": "choice",
      "difficulty": "advanced",
      "code": "extern int _____;",
      "answer": "V1",
      "options": [
        "ext",
        "var",
        "global",
        "V1"
      ],
      "explanation": "extern declares an external variable."
    },
    {
      "id": 60,
      "type": "typing",
      "difficulty": "advanced",
      "code": "extern int _____;",
      "answer": "V1",
      "options": [
        "ext",
        "V1",
        "global",
        "var"
      ],
      "explanation": "extern declares an external variable."
    }
  ],
  "java": [
    {
      "id": 1,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ count = 5;",
      "answer": "int",
      "options": [
        "number",
        "var",
        "int",
        "let"
      ],
      "explanation": "int is a primitive type."
    },
    {
      "id": 2,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ sum = 100;",
      "answer": "int",
      "options": [
        "var",
        "number",
        "int",
        "let"
      ],
      "explanation": "int is a primitive type."
    },
    {
      "id": 3,
      "type": "choice",
      "difficulty": "beginner",
      "code": "if (index _____ 10) { }",
      "answer": "==",
      "options": [
        "===",
        "=",
        "==",
        "eq"
      ],
      "explanation": "== compares primitives."
    },
    {
      "id": 4,
      "type": "typing",
      "difficulty": "beginner",
      "code": "if (result _____ 256) { }",
      "answer": "==",
      "options": [
        "==",
        "eq",
        "=",
        "==="
      ],
      "explanation": "== compares primitives."
    },
    {
      "id": 5,
      "type": "choice",
      "difficulty": "beginner",
      "code": "for (int total = 0; total < 42; total_____) { }",
      "answer": "++",
      "options": [
        "++",
        "p",
        "+1",
        "+=1"
      ],
      "explanation": "++ increments."
    },
    {
      "id": 6,
      "type": "typing",
      "difficulty": "beginner",
      "code": "for (int data = 0; data < 1; data_____) { }",
      "answer": "++",
      "options": [
        "+1",
        "+=1",
        "p",
        "++"
      ],
      "explanation": "++ increments."
    },
    {
      "id": 7,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ (sum < 100) { }",
      "answer": "while",
      "options": [
        "until",
        "while",
        "for",
        "loop"
      ],
      "explanation": "while loop."
    },
    {
      "id": 8,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ (user < 0) { }",
      "answer": "while",
      "options": [
        "for",
        "loop",
        "until",
        "while"
      ],
      "explanation": "while loop."
    },
    {
      "id": 9,
      "type": "choice",
      "difficulty": "beginner",
      "code": "public _____ result() { }",
      "answer": "void",
      "options": [
        "empty",
        "int",
        "null",
        "void"
      ],
      "explanation": "void means no return."
    },
    {
      "id": 10,
      "type": "typing",
      "difficulty": "beginner",
      "code": "public _____ item() { }",
      "answer": "void",
      "options": [
        "empty",
        "null",
        "int",
        "void"
      ],
      "explanation": "void means no return."
    },
    {
      "id": 11,
      "type": "choice",
      "difficulty": "beginner",
      "code": "System.out._____(data);",
      "answer": "println",
      "options": [
        "println",
        "print",
        "out",
        "log"
      ],
      "explanation": "println prints a line."
    },
    {
      "id": 12,
      "type": "typing",
      "difficulty": "beginner",
      "code": "System.out._____(value);",
      "answer": "println",
      "options": [
        "out",
        "println",
        "print",
        "log"
      ],
      "explanation": "println prints a line."
    },
    {
      "id": 13,
      "type": "choice",
      "difficulty": "beginner",
      "code": "import java.util._____;",
      "answer": "List",
      "options": [
        "Map",
        "Array",
        "List",
        "Collection"
      ],
      "explanation": "Importing from java.util."
    },
    {
      "id": 14,
      "type": "typing",
      "difficulty": "beginner",
      "code": "import java.util._____;",
      "answer": "List",
      "options": [
        "Array",
        "Collection",
        "Map",
        "List"
      ],
      "explanation": "Importing from java.util."
    },
    {
      "id": 15,
      "type": "choice",
      "difficulty": "beginner",
      "code": "public class _____ { }",
      "answer": "Main",
      "options": [
        "class",
        "App",
        "Main",
        "Program"
      ],
      "explanation": "Class declaration."
    },
    {
      "id": 16,
      "type": "typing",
      "difficulty": "beginner",
      "code": "public class _____ { }",
      "answer": "Main",
      "options": [
        "class",
        "Program",
        "App",
        "Main"
      ],
      "explanation": "Class declaration."
    },
    {
      "id": 17,
      "type": "choice",
      "difficulty": "beginner",
      "code": "String value = _____Hello\";",
      "answer": "\"",
      "options": [
        "\"",
        "'",
        "<",
        "`"
      ],
      "explanation": "Strings use double quotes."
    },
    {
      "id": 18,
      "type": "typing",
      "difficulty": "beginner",
      "code": "String arr = _____Hello\";",
      "answer": "\"",
      "options": [
        "\"",
        "'",
        "`",
        "<"
      ],
      "explanation": "Strings use double quotes."
    },
    {
      "id": 19,
      "type": "choice",
      "difficulty": "beginner",
      "code": "return _____;",
      "answer": "V1",
      "options": [
        "0",
        "void",
        "null",
        "V1"
      ],
      "explanation": "Returning a value."
    },
    {
      "id": 20,
      "type": "typing",
      "difficulty": "beginner",
      "code": "return _____;",
      "answer": "V1",
      "options": [
        "V1",
        "0",
        "void",
        "null"
      ],
      "explanation": "Returning a value."
    },
    {
      "id": 21,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "List<String> count = new _____<>();",
      "answer": "ArrayList",
      "options": [
        "Array",
        "List",
        "ArrayList",
        "LinkedList"
      ],
      "explanation": "ArrayList is the implementation."
    },
    {
      "id": 22,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "List<String> sum = new _____<>();",
      "answer": "ArrayList",
      "options": [
        "ArrayList",
        "List",
        "Array",
        "LinkedList"
      ],
      "explanation": "ArrayList is the implementation."
    },
    {
      "id": 23,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "index._____(val);",
      "answer": "add",
      "options": [
        "add",
        "push",
        "append",
        "insert"
      ],
      "explanation": "add() adds to a List."
    },
    {
      "id": 24,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "result._____(val);",
      "answer": "add",
      "options": [
        "push",
        "insert",
        "append",
        "add"
      ],
      "explanation": "add() adds to a List."
    },
    {
      "id": 25,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "public class total _____ Parent { }",
      "answer": "extends",
      "options": [
        "extends",
        "uses",
        "implements",
        "inherits"
      ],
      "explanation": "extends for inheritance."
    },
    {
      "id": 26,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "public class data _____ Parent { }",
      "answer": "extends",
      "options": [
        "extends",
        "implements",
        "inherits",
        "uses"
      ],
      "explanation": "extends for inheritance."
    },
    {
      "id": 27,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "public class sum _____ Interface { }",
      "answer": "implements",
      "options": [
        "implements",
        "obeys",
        "extends",
        "uses"
      ],
      "explanation": "implements for interfaces."
    },
    {
      "id": 28,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "public class user _____ Interface { }",
      "answer": "implements",
      "options": [
        "uses",
        "obeys",
        "extends",
        "implements"
      ],
      "explanation": "implements for interfaces."
    },
    {
      "id": 29,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "try { } _____ (Exception e) { }",
      "answer": "catch",
      "options": [
        "except",
        "catch",
        "rescue",
        "error"
      ],
      "explanation": "catch block for exceptions."
    },
    {
      "id": 30,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "try { } _____ (Exception e) { }",
      "answer": "catch",
      "options": [
        "error",
        "except",
        "catch",
        "rescue"
      ],
      "explanation": "catch block for exceptions."
    },
    {
      "id": 31,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "throw new _____(\"data\");",
      "answer": "Exception",
      "options": [
        "Error",
        "Exception",
        "Fault",
        "Throw"
      ],
      "explanation": "Throwing an Exception."
    },
    {
      "id": 32,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "throw new _____(\"name\");",
      "answer": "Exception",
      "options": [
        "Error",
        "Fault",
        "Exception",
        "Throw"
      ],
      "explanation": "Throwing an Exception."
    },
    {
      "id": 33,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "Map<String, Integer> user = new _____<>();",
      "answer": "HashMap",
      "options": [
        "HashMap",
        "Map",
        "Dict",
        "HashTable"
      ],
      "explanation": "HashMap implements Map."
    },
    {
      "id": 34,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "Map<String, Integer> node = new _____<>();",
      "answer": "HashMap",
      "options": [
        "HashTable",
        "HashMap",
        "Dict",
        "Map"
      ],
      "explanation": "HashMap implements Map."
    },
    {
      "id": 35,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "for (String s _____ list) { }",
      "answer": ":",
      "options": [
        "of",
        "in",
        ":",
        "->"
      ],
      "explanation": "Enhanced for loop uses a colon."
    },
    {
      "id": 36,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "for (String s _____ list) { }",
      "answer": ":",
      "options": [
        "->",
        "in",
        "of",
        ":"
      ],
      "explanation": "Enhanced for loop uses a colon."
    },
    {
      "id": 37,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "value._____(key, val);",
      "answer": "put",
      "options": [
        "put",
        "insert",
        "add",
        "set"
      ],
      "explanation": "put() adds to a Map."
    },
    {
      "id": 38,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "arr._____(key, val);",
      "answer": "put",
      "options": [
        "put",
        "insert",
        "add",
        "set"
      ],
      "explanation": "put() adds to a Map."
    },
    {
      "id": 39,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "_____.length()",
      "answer": "V1",
      "options": [
        "len",
        "arr",
        "str",
        "V1"
      ],
      "explanation": "Calling length method."
    },
    {
      "id": 40,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "_____.length()",
      "answer": "V1",
      "options": [
        "len",
        "arr",
        "str",
        "V1"
      ],
      "explanation": "Calling length method."
    },
    {
      "id": 41,
      "type": "choice",
      "difficulty": "advanced",
      "code": "List<Integer> count = list.stream()._____(x -> x > 5).toList();",
      "answer": "filter",
      "options": [
        "select",
        "find",
        "filter",
        "where"
      ],
      "explanation": "filter() on streams."
    },
    {
      "id": 42,
      "type": "typing",
      "difficulty": "advanced",
      "code": "List<Integer> sum = list.stream()._____(x -> x > 100).toList();",
      "answer": "filter",
      "options": [
        "find",
        "select",
        "where",
        "filter"
      ],
      "explanation": "filter() on streams."
    },
    {
      "id": 43,
      "type": "choice",
      "difficulty": "advanced",
      "code": "public <_____> void print(T item) { }",
      "answer": "T",
      "options": [
        "E",
        "Gen",
        "Type",
        "T"
      ],
      "explanation": "Declaring a generic type T."
    },
    {
      "id": 44,
      "type": "typing",
      "difficulty": "advanced",
      "code": "public <_____> void print(T item) { }",
      "answer": "T",
      "options": [
        "E",
        "Type",
        "T",
        "Gen"
      ],
      "explanation": "Declaring a generic type T."
    },
    {
      "id": 45,
      "type": "choice",
      "difficulty": "advanced",
      "code": "Thread t = new Thread(_____() -> { });",
      "answer": "Runnable",
      "options": [
        "Async",
        "Runnable",
        "Thread",
        "Task"
      ],
      "explanation": "Runnable lambda."
    },
    {
      "id": 46,
      "type": "typing",
      "difficulty": "advanced",
      "code": "Thread t = new Thread(_____() -> { });",
      "answer": "Runnable",
      "options": [
        "Async",
        "Task",
        "Thread",
        "Runnable"
      ],
      "explanation": "Runnable lambda."
    },
    {
      "id": 47,
      "type": "choice",
      "difficulty": "advanced",
      "code": "synchronized(_____) { }",
      "answer": "this",
      "options": [
        "mutex",
        "self",
        "lock",
        "this"
      ],
      "explanation": "Synchronizing on the current instance."
    },
    {
      "id": 48,
      "type": "typing",
      "difficulty": "advanced",
      "code": "synchronized(_____) { }",
      "answer": "this",
      "options": [
        "this",
        "self",
        "lock",
        "mutex"
      ],
      "explanation": "Synchronizing on the current instance."
    },
    {
      "id": 49,
      "type": "choice",
      "difficulty": "advanced",
      "code": "public static final int _____ = 256;",
      "answer": "V1",
      "options": [
        "VAL",
        "CONST",
        "MAX",
        "V1"
      ],
      "explanation": "Static final constants."
    },
    {
      "id": 50,
      "type": "typing",
      "difficulty": "advanced",
      "code": "public static final int _____ = 99;",
      "answer": "V1",
      "options": [
        "CONST",
        "MAX",
        "VAL",
        "V1"
      ],
      "explanation": "Static final constants."
    },
    {
      "id": 51,
      "type": "choice",
      "difficulty": "advanced",
      "code": "Class<?> clazz = data._____();",
      "answer": "getClass",
      "options": [
        "type",
        "class",
        "Class",
        "getClass"
      ],
      "explanation": "Getting the runtime Class."
    },
    {
      "id": 52,
      "type": "typing",
      "difficulty": "advanced",
      "code": "Class<?> clazz = value._____();",
      "answer": "getClass",
      "options": [
        "Class",
        "class",
        "getClass",
        "type"
      ],
      "explanation": "Getting the runtime Class."
    },
    {
      "id": 53,
      "type": "choice",
      "difficulty": "advanced",
      "code": "Optional<String> opt = Optional._____(user);",
      "answer": "ofNullable",
      "options": [
        "empty",
        "of",
        "create",
        "ofNullable"
      ],
      "explanation": "Creating an Optional."
    },
    {
      "id": 54,
      "type": "typing",
      "difficulty": "advanced",
      "code": "Optional<String> opt = Optional._____(node);",
      "answer": "ofNullable",
      "options": [
        "create",
        "empty",
        "of",
        "ofNullable"
      ],
      "explanation": "Creating an Optional."
    },
    {
      "id": 55,
      "type": "choice",
      "difficulty": "advanced",
      "code": "opt._____(val -> { });",
      "answer": "ifPresent",
      "options": [
        "get",
        "map",
        "then",
        "ifPresent"
      ],
      "explanation": "Executing if Optional has value."
    },
    {
      "id": 56,
      "type": "typing",
      "difficulty": "advanced",
      "code": "opt._____(val -> { });",
      "answer": "ifPresent",
      "options": [
        "then",
        "map",
        "get",
        "ifPresent"
      ],
      "explanation": "Executing if Optional has value."
    },
    {
      "id": 57,
      "type": "choice",
      "difficulty": "advanced",
      "code": "executor._____(() -> { });",
      "answer": "submit",
      "options": [
        "submit",
        "execute",
        "add",
        "run"
      ],
      "explanation": "Submitting task to ExecutorService."
    },
    {
      "id": 58,
      "type": "typing",
      "difficulty": "advanced",
      "code": "executor._____(() -> { });",
      "answer": "submit",
      "options": [
        "add",
        "submit",
        "execute",
        "run"
      ],
      "explanation": "Submitting task to ExecutorService."
    },
    {
      "id": 59,
      "type": "choice",
      "difficulty": "advanced",
      "code": "@_____",
      "answer": "Override",
      "options": [
        "Override",
        "Overload",
        "Super",
        "Parent"
      ],
      "explanation": "Annotation for overridden methods."
    },
    {
      "id": 60,
      "type": "typing",
      "difficulty": "advanced",
      "code": "@_____",
      "answer": "Override",
      "options": [
        "Overload",
        "Super",
        "Parent",
        "Override"
      ],
      "explanation": "Annotation for overridden methods."
    }
  ],
  "cpp": [
    {
      "id": 1,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ count = 5;",
      "answer": "int",
      "options": [
        "var",
        "number",
        "int",
        "let"
      ],
      "explanation": "int is an integer."
    },
    {
      "id": 2,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ sum = 100;",
      "answer": "int",
      "options": [
        "let",
        "var",
        "int",
        "number"
      ],
      "explanation": "int is an integer."
    },
    {
      "id": 3,
      "type": "choice",
      "difficulty": "beginner",
      "code": "if (index _____ 10) { }",
      "answer": "==",
      "options": [
        "=",
        "!=",
        "==",
        "==="
      ],
      "explanation": "== is equality."
    },
    {
      "id": 4,
      "type": "typing",
      "difficulty": "beginner",
      "code": "if (result _____ 256) { }",
      "answer": "==",
      "options": [
        "==",
        "=",
        "===",
        "!="
      ],
      "explanation": "== is equality."
    },
    {
      "id": 5,
      "type": "choice",
      "difficulty": "beginner",
      "code": "for (int total = 0; total < 42; total_____) { }",
      "answer": "++",
      "options": [
        "++",
        "+=1",
        "+1",
        "p"
      ],
      "explanation": "++ increments."
    },
    {
      "id": 6,
      "type": "typing",
      "difficulty": "beginner",
      "code": "for (int data = 0; data < 1; data_____) { }",
      "answer": "++",
      "options": [
        "+1",
        "+=1",
        "p",
        "++"
      ],
      "explanation": "++ increments."
    },
    {
      "id": 7,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ (sum < 100) { }",
      "answer": "while",
      "options": [
        "loop",
        "for",
        "while",
        "until"
      ],
      "explanation": "while loop."
    },
    {
      "id": 8,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ (user < 0) { }",
      "answer": "while",
      "options": [
        "while",
        "until",
        "for",
        "loop"
      ],
      "explanation": "while loop."
    },
    {
      "id": 9,
      "type": "choice",
      "difficulty": "beginner",
      "code": "std::cout << result << std::_____;",
      "answer": "endl",
      "options": [
        "line",
        "break",
        "nl",
        "endl"
      ],
      "explanation": "endl flushes stream and adds newline."
    },
    {
      "id": 10,
      "type": "typing",
      "difficulty": "beginner",
      "code": "std::cout << item << std::_____;",
      "answer": "endl",
      "options": [
        "nl",
        "endl",
        "break",
        "line"
      ],
      "explanation": "endl flushes stream and adds newline."
    },
    {
      "id": 11,
      "type": "choice",
      "difficulty": "beginner",
      "code": "#include <_____>",
      "answer": "iostream",
      "options": [
        "string",
        "stdio.h",
        "vector",
        "iostream"
      ],
      "explanation": "iostream provides standard I/O."
    },
    {
      "id": 12,
      "type": "typing",
      "difficulty": "beginner",
      "code": "#include <_____>",
      "answer": "iostream",
      "options": [
        "vector",
        "string",
        "iostream",
        "stdio.h"
      ],
      "explanation": "iostream provides standard I/O."
    },
    {
      "id": 13,
      "type": "choice",
      "difficulty": "beginner",
      "code": "using namespace _____;",
      "answer": "std",
      "options": [
        "standard",
        "c++",
        "std",
        "core"
      ],
      "explanation": "The standard namespace."
    },
    {
      "id": 14,
      "type": "typing",
      "difficulty": "beginner",
      "code": "using namespace _____;",
      "answer": "std",
      "options": [
        "std",
        "c++",
        "standard",
        "core"
      ],
      "explanation": "The standard namespace."
    },
    {
      "id": 15,
      "type": "choice",
      "difficulty": "beginner",
      "code": "int main() { return _____; }",
      "answer": "0",
      "options": [
        "0",
        "1",
        "void",
        "null"
      ],
      "explanation": "main returns 0."
    },
    {
      "id": 16,
      "type": "typing",
      "difficulty": "beginner",
      "code": "int main() { return _____; }",
      "answer": "0",
      "options": [
        "0",
        "void",
        "null",
        "1"
      ],
      "explanation": "main returns 0."
    },
    {
      "id": 17,
      "type": "choice",
      "difficulty": "beginner",
      "code": "std::_____<int> value;",
      "answer": "vector",
      "options": [
        "set",
        "vector",
        "array",
        "list"
      ],
      "explanation": "vector is a dynamic array."
    },
    {
      "id": 18,
      "type": "typing",
      "difficulty": "beginner",
      "code": "std::_____<int> arr;",
      "answer": "vector",
      "options": [
        "vector",
        "array",
        "set",
        "list"
      ],
      "explanation": "vector is a dynamic array."
    },
    {
      "id": 19,
      "type": "choice",
      "difficulty": "beginner",
      "code": "node._____(3);",
      "answer": "push_back",
      "options": [
        "add",
        "append",
        "push",
        "push_back"
      ],
      "explanation": "push_back adds an element."
    },
    {
      "id": 20,
      "type": "typing",
      "difficulty": "beginner",
      "code": "map._____(42);",
      "answer": "push_back",
      "options": [
        "add",
        "push_back",
        "push",
        "append"
      ],
      "explanation": "push_back adds an element."
    },
    {
      "id": 21,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "class count { _____:",
      "answer": "public",
      "options": [
        "public",
        "visible",
        "export",
        "open"
      ],
      "explanation": "public access specifier."
    },
    {
      "id": 22,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "class sum { _____:",
      "answer": "public",
      "options": [
        "public",
        "export",
        "open",
        "visible"
      ],
      "explanation": "public access specifier."
    },
    {
      "id": 23,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "index() : val(10) _____}",
      "answer": "{",
      "options": [
        "begin",
        "{",
        ":",
        ";"
      ],
      "explanation": "Constructor body."
    },
    {
      "id": 24,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "result() : val(256) _____}",
      "answer": "{",
      "options": [
        ";",
        "{",
        ":",
        "begin"
      ],
      "explanation": "Constructor body."
    },
    {
      "id": 25,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "total* obj = _____ total();",
      "answer": "new",
      "options": [
        "create",
        "malloc",
        "alloc",
        "new"
      ],
      "explanation": "new allocates on heap."
    },
    {
      "id": 26,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "data* obj = _____ data();",
      "answer": "new",
      "options": [
        "new",
        "create",
        "alloc",
        "malloc"
      ],
      "explanation": "new allocates on heap."
    },
    {
      "id": 27,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "_____ obj;",
      "answer": "delete",
      "options": [
        "delete",
        "destroy",
        "free",
        "remove"
      ],
      "explanation": "delete frees heap memory."
    },
    {
      "id": 28,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "_____ obj;",
      "answer": "delete",
      "options": [
        "free",
        "destroy",
        "delete",
        "remove"
      ],
      "explanation": "delete frees heap memory."
    },
    {
      "id": 29,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "void func(int_____ val) { }",
      "answer": "&",
      "options": [
        "@",
        "#",
        "*",
        "&"
      ],
      "explanation": "Pass by reference."
    },
    {
      "id": 30,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "void func(int_____ val) { }",
      "answer": "&",
      "options": [
        "&",
        "#",
        "@",
        "*"
      ],
      "explanation": "Pass by reference."
    },
    {
      "id": 31,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "std::_____<std::string, int> data;",
      "answer": "map",
      "options": [
        "set",
        "hash",
        "dict",
        "map"
      ],
      "explanation": "std::map is a key-value container."
    },
    {
      "id": 32,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "std::_____<std::string, int> value;",
      "answer": "map",
      "options": [
        "set",
        "map",
        "dict",
        "hash"
      ],
      "explanation": "std::map is a key-value container."
    },
    {
      "id": 33,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "try { } _____ (const std::exception& e) { }",
      "answer": "catch",
      "options": [
        "except",
        "error",
        "throw",
        "catch"
      ],
      "explanation": "catch exceptions."
    },
    {
      "id": 34,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "try { } _____ (const std::exception& e) { }",
      "answer": "catch",
      "options": [
        "error",
        "throw",
        "catch",
        "except"
      ],
      "explanation": "catch exceptions."
    },
    {
      "id": 35,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "for (auto _____ x : item) { }",
      "answer": "&",
      "options": [
        "&",
        "of",
        "*",
        "in"
      ],
      "explanation": "Range-based for loop by reference."
    },
    {
      "id": 36,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "for (auto _____ x : num) { }",
      "answer": "&",
      "options": [
        "&",
        "of",
        "*",
        "in"
      ],
      "explanation": "Range-based for loop by reference."
    },
    {
      "id": 37,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "template <typename _____>",
      "answer": "T",
      "options": [
        "T",
        "Gen",
        "type",
        "class"
      ],
      "explanation": "Template parameter."
    },
    {
      "id": 38,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "template <typename _____>",
      "answer": "T",
      "options": [
        "type",
        "T",
        "class",
        "Gen"
      ],
      "explanation": "Template parameter."
    },
    {
      "id": 39,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "std::shared_ptr<node> p = std::_____(3);",
      "answer": "make_shared",
      "options": [
        "make_shared",
        "new",
        "shared",
        "alloc"
      ],
      "explanation": "Safely creates a shared pointer."
    },
    {
      "id": 40,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "std::shared_ptr<map> p = std::_____(42);",
      "answer": "make_shared",
      "options": [
        "alloc",
        "make_shared",
        "new",
        "shared"
      ],
      "explanation": "Safely creates a shared pointer."
    },
    {
      "id": 41,
      "type": "choice",
      "difficulty": "advanced",
      "code": "std::vector<int> count{5, 10};",
      "answer": "V1",
      "options": [
        "arr",
        "V1",
        "vec",
        "var"
      ],
      "explanation": "List initialization."
    },
    {
      "id": 42,
      "type": "typing",
      "difficulty": "advanced",
      "code": "std::vector<int> sum{100, 256};",
      "answer": "V1",
      "options": [
        "vec",
        "V1",
        "var",
        "arr"
      ],
      "explanation": "List initialization."
    },
    {
      "id": 43,
      "type": "choice",
      "difficulty": "advanced",
      "code": "auto it = std::find(index.begin(), index._____(), 10);",
      "answer": "end",
      "options": [
        "last",
        "finish",
        "end",
        "tail"
      ],
      "explanation": "end() points past the last element."
    },
    {
      "id": 44,
      "type": "typing",
      "difficulty": "advanced",
      "code": "auto it = std::find(result.begin(), result._____(), 256);",
      "answer": "end",
      "options": [
        "last",
        "finish",
        "end",
        "tail"
      ],
      "explanation": "end() points past the last element."
    },
    {
      "id": 45,
      "type": "choice",
      "difficulty": "advanced",
      "code": "std::sort(total.begin(), total.end(), [](int a, int b) { return a _____ b; });",
      "answer": "<",
      "options": [
        ">",
        "==",
        "<",
        "!="
      ],
      "explanation": "Sorting lambda."
    },
    {
      "id": 46,
      "type": "typing",
      "difficulty": "advanced",
      "code": "std::sort(data.begin(), data.end(), [](int a, int b) { return a _____ b; });",
      "answer": "<",
      "options": [
        "!=",
        "==",
        ">",
        "<"
      ],
      "explanation": "Sorting lambda."
    },
    {
      "id": 47,
      "type": "choice",
      "difficulty": "advanced",
      "code": "virtual void func() = _____;",
      "answer": "0",
      "options": [
        "void",
        "null",
        "pure",
        "0"
      ],
      "explanation": "Pure virtual function."
    },
    {
      "id": 48,
      "type": "typing",
      "difficulty": "advanced",
      "code": "virtual void func() = _____;",
      "answer": "0",
      "options": [
        "0",
        "null",
        "void",
        "pure"
      ],
      "explanation": "Pure virtual function."
    },
    {
      "id": 49,
      "type": "choice",
      "difficulty": "advanced",
      "code": "constexpr int result = _____;",
      "answer": "N1",
      "options": [
        "const",
        "N1",
        "0",
        "val"
      ],
      "explanation": "Compile-time constant."
    },
    {
      "id": 50,
      "type": "typing",
      "difficulty": "advanced",
      "code": "constexpr int item = _____;",
      "answer": "N1",
      "options": [
        "N1",
        "const",
        "val",
        "0"
      ],
      "explanation": "Compile-time constant."
    },
    {
      "id": 51,
      "type": "choice",
      "difficulty": "advanced",
      "code": "std::move(_____)",
      "answer": "V1",
      "options": [
        "ptr",
        "V1",
        "obj",
        "ref"
      ],
      "explanation": "Casts an lvalue to an rvalue."
    },
    {
      "id": 52,
      "type": "typing",
      "difficulty": "advanced",
      "code": "std::move(_____)",
      "answer": "V1",
      "options": [
        "obj",
        "V1",
        "ptr",
        "ref"
      ],
      "explanation": "Casts an lvalue to an rvalue."
    },
    {
      "id": 53,
      "type": "choice",
      "difficulty": "advanced",
      "code": "std::unique_ptr<user> p = std::_____(0);",
      "answer": "make_unique",
      "options": [
        "new",
        "make_unique",
        "alloc",
        "unique"
      ],
      "explanation": "Creates a unique pointer safely."
    },
    {
      "id": 54,
      "type": "typing",
      "difficulty": "advanced",
      "code": "std::unique_ptr<node> p = std::_____(3);",
      "answer": "make_unique",
      "options": [
        "make_unique",
        "unique",
        "new",
        "alloc"
      ],
      "explanation": "Creates a unique pointer safely."
    },
    {
      "id": 55,
      "type": "choice",
      "difficulty": "advanced",
      "code": "std::lock_guard<std::mutex> lock(_____);",
      "answer": "V1",
      "options": [
        "V1",
        "mutex",
        "lock",
        "m"
      ],
      "explanation": "RAII lock guard."
    },
    {
      "id": 56,
      "type": "typing",
      "difficulty": "advanced",
      "code": "std::lock_guard<std::mutex> lock(_____);",
      "answer": "V1",
      "options": [
        "lock",
        "mutex",
        "m",
        "V1"
      ],
      "explanation": "RAII lock guard."
    },
    {
      "id": 57,
      "type": "choice",
      "difficulty": "advanced",
      "code": "decltype(_____) x = y;",
      "answer": "V1",
      "options": [
        "auto",
        "type",
        "V1",
        "var"
      ],
      "explanation": "decltype inspects declared type."
    },
    {
      "id": 58,
      "type": "typing",
      "difficulty": "advanced",
      "code": "decltype(_____) x = y;",
      "answer": "V1",
      "options": [
        "V1",
        "type",
        "auto",
        "var"
      ],
      "explanation": "decltype inspects declared type."
    },
    {
      "id": 59,
      "type": "choice",
      "difficulty": "advanced",
      "code": "[[_____]] void unused_func() {}",
      "answer": "maybe_unused",
      "options": [
        "maybe_unused",
        "skip",
        "unused",
        "ignore"
      ],
      "explanation": "Attribute to suppress warnings."
    },
    {
      "id": 60,
      "type": "typing",
      "difficulty": "advanced",
      "code": "[[_____]] void unused_func() {}",
      "answer": "maybe_unused",
      "options": [
        "skip",
        "ignore",
        "unused",
        "maybe_unused"
      ],
      "explanation": "Attribute to suppress warnings."
    }
  ],
  "ruby": [
    {
      "id": 1,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ = 5",
      "answer": "V1",
      "options": [
        "var",
        "V1",
        "let",
        "def"
      ],
      "explanation": "Local variables are just words."
    },
    {
      "id": 2,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ = 100",
      "answer": "V1",
      "options": [
        "def",
        "let",
        "var",
        "V1"
      ],
      "explanation": "Local variables are just words."
    },
    {
      "id": 3,
      "type": "choice",
      "difficulty": "beginner",
      "code": "if index _____ 10",
      "answer": "==",
      "options": [
        "==",
        "eq",
        "===",
        "="
      ],
      "explanation": "Equality operator."
    },
    {
      "id": 4,
      "type": "typing",
      "difficulty": "beginner",
      "code": "if result _____ 256",
      "answer": "==",
      "options": [
        "==",
        "=",
        "===",
        "eq"
      ],
      "explanation": "Equality operator."
    },
    {
      "id": 5,
      "type": "choice",
      "difficulty": "beginner",
      "code": "elsif total < 42_____",
      "answer": " ",
      "options": [
        ":",
        " ",
        ";",
        "{"
      ],
      "explanation": "No syntax needed after an elsif."
    },
    {
      "id": 6,
      "type": "typing",
      "difficulty": "beginner",
      "code": "elsif data < 1_____",
      "answer": " ",
      "options": [
        "{",
        " ",
        ":",
        ";"
      ],
      "explanation": "No syntax needed after an elsif."
    },
    {
      "id": 7,
      "type": "choice",
      "difficulty": "beginner",
      "code": "sum._____ do |i|",
      "answer": "each",
      "options": [
        "map",
        "for",
        "loop",
        "each"
      ],
      "explanation": "each iterates a collection."
    },
    {
      "id": 8,
      "type": "typing",
      "difficulty": "beginner",
      "code": "user._____ do |i|",
      "answer": "each",
      "options": [
        "loop",
        "map",
        "for",
        "each"
      ],
      "explanation": "each iterates a collection."
    },
    {
      "id": 9,
      "type": "choice",
      "difficulty": "beginner",
      "code": "def _____(val)",
      "answer": "V1",
      "options": [
        "proc",
        "V1",
        "method",
        "func"
      ],
      "explanation": "def starts a method."
    },
    {
      "id": 10,
      "type": "typing",
      "difficulty": "beginner",
      "code": "def _____(val)",
      "answer": "V1",
      "options": [
        "proc",
        "method",
        "func",
        "V1"
      ],
      "explanation": "def starts a method."
    },
    {
      "id": 11,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ data",
      "answer": "end",
      "options": [
        "stop",
        "done",
        "}",
        "end"
      ],
      "explanation": "end closes a block or method."
    },
    {
      "id": 12,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ value",
      "answer": "end",
      "options": [
        "done",
        "stop",
        "}",
        "end"
      ],
      "explanation": "end closes a block or method."
    },
    {
      "id": 13,
      "type": "choice",
      "difficulty": "beginner",
      "code": "puts _____",
      "answer": "V1",
      "options": [
        "out",
        "print",
        "V1",
        "()"
      ],
      "explanation": "puts prints with a newline."
    },
    {
      "id": 14,
      "type": "typing",
      "difficulty": "beginner",
      "code": "puts _____",
      "answer": "V1",
      "options": [
        "V1",
        "()",
        "out",
        "print"
      ],
      "explanation": "puts prints with a newline."
    },
    {
      "id": 15,
      "type": "choice",
      "difficulty": "beginner",
      "code": "item = [99, 1024, _____]",
      "answer": "N1",
      "options": [
        "val",
        "end",
        "arr",
        "N1"
      ],
      "explanation": "Array declaration."
    },
    {
      "id": 16,
      "type": "typing",
      "difficulty": "beginner",
      "code": "num = [5, 10, _____]",
      "answer": "N1",
      "options": [
        "N1",
        "arr",
        "end",
        "val"
      ],
      "explanation": "Array declaration."
    },
    {
      "id": 17,
      "type": "choice",
      "difficulty": "beginner",
      "code": "value = { a: 1024, b: _____ }",
      "answer": "N2",
      "options": [
        "key",
        "N2",
        "c",
        "val"
      ],
      "explanation": "Hash symbol keys."
    },
    {
      "id": 18,
      "type": "typing",
      "difficulty": "beginner",
      "code": "arr = { a: 10, b: _____ }",
      "answer": "N2",
      "options": [
        "val",
        "N2",
        "c",
        "key"
      ],
      "explanation": "Hash symbol keys."
    },
    {
      "id": 19,
      "type": "choice",
      "difficulty": "beginner",
      "code": "node = \"value is #{_____}\"",
      "answer": "N1",
      "options": [
        "V1",
        "val",
        "var",
        "N1"
      ],
      "explanation": "String interpolation uses #{}."
    },
    {
      "id": 20,
      "type": "typing",
      "difficulty": "beginner",
      "code": "map = \"value is #{_____}\"",
      "answer": "N1",
      "options": [
        "V1",
        "val",
        "var",
        "N1"
      ],
      "explanation": "String interpolation uses #{}."
    },
    {
      "id": 21,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "class _____",
      "answer": "V1",
      "options": [
        "V1",
        "Def",
        "Class",
        "Type"
      ],
      "explanation": "class keyword."
    },
    {
      "id": 22,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "class _____",
      "answer": "V1",
      "options": [
        "Def",
        "Type",
        "Class",
        "V1"
      ],
      "explanation": "class keyword."
    },
    {
      "id": 23,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "def _____()",
      "answer": "initialize",
      "options": [
        "init",
        "new",
        "initialize",
        "constructor"
      ],
      "explanation": "initialize is the Ruby constructor."
    },
    {
      "id": 24,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "def _____()",
      "answer": "initialize",
      "options": [
        "init",
        "new",
        "constructor",
        "initialize"
      ],
      "explanation": "initialize is the Ruby constructor."
    },
    {
      "id": 25,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "@_____ = val",
      "answer": "V1",
      "options": [
        "attr",
        "var",
        "V1",
        "prop"
      ],
      "explanation": "@ denotes an instance variable."
    },
    {
      "id": 26,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "@_____ = val",
      "answer": "V1",
      "options": [
        "V1",
        "var",
        "attr",
        "prop"
      ],
      "explanation": "@ denotes an instance variable."
    },
    {
      "id": 27,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "attr_accessor :_____",
      "answer": "V1",
      "options": [
        "getter",
        "prop",
        "var",
        "V1"
      ],
      "explanation": "attr_accessor defines get/set methods."
    },
    {
      "id": 28,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "attr_accessor :_____",
      "answer": "V1",
      "options": [
        "V1",
        "var",
        "prop",
        "getter"
      ],
      "explanation": "attr_accessor defines get/set methods."
    },
    {
      "id": 29,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "result.map { |x| x * _____ }",
      "answer": "N1",
      "options": [
        "0",
        "10",
        "val",
        "N1"
      ],
      "explanation": "map transforms a collection."
    },
    {
      "id": 30,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "item.map { |x| x * _____ }",
      "answer": "N1",
      "options": [
        "10",
        "0",
        "val",
        "N1"
      ],
      "explanation": "map transforms a collection."
    },
    {
      "id": 31,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "module _____",
      "answer": "V1",
      "options": [
        "Base",
        "Include",
        "Mod",
        "V1"
      ],
      "explanation": "module encapsulates behavior."
    },
    {
      "id": 32,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "module _____",
      "answer": "V1",
      "options": [
        "Base",
        "Include",
        "Mod",
        "V1"
      ],
      "explanation": "module encapsulates behavior."
    },
    {
      "id": 33,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "include _____",
      "answer": "V1",
      "options": [
        "Mix",
        "Mod",
        "V1",
        "Base"
      ],
      "explanation": "include mixes a module into a class."
    },
    {
      "id": 34,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "include _____",
      "answer": "V1",
      "options": [
        "Base",
        "Mix",
        "Mod",
        "V1"
      ],
      "explanation": "include mixes a module into a class."
    },
    {
      "id": 35,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "item.select { |x| x._____? }",
      "answer": "even",
      "options": [
        "is_even",
        "even",
        "even()",
        "Even"
      ],
      "explanation": "Predicate methods end with ?."
    },
    {
      "id": 36,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "num.select { |x| x._____? }",
      "answer": "even",
      "options": [
        "even",
        "is_even",
        "Even",
        "even()"
      ],
      "explanation": "Predicate methods end with ?."
    },
    {
      "id": 37,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "raise _____.new(\"name\")",
      "answer": "StandardError",
      "options": [
        "StandardError",
        "Exception",
        "Fail",
        "Error"
      ],
      "explanation": "raise throws an Exception."
    },
    {
      "id": 38,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "raise _____.new(\"world\")",
      "answer": "StandardError",
      "options": [
        "StandardError",
        "Error",
        "Exception",
        "Fail"
      ],
      "explanation": "raise throws an Exception."
    },
    {
      "id": 39,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "begin ... _____ e ... end",
      "answer": "rescue",
      "options": [
        "except",
        "catch",
        "error",
        "rescue"
      ],
      "explanation": "rescue handles errors in a begin block."
    },
    {
      "id": 40,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "begin ... _____ e ... end",
      "answer": "rescue",
      "options": [
        "rescue",
        "catch",
        "except",
        "error"
      ],
      "explanation": "rescue handles errors in a begin block."
    },
    {
      "id": 41,
      "type": "choice",
      "difficulty": "advanced",
      "code": "count ||= _____",
      "answer": "N1",
      "options": [
        "N1",
        "val",
        "null",
        "0"
      ],
      "explanation": "||= assigns only if V1 is nil/false."
    },
    {
      "id": 42,
      "type": "typing",
      "difficulty": "advanced",
      "code": "sum ||= _____",
      "answer": "N1",
      "options": [
        "val",
        "0",
        "N1",
        "null"
      ],
      "explanation": "||= assigns only if V1 is nil/false."
    },
    {
      "id": 43,
      "type": "choice",
      "difficulty": "advanced",
      "code": "yield _____ if block_given?",
      "answer": "V1",
      "options": [
        "args",
        "val",
        "V1",
        "block"
      ],
      "explanation": "yield calls the attached block."
    },
    {
      "id": 44,
      "type": "typing",
      "difficulty": "advanced",
      "code": "yield _____ if block_given?",
      "answer": "V1",
      "options": [
        "V1",
        "block",
        "val",
        "args"
      ],
      "explanation": "yield calls the attached block."
    },
    {
      "id": 45,
      "type": "choice",
      "difficulty": "advanced",
      "code": "total.class_eval do _____ end",
      "answer": "def",
      "options": [
        "def",
        "eval",
        "method",
        "class"
      ],
      "explanation": "class_eval evaluates code in class context."
    },
    {
      "id": 46,
      "type": "typing",
      "difficulty": "advanced",
      "code": "data.class_eval do _____ end",
      "answer": "def",
      "options": [
        "eval",
        "def",
        "class",
        "method"
      ],
      "explanation": "class_eval evaluates code in class context."
    },
    {
      "id": 47,
      "type": "choice",
      "difficulty": "advanced",
      "code": "def self._____",
      "answer": "V1",
      "options": [
        "V1",
        "method",
        "class",
        "new"
      ],
      "explanation": "def self.method defines a class method."
    },
    {
      "id": 48,
      "type": "typing",
      "difficulty": "advanced",
      "code": "def self._____",
      "answer": "V1",
      "options": [
        "new",
        "class",
        "method",
        "V1"
      ],
      "explanation": "def self.method defines a class method."
    },
    {
      "id": 49,
      "type": "choice",
      "difficulty": "advanced",
      "code": "alias_method :new_result, :_____",
      "answer": "V1",
      "options": [
        "old",
        "func",
        "V1",
        "method"
      ],
      "explanation": "alias_method renames a method."
    },
    {
      "id": 50,
      "type": "typing",
      "difficulty": "advanced",
      "code": "alias_method :new_item, :_____",
      "answer": "V1",
      "options": [
        "V1",
        "old",
        "method",
        "func"
      ],
      "explanation": "alias_method renames a method."
    },
    {
      "id": 51,
      "type": "choice",
      "difficulty": "advanced",
      "code": "lambda { |x| x + _____ }",
      "answer": "N1",
      "options": [
        "1",
        "v",
        "val",
        "N1"
      ],
      "explanation": "lambda creates a closure."
    },
    {
      "id": 52,
      "type": "typing",
      "difficulty": "advanced",
      "code": "lambda { |x| x + _____ }",
      "answer": "N1",
      "options": [
        "N1",
        "val",
        "1",
        "v"
      ],
      "explanation": "lambda creates a closure."
    },
    {
      "id": 53,
      "type": "choice",
      "difficulty": "advanced",
      "code": "Proc._____{ |x| x }",
      "answer": "new",
      "options": [
        "do",
        "new",
        "create",
        "call"
      ],
      "explanation": "Proc.new creates a Proc object."
    },
    {
      "id": 54,
      "type": "typing",
      "difficulty": "advanced",
      "code": "Proc._____{ |x| x }",
      "answer": "new",
      "options": [
        "new",
        "create",
        "call",
        "do"
      ],
      "explanation": "Proc.new creates a Proc object."
    },
    {
      "id": 55,
      "type": "choice",
      "difficulty": "advanced",
      "code": "item = %w[_____, value]",
      "answer": "V1",
      "options": [
        "V1",
        "str",
        "a",
        "\"a\""
      ],
      "explanation": "%w creates an array of strings."
    },
    {
      "id": 56,
      "type": "typing",
      "difficulty": "advanced",
      "code": "num = %w[_____, arr]",
      "answer": "V1",
      "options": [
        "\"a\"",
        "a",
        "str",
        "V1"
      ],
      "explanation": "%w creates an array of strings."
    },
    {
      "id": 57,
      "type": "choice",
      "difficulty": "advanced",
      "code": "value.inject(0) { |sum, x| sum _____ x }",
      "answer": "+",
      "options": [
        "+",
        "+=",
        "p",
        "add"
      ],
      "explanation": "inject acts like reduce."
    },
    {
      "id": 58,
      "type": "typing",
      "difficulty": "advanced",
      "code": "arr.inject(0) { |sum, x| sum _____ x }",
      "answer": "+",
      "options": [
        "add",
        "+",
        "+=",
        "p"
      ],
      "explanation": "inject acts like reduce."
    },
    {
      "id": 59,
      "type": "choice",
      "difficulty": "advanced",
      "code": "private :_____",
      "answer": "V1",
      "options": [
        "V1",
        "method",
        "all",
        "func"
      ],
      "explanation": "private makes methods private."
    },
    {
      "id": 60,
      "type": "typing",
      "difficulty": "advanced",
      "code": "private :_____",
      "answer": "V1",
      "options": [
        "all",
        "V1",
        "method",
        "func"
      ],
      "explanation": "private makes methods private."
    }
  ],
  "go": [
    {
      "id": 1,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ := 5",
      "answer": "V1",
      "options": [
        "V1",
        "let",
        "var",
        "def"
      ],
      "explanation": ":= is the short variable declaration."
    },
    {
      "id": 2,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ := 100",
      "answer": "V1",
      "options": [
        "def",
        "let",
        "var",
        "V1"
      ],
      "explanation": ":= is the short variable declaration."
    },
    {
      "id": 3,
      "type": "choice",
      "difficulty": "beginner",
      "code": "if index _____ 10 { }",
      "answer": "==",
      "options": [
        ":=",
        "eq",
        "=",
        "=="
      ],
      "explanation": "== matches value."
    },
    {
      "id": 4,
      "type": "typing",
      "difficulty": "beginner",
      "code": "if result _____ 256 { }",
      "answer": "==",
      "options": [
        "==",
        "eq",
        "=",
        ":="
      ],
      "explanation": "== matches value."
    },
    {
      "id": 5,
      "type": "choice",
      "difficulty": "beginner",
      "code": "for i := 0; i < 42; i_____ { }",
      "answer": "++",
      "options": [
        "+1",
        "++",
        "p",
        "+=1"
      ],
      "explanation": "++ increments."
    },
    {
      "id": 6,
      "type": "typing",
      "difficulty": "beginner",
      "code": "for i := 0; i < 1; i_____ { }",
      "answer": "++",
      "options": [
        "+1",
        "+=1",
        "p",
        "++"
      ],
      "explanation": "++ increments."
    },
    {
      "id": 7,
      "type": "choice",
      "difficulty": "beginner",
      "code": "func _____() { }",
      "answer": "V1",
      "options": [
        "do",
        "V1",
        "fn",
        "main"
      ],
      "explanation": "func declares a function."
    },
    {
      "id": 8,
      "type": "typing",
      "difficulty": "beginner",
      "code": "func _____() { }",
      "answer": "V1",
      "options": [
        "fn",
        "do",
        "main",
        "V1"
      ],
      "explanation": "func declares a function."
    },
    {
      "id": 9,
      "type": "choice",
      "difficulty": "beginner",
      "code": "fmt._____(result)",
      "answer": "Println",
      "options": [
        "Println",
        "echo",
        "Log",
        "print"
      ],
      "explanation": "fmt.Println outputs text."
    },
    {
      "id": 10,
      "type": "typing",
      "difficulty": "beginner",
      "code": "fmt._____(item)",
      "answer": "Println",
      "options": [
        "echo",
        "Log",
        "print",
        "Println"
      ],
      "explanation": "fmt.Println outputs text."
    },
    {
      "id": 11,
      "type": "choice",
      "difficulty": "beginner",
      "code": "import \"_____\"   ",
      "answer": "fmt",
      "options": [
        "std",
        "fmt",
        "log",
        "io"
      ],
      "explanation": "fmt is the formatting package."
    },
    {
      "id": 12,
      "type": "typing",
      "difficulty": "beginner",
      "code": "import \"_____\"   ",
      "answer": "fmt",
      "options": [
        "std",
        "io",
        "log",
        "fmt"
      ],
      "explanation": "fmt is the formatting package."
    },
    {
      "id": 13,
      "type": "choice",
      "difficulty": "beginner",
      "code": "package _____",
      "answer": "main",
      "options": [
        "exe",
        "bin",
        "root",
        "main"
      ],
      "explanation": "Executable programs are in package main."
    },
    {
      "id": 14,
      "type": "typing",
      "difficulty": "beginner",
      "code": "package _____",
      "answer": "main",
      "options": [
        "bin",
        "exe",
        "main",
        "root"
      ],
      "explanation": "Executable programs are in package main."
    },
    {
      "id": 15,
      "type": "choice",
      "difficulty": "beginner",
      "code": "_____ item int",
      "answer": "var",
      "options": [
        "def",
        "let",
        "int",
        "var"
      ],
      "explanation": "var declares a variable."
    },
    {
      "id": 16,
      "type": "typing",
      "difficulty": "beginner",
      "code": "_____ num int",
      "answer": "var",
      "options": [
        "def",
        "int",
        "let",
        "var"
      ],
      "explanation": "var declares a variable."
    },
    {
      "id": 17,
      "type": "choice",
      "difficulty": "beginner",
      "code": "value = append(value, _____)",
      "answer": "N1",
      "options": [
        "arr",
        "N1",
        "v",
        "val"
      ],
      "explanation": "append adds to a slice."
    },
    {
      "id": 18,
      "type": "typing",
      "difficulty": "beginner",
      "code": "arr = append(arr, _____)",
      "answer": "N1",
      "options": [
        "N1",
        "val",
        "arr",
        "v"
      ],
      "explanation": "append adds to a slice."
    },
    {
      "id": 19,
      "type": "choice",
      "difficulty": "beginner",
      "code": "return _____, err",
      "answer": "V1",
      "options": [
        "0",
        "nil",
        "null",
        "V1"
      ],
      "explanation": "Go often returns (value, error)."
    },
    {
      "id": 20,
      "type": "typing",
      "difficulty": "beginner",
      "code": "return _____, err",
      "answer": "V1",
      "options": [
        "null",
        "0",
        "nil",
        "V1"
      ],
      "explanation": "Go often returns (value, error)."
    },
    {
      "id": 21,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "_____ count struct { }",
      "answer": "type",
      "options": [
        "struct",
        "type",
        "var",
        "class"
      ],
      "explanation": "type declares a new custom type."
    },
    {
      "id": 22,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "_____ sum struct { }",
      "answer": "type",
      "options": [
        "type",
        "struct",
        "class",
        "var"
      ],
      "explanation": "type declares a new custom type."
    },
    {
      "id": 23,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "index := make([]int, _____)",
      "answer": "N1",
      "options": [
        "N1",
        "len",
        "0",
        "size"
      ],
      "explanation": "make initializes slices/maps/channels."
    },
    {
      "id": 24,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "result := make([]int, _____)",
      "answer": "N1",
      "options": [
        "N1",
        "size",
        "len",
        "0"
      ],
      "explanation": "make initializes slices/maps/channels."
    },
    {
      "id": 25,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "for i, v := _____ total { }",
      "answer": "range",
      "options": [
        "range",
        "in",
        "over",
        "of"
      ],
      "explanation": "range iterates slices and maps."
    },
    {
      "id": 26,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "for i, v := _____ data { }",
      "answer": "range",
      "options": [
        "over",
        "of",
        "in",
        "range"
      ],
      "explanation": "range iterates slices and maps."
    },
    {
      "id": 27,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "m := make(map[string]_____)",
      "answer": "int",
      "options": [
        "type",
        "string",
        "val",
        "int"
      ],
      "explanation": "map values must have a defined type."
    },
    {
      "id": 28,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "m := make(map[string]_____)",
      "answer": "int",
      "options": [
        "string",
        "int",
        "val",
        "type"
      ],
      "explanation": "map values must have a defined type."
    },
    {
      "id": 29,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "func (v *result) ____() { }",
      "answer": "V2",
      "options": [
        "fn",
        "method",
        "V2",
        "action"
      ],
      "explanation": "Method defined on a pointer receiver."
    },
    {
      "id": 30,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "func (v *item) ____() { }",
      "answer": "V2",
      "options": [
        "action",
        "method",
        "fn",
        "V2"
      ],
      "explanation": "Method defined on a pointer receiver."
    },
    {
      "id": 31,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "_____, ok := m[\"data\"]",
      "answer": "V1",
      "options": [
        "V1",
        "res",
        "val",
        "v"
      ],
      "explanation": "Map lookup returns value and bool."
    },
    {
      "id": 32,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "_____, ok := m[\"name\"]",
      "answer": "V1",
      "options": [
        "v",
        "val",
        "V1",
        "res"
      ],
      "explanation": "Map lookup returns value and bool."
    },
    {
      "id": 33,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "if err != _____ { }",
      "answer": "nil",
      "options": [
        "false",
        "0",
        "null",
        "nil"
      ],
      "explanation": "nil is the zero value for errors."
    },
    {
      "id": 34,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "if err != _____ { }",
      "answer": "nil",
      "options": [
        "nil",
        "null",
        "0",
        "false"
      ],
      "explanation": "nil is the zero value for errors."
    },
    {
      "id": 35,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "go _____()",
      "answer": "V1",
      "options": [
        "run",
        "V1",
        "async",
        "thread"
      ],
      "explanation": "go starts a new goroutine."
    },
    {
      "id": 36,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "go _____()",
      "answer": "V1",
      "options": [
        "async",
        "thread",
        "run",
        "V1"
      ],
      "explanation": "go starts a new goroutine."
    },
    {
      "id": 37,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "ch <- _____",
      "answer": "V1",
      "options": [
        "msg",
        "send",
        "nil",
        "V1"
      ],
      "explanation": "<- sends a value to a channel."
    },
    {
      "id": 38,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "ch <- _____",
      "answer": "V1",
      "options": [
        "send",
        "V1",
        "msg",
        "nil"
      ],
      "explanation": "<- sends a value to a channel."
    },
    {
      "id": 39,
      "type": "choice",
      "difficulty": "intermediate",
      "code": "node := <-_____",
      "answer": "ch",
      "options": [
        "ch",
        "chan",
        "msg",
        "recv"
      ],
      "explanation": "<- receives a value from a channel."
    },
    {
      "id": 40,
      "type": "typing",
      "difficulty": "intermediate",
      "code": "map := <-_____",
      "answer": "ch",
      "options": [
        "recv",
        "chan",
        "msg",
        "ch"
      ],
      "explanation": "<- receives a value from a channel."
    },
    {
      "id": 41,
      "type": "choice",
      "difficulty": "advanced",
      "code": "type count _____ { method() }",
      "answer": "interface",
      "options": [
        "class",
        "interface",
        "struct",
        "trait"
      ],
      "explanation": "interface defines method signatures."
    },
    {
      "id": 42,
      "type": "typing",
      "difficulty": "advanced",
      "code": "type sum _____ { method() }",
      "answer": "interface",
      "options": [
        "interface",
        "struct",
        "class",
        "trait"
      ],
      "explanation": "interface defines method signatures."
    },
    {
      "id": 43,
      "type": "choice",
      "difficulty": "advanced",
      "code": "select { _____ msg := <-ch: }",
      "answer": "case",
      "options": [
        "case",
        "if",
        "default",
        "when"
      ],
      "explanation": "select uses case blocks for channels."
    },
    {
      "id": 44,
      "type": "typing",
      "difficulty": "advanced",
      "code": "select { _____ msg := <-ch: }",
      "answer": "case",
      "options": [
        "default",
        "case",
        "if",
        "when"
      ],
      "explanation": "select uses case blocks for channels."
    },
    {
      "id": 45,
      "type": "choice",
      "difficulty": "advanced",
      "code": "defer _____.Close()",
      "answer": "V1",
      "options": [
        "file",
        "V1",
        "db",
        "fn"
      ],
      "explanation": "defer defers execution until return."
    },
    {
      "id": 46,
      "type": "typing",
      "difficulty": "advanced",
      "code": "defer _____.Close()",
      "answer": "V1",
      "options": [
        "db",
        "file",
        "fn",
        "V1"
      ],
      "explanation": "defer defers execution until return."
    },
    {
      "id": 47,
      "type": "choice",
      "difficulty": "advanced",
      "code": "ctx, cancel := context._____(ctx, time.Second)",
      "answer": "WithTimeout",
      "options": [
        "Timeout",
        "WithTimeout",
        "Timer",
        "Wait"
      ],
      "explanation": "context.WithTimeout creates a timed context."
    },
    {
      "id": 48,
      "type": "typing",
      "difficulty": "advanced",
      "code": "ctx, cancel := context._____(ctx, time.Second)",
      "answer": "WithTimeout",
      "options": [
        "WithTimeout",
        "Wait",
        "Timer",
        "Timeout"
      ],
      "explanation": "context.WithTimeout creates a timed context."
    },
    {
      "id": 49,
      "type": "choice",
      "difficulty": "advanced",
      "code": "err := json._____(data, &result)",
      "answer": "Unmarshal",
      "options": [
        "Unmarshal",
        "Decode",
        "Parse",
        "Read"
      ],
      "explanation": "Unmarshal parses JSON into a struct."
    },
    {
      "id": 50,
      "type": "typing",
      "difficulty": "advanced",
      "code": "err := json._____(data, &item)",
      "answer": "Unmarshal",
      "options": [
        "Unmarshal",
        "Parse",
        "Decode",
        "Read"
      ],
      "explanation": "Unmarshal parses JSON into a struct."
    },
    {
      "id": 51,
      "type": "choice",
      "difficulty": "advanced",
      "code": "sync._____",
      "answer": "Mutex",
      "options": [
        "Wait",
        "Mutex",
        "Lock",
        "Group"
      ],
      "explanation": "sync.Mutex provides mutual exclusion."
    },
    {
      "id": 52,
      "type": "typing",
      "difficulty": "advanced",
      "code": "sync._____",
      "answer": "Mutex",
      "options": [
        "Wait",
        "Group",
        "Lock",
        "Mutex"
      ],
      "explanation": "sync.Mutex provides mutual exclusion."
    },
    {
      "id": 53,
      "type": "choice",
      "difficulty": "advanced",
      "code": "_____.Lock()",
      "answer": "V1",
      "options": [
        "V1",
        "sync",
        "m",
        "mutex"
      ],
      "explanation": "Locking a Mutex."
    },
    {
      "id": 54,
      "type": "typing",
      "difficulty": "advanced",
      "code": "_____.Lock()",
      "answer": "V1",
      "options": [
        "V1",
        "m",
        "mutex",
        "sync"
      ],
      "explanation": "Locking a Mutex."
    },
    {
      "id": 55,
      "type": "choice",
      "difficulty": "advanced",
      "code": "n := item.(_____) // Type assertion",
      "answer": "int",
      "options": [
        "int32",
        "N1",
        "type",
        "int"
      ],
      "explanation": "Type assertions extract concrete values."
    },
    {
      "id": 56,
      "type": "typing",
      "difficulty": "advanced",
      "code": "n := num.(_____) // Type assertion",
      "answer": "int",
      "options": [
        "int32",
        "int",
        "type",
        "N1"
      ],
      "explanation": "Type assertions extract concrete values."
    },
    {
      "id": 57,
      "type": "choice",
      "difficulty": "advanced",
      "code": "_____ func() { }()",
      "answer": "go",
      "options": [
        "run",
        "defer",
        "async",
        "go"
      ],
      "explanation": "Anonymous goroutines run immediately."
    },
    {
      "id": 58,
      "type": "typing",
      "difficulty": "advanced",
      "code": "_____ func() { }()",
      "answer": "go",
      "options": [
        "defer",
        "async",
        "run",
        "go"
      ],
      "explanation": "Anonymous goroutines run immediately."
    },
    {
      "id": 59,
      "type": "choice",
      "difficulty": "advanced",
      "code": "_____{}",
      "answer": "interface",
      "options": [
        "interface",
        "empty",
        "struct",
        "any"
      ],
      "explanation": "interface{} is the empty interface."
    },
    {
      "id": 60,
      "type": "typing",
      "difficulty": "advanced",
      "code": "_____{}",
      "answer": "interface",
      "options": [
        "interface",
        "struct",
        "any",
        "empty"
      ],
      "explanation": "interface{} is the empty interface."
    }
  ]
};
