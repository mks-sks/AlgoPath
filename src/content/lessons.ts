import { pathLessons } from './path-content';
import { advancedLessons } from './advanced';
import type { Lesson } from '@/lib/types';

export const lessons: Lesson[] = [
  {
    id: 'hello-programming',
    topicId: 'programming-basics',
    title: 'Your first line of code',
    subtitle: 'Turn a simple instruction into something a computer can do.',
    minutes: 6,
    objective: 'Explain what a program is and predict the order in which simple instructions run.',
    explanation: [
      'A program is a list of instructions written in a language a computer can execute. Programming means choosing those instructions and putting them in an order that solves a problem.',
      'A computer follows exactly the instructions it receives. It does not know what you intended. For now, imagine reading a recipe from top to bottom: each line happens before the next.',
      'The print command in Python, or console.log in JavaScript, displays a value. Put the value inside parentheses. Text goes inside quotation marks so the language knows it is a message, not the name of something to look up. JavaScript examples end statements with a semicolon; Python normally uses the end of the line.',
    ],
    analogy:
      'A recipe says “put bread in the toaster” before “switch it on.” A program also needs clear instructions in a useful order.',
    example: {
      python: 'print("Hello, learner!")\nprint("One small step at a time.")',
      javascript: 'console.log("Hello, learner!");\nconsole.log("One small step at a time.");',
      cpp:
        '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, learner!" << endl;\n    cout << "One small step at a time." << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'The first instruction displays Hello, learner!',
      'The second instruction displays One small step at a time. on a new line.',
      'The quotation marks describe the text; they are not printed.',
    ],
    question: {
      prompt: 'If the two instructions swap places, what happens?',
      options: [
        'The program stops working.',
        'The messages appear in the opposite order.',
        'The computer chooses an order.',
      ],
      answer: 1,
      explanation:
        'These instructions run from top to bottom. Swapping them changes the order of the messages.',
    },
    challenge:
      'Change the first message to introduce yourself. Predict both output lines before running your code.',
    summary: [
      'A program is a sequence of precise instructions.',
      'Simple statements execute in order.',
      'Quotation marks distinguish text from code.',
    ],
    glossary: ['program', 'statement', 'string'],
    problemId: 'greeting',
  },
  {
    id: 'variables',
    topicId: 'programming-basics',
    title: 'Give a value a name',
    subtitle: 'Keep useful information in variables.',
    minutes: 8,
    objective: 'Create a variable, read its value, and explain what reassignment changes.',
    explanation: [
      'A variable gives a value a name. Instead of repeating 12 everywhere, you can call that value score. A useful name explains what the information means.',
      'Assignment stores the value on the right under the name on the left. In score = score + 3, the program first reads the old score, adds 3, and then stores the result.',
      'Reassigning one variable does not rewind earlier calculations. If bonus was calculated from score before score changed, bonus keeps its calculated value.',
      'In JavaScript, let introduces a name you may reassign; const introduces a name you will not reassign. Python does not need either keyword. For these number examples, the calculation works the same way in both languages.',
    ],
    analogy:
      'Think of a labeled jar. The label stays “score,” while the number written on the slip inside can change.',
    example: {
      python: 'score = 12\nbonus = score + 3\nscore = 20\nprint(bonus)\nprint(score)',
      javascript:
        'let score = 12;\nconst bonus = score + 3;\nscore = 20;\nconsole.log(bonus);\nconsole.log(score);',
      cpp:
        '#include <iostream>\nusing namespace std;\n\nint main() {\n    int score = 12;\n    const int bonus = score + 3;\n    score = 20;\n    cout << bonus << "\\n" << score << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'score starts at 12.',
      'bonus becomes 15 by adding 3 to the current score.',
      'score is reassigned to 20. bonus is still 15.',
      'The program displays 15 and then 20.',
    ],
    question: {
      prompt: 'After coins = 4 and then coins = coins + 2, what is coins?',
      options: ['4', '6', '42'],
      answer: 1,
      explanation: 'The old value is 4. Add 2 to get 6, then store 6 in coins.',
    },
    challenge: 'Create a score of 7, double it, and display the updated value.',
    summary: [
      'A variable connects a name to a value.',
      'The right side of an assignment is evaluated first.',
      'Good names make programs easier to understand.',
    ],
    glossary: ['variable', 'assignment', 'expression'],
    visualizer: 'variables',
    problemId: 'double-score',
  },
  {
    id: 'data-types',
    topicId: 'programming-basics',
    title: 'Numbers, text, and true or false',
    subtitle: 'Values come in different kinds.',
    minutes: 8,
    objective:
      'Distinguish numbers, strings, and booleans and avoid confusing numeric text with a number.',
    explanation: [
      'A data type describes the kind of value you have and which operations make sense. Numbers represent quantities; strings represent text; booleans represent true or false.',
      'The number 5 and the string "5" look similar but mean different things to the program. A string might be a postal code, where leading zeroes matter. A number might be a quantity that you want to add.',
      'Python uses True and False; JavaScript uses true and false. Conversion functions such as int in Python and Number in JavaScript can convert suitable numeric text before arithmetic. In the example, >= asks whether the left value is greater than or equal to the right value.',
    ],
    analogy:
      'A phone number is a label, not a quantity. Adding two phone numbers is not useful, even though both labels contain digits.',
    example: {
      python:
        'age_text = "12"\nage = int(age_text)\nis_teen = age >= 13\nprint(age + 1)\nprint(is_teen)',
      javascript:
        'const ageText = "12";\nconst age = Number(ageText);\nconst isTeen = age >= 13;\nconsole.log(age + 1);\nconsole.log(isTeen);',
      cpp:
        '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string ageText = "12";\n    int age = stoi(ageText);\n    bool isTeen = age >= 13;\n    cout << (age + 1) << "\\n" << boolalpha << isTeen << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'age_text / ageText contains text.',
      'Conversion produces the number 12.',
      '12 is not at least 13, so the comparison produces false.',
      'The outputs are 13 and a false boolean.',
    ],
    question: {
      prompt: 'Which value is a string?',
      options: ['42', '"42"', 'true'],
      answer: 1,
      explanation: 'Quotation marks make "42" text. Its characters happen to be digits.',
    },
    challenge: 'Store the text "8", convert it to a number, and add 2. Predict the result.',
    summary: [
      'Numbers, strings, and booleans have different uses.',
      'Quotation marks create text.',
      'Convert intentionally before doing arithmetic.',
    ],
    glossary: ['type', 'string', 'boolean', 'conversion'],
  },
  {
    id: 'input-output',
    topicId: 'programming-basics',
    title: 'Talk to your program',
    subtitle: 'Understand input, output, and the practice runner.',
    minutes: 8,
    objective: 'Identify a program’s input and output and read a simple JSON input.',
    explanation: [
      'Input is information supplied to a program. Output is information the program produces. A weather app might receive a temperature and display a description.',
      'AlgoPath exercises supply input as JSON: a small format for structured information. In {"name":"Ari"}, name is a field label and Ari is its value. The surrounding braces group the named fields into one object.',
      'The starter code reads the input for you and gives it the name data. Python data["name"] and JavaScript data.name both read the value stored under the name label. You do not need to write input-reading code yet.',
      'The prepared solve function is a named set of instructions. Edit only its answer line for this first exercise. Return gives the answer back to the surrounding code, which prints it as JSON. None in Python and null in JavaScript are unfinished placeholders here, not the intended answer. We will learn to define functions from scratch in a later lesson.',
    ],
    analogy:
      'At a café, your order is input. The prepared drink is output. The recipe is the program in between.',
    example: {
      python:
        'def solve(data):\n    return "Hello, " + data["name"] + "!"\n\nprint(solve({"name": "Ari"}))',
      javascript:
        'function solve(data) {\n  return "Hello, " + data.name + "!";\n}\n\nconsole.log(solve({name: "Ari"}));',
      cpp:
        '#include <iostream>\n#include <string>\nusing namespace std;\n\nstring greet(string name) {\n    return "Hello, " + name + "!";\n}\n\nint main() {\n    cout << greet("Ari") << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'The input object contains a name field with the value Ari.',
      'Reading data["name"] or data.name produces the text Ari.',
      'The + operators join three pieces of text into Hello, Ari! and return sends it back.',
      'The lesson example prints the message directly. In the practice runner, the supplied wrapper prints a JSON string, so the visible result includes quotation marks.',
    ],
    question: {
      prompt: 'For a program that doubles a score, which is its input?',
      options: ['The original score.', 'The doubled score.', 'The code editor.'],
      answer: 0,
      explanation: 'The original score goes in. The doubled score comes out.',
    },
    challenge:
      'Use the A Personal Greeting exercise. Replace the unfinished return value with a greeting built from data["name"] or data.name.',
    summary: [
      'Inputs enter a program; outputs leave it.',
      'JSON is a way to represent structured data.',
      'Returning an answer and printing an answer are different steps.',
    ],
    glossary: ['input', 'output', 'JSON', 'object', 'function', 'return', 'placeholder'],
    problemId: 'greeting',
  },
  {
    id: 'operators',
    topicId: 'programming-basics',
    title: 'Calculate and compare',
    subtitle: 'Build expressions from smaller values.',
    minutes: 8,
    objective: 'Use arithmetic and comparison operators and predict evaluation with parentheses.',
    explanation: [
      'An operator combines or compares values. Addition (+), subtraction (-), and multiplication (*) work much like arithmetic on paper. Parentheses make the intended order explicit.',
      'A comparison asks a question and produces a boolean: is the price less than the budget? In Python, == tests equality; in JavaScript, prefer === to compare values without implicit type conversion.',
      'The remainder operator (%) gives what is left after whole-number division. With nonnegative integers, n % 2 is 0 for even numbers and 1 for odd numbers.',
    ],
    analogy:
      'A checkout calculator combines prices, subtracts discounts, and compares the total with the money available.',
    example: {
      python:
        'price = 6\nquantity = 3\ndiscount = 2\ntotal = price * quantity - discount\nprint(total)\nprint(total <= 20)',
      javascript:
        'const price = 6;\nconst quantity = 3;\nconst discount = 2;\nconst total = price * quantity - discount;\nconsole.log(total);\nconsole.log(total <= 20);',
      cpp:
        '#include <iostream>\nusing namespace std;\n\nint main() {\n    int price = 6, quantity = 3, discount = 2;\n    int total = price * quantity - discount;\n    cout << total << "\\n" << boolalpha << (total <= 20) << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'Multiply 6 by 3 to get 18.',
      'Subtract 2 to get a total of 16.',
      '16 is at most 20, so the comparison is true.',
    ],
    question: {
      prompt: 'What is (3 + 2) * 4?',
      options: ['11', '14', '20'],
      answer: 2,
      explanation: 'Parentheses come first: 3 + 2 is 5. Then 5 × 4 is 20.',
    },
    challenge:
      'For 17 tokens shared into groups of 5, calculate how many tokens remain using %. Explain why the answer is 2.',
    summary: [
      'Arithmetic expressions produce numeric results.',
      'Comparisons produce booleans.',
      'Parentheses clarify calculation order.',
    ],
    glossary: ['operator', 'expression', 'boolean'],
    problemId: 'double-score',
  },
  {
    id: 'conditionals',
    topicId: 'programming-basics',
    title: 'Let your code make a choice',
    subtitle: 'Choose a branch with if and else.',
    minutes: 10,
    objective: 'Write a conditional and reason about boundary values.',
    explanation: [
      'A conditional chooses which instructions to execute based on a boolean condition. The if branch runs when the condition is true; an else branch can handle the other case.',
      'An if / elif / else chain in Python, or if / else if / else in JavaScript, checks conditions in order. Only the first matching branch executes.',
      'Boundaries deserve special care. A rule for temperatures below 0 excludes 0. A rule for ages at most 12 includes 12. Use the exact comparison that matches the problem statement.',
      'The branch body is a block of instructions. In Python, the colon starts that block and indentation groups its lines; use four spaces consistently. In JavaScript, curly braces group the block. The indentation still makes the structure easier to read.',
    ],
    analogy:
      'A pedestrian signal gives a simple rule: if the signal says walk, cross when safe; otherwise, wait.',
    example: {
      python:
        'temperature = 0\nif temperature < 0:\n    print("freezing")\nelif temperature < 20:\n    print("cool")\nelse:\n    print("warm")',
      javascript:
        'const temperature = 0;\nif (temperature < 0) {\n  console.log("freezing");\n} else if (temperature < 20) {\n  console.log("cool");\n} else {\n  console.log("warm");\n}',
      cpp:
        '#include <iostream>\nusing namespace std;\n\nint main() {\n    int temperature = 0;\n    if (temperature < 0) {\n        cout << "freezing" << endl;\n    } else if (temperature < 20) {\n        cout << "cool" << endl;\n    } else {\n        cout << "warm" << endl;\n    }\n    return 0;\n}',
    },
    walkthrough: [
      '0 < 0 is false, so the freezing branch is skipped.',
      '0 < 20 is true, so the program displays cool.',
      'The warm branch is not evaluated after a matching branch.',
    ],
    question: {
      prompt: 'Using the example’s rules, how is 20 classified?',
      options: ['freezing', 'cool', 'warm'],
      answer: 2,
      explanation: '20 is neither below 0 nor below 20. It reaches the else branch.',
    },
    challenge:
      'Try -1, 0, 19, and 20. Write the expected label for each before implementing Temperature Labels.',
    summary: [
      'Conditions select a branch.',
      'A chain uses the first matching branch.',
      'Test values on both sides of a boundary.',
    ],
    glossary: ['conditional', 'branch', 'boolean', 'block', 'indentation'],
    problemId: 'temperature-label',
  },
  {
    id: 'loops',
    topicId: 'programming-basics',
    title: 'Do something more than once',
    subtitle: 'Repeat a small action with a loop.',
    minutes: 10,
    objective: 'Trace a counted loop and distinguish the loop variable from an accumulated result.',
    explanation: [
      'A loop repeats a block of instructions. A for loop is useful when you know which values you want to visit. It saves you from writing a separate instruction for each value.',
      'Python range(1, 4) produces 1, 2, and 3: the end is excluded. In JavaScript, a for loop can start at 1, continue while the value is < 4, and increase it after each turn. The ++ operation increases the loop variable by one.',
      'An accumulator stores a result built across iterations. Initialize it before the loop. If you set total = 0 inside the loop, you erase the previous work on every turn.',
    ],
    analogy:
      'A cashier adds each item’s price to a running total. Each item is one iteration; the receipt total is the accumulator.',
    example: {
      python: 'total = 0\nfor number in range(1, 4):\n    total = total + number\nprint(total)',
      javascript:
        'let total = 0;\nfor (let number = 1; number < 4; number++) {\n  total = total + number;\n}\nconsole.log(total);',
      cpp:
        '#include <iostream>\nusing namespace std;\n\nint main() {\n    int total = 0;\n    for (int number = 1; number < 4; number++) {\n        total = total + number;\n    }\n    cout << total << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'Start total at 0.',
      'Add 1: total is now 1.',
      'Add 2: total is now 3.',
      'Add 3: total is now 6. The loop ends before 4.',
    ],
    question: {
      prompt: 'How many times does the loop body run?',
      options: ['2', '3', '4'],
      answer: 1,
      explanation: 'It runs once for each of 1, 2, and 3: three iterations.',
    },
    challenge: 'Change the upper bound so the program adds 1 through 5. Predict the total.',
    summary: [
      'Loops repeat a block.',
      'Many range boundaries exclude the end.',
      'Keep running totals outside the loop initialization.',
    ],
    glossary: ['loop', 'iteration', 'accumulator'],
    visualizer: 'array',
    problemId: 'sum-to-n',
  },
  {
    id: 'functions',
    topicId: 'programming-basics',
    title: 'Package an idea into a function',
    subtitle: 'Give reusable behavior a name.',
    minutes: 10,
    objective:
      'Define a function with parameters, call it with arguments, and use its return value.',
    explanation: [
      'A function is a named block of reusable instructions. Its parameters are names for the inputs it needs. Calling the function supplies actual values, called arguments.',
      'Return sends a result to the caller and ends that function call. A function can be called many times with different arguments without rewriting its instructions.',
      'Variables created inside a function usually belong to that call. Python def and JavaScript function introduce a function definition. Parentheses contain its parameters; an indented block in Python or braces in JavaScript contain its instructions. Keeping input and output explicit makes small functions easier to understand and test.',
    ],
    analogy:
      'A reusable recipe is a function. The number of guests is an input; the shopping list it calculates is the output.',
    example: {
      python:
        'def double(value):\n    return value * 2\n\nfirst = double(3)\nsecond = double(8)\nprint(first + second)',
      javascript:
        'function double(value) {\n  return value * 2;\n}\n\nconst first = double(3);\nconst second = double(8);\nconsole.log(first + second);',
      cpp:
        '#include <iostream>\nusing namespace std;\n\nint doubleValue(int value) {\n    return value * 2;\n}\n\nint main() {\n    int first = doubleValue(3);\n    int second = doubleValue(8);\n    cout << (first + second) << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'Define double. Defining it does not execute its body yet.',
      'double(3) returns 6.',
      'double(8) returns 16.',
      'Add the two returned values and display 22.',
    ],
    question: {
      prompt: 'In double(8), what is 8?',
      options: [
        'The function name.',
        'An argument supplied to the function.',
        'The return statement.',
      ],
      answer: 1,
      explanation:
        'value is the parameter name; 8 is the argument passed into this particular call.',
    },
    challenge:
      'Write a function called add_fee that accepts a price and returns the price plus 2. Try prices 0 and 10.',
    summary: [
      'Parameters name the inputs a function expects.',
      'Arguments are the values supplied in a call.',
      'Return passes a result back to the caller.',
    ],
    glossary: ['function', 'parameter', 'argument', 'return'],
    problemId: 'ticket-price',
  },
  {
    id: 'lists',
    topicId: 'programming-basics',
    title: 'Keep related values together',
    subtitle: 'Meet lists, arrays, and zero-based indexing.',
    minutes: 10,
    objective: 'Read an element by index and traverse a collection safely.',
    explanation: [
      'A Python list or JavaScript array holds an ordered collection of values. The order gives each element a position called an index.',
      'Indexes begin at 0. In [4, 7, 2], index 0 contains 4, index 1 contains 7, and index 2 contains 2. For n elements, the last valid nonnegative index is n - 1.',
      'Use a loop when you want to inspect each element. An empty collection has length 0, so there is no first element to read. Check assumptions before indexing.',
    ],
    analogy:
      'Think of numbered lockers, with the first locker labeled 0. An index identifies the locker; the value is what is inside.',
    example: {
      python: 'scores = [4, 7, 2]\nprint(scores[1])\nfor score in scores:\n    print(score)',
      javascript:
        'const scores = [4, 7, 2];\nconsole.log(scores[1]);\nfor (const score of scores) {\n  console.log(score);\n}',
      cpp:
        '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> scores = {4, 7, 2};\n    cout << scores[1] << endl;\n    for (int score : scores) {\n        cout << score << endl;\n    }\n    return 0;\n}',
    },
    walkthrough: [
      'The collection has three elements.',
      'Index 1 selects the second element, 7.',
      'The loop then visits 4, 7, and 2 in order.',
    ],
    question: {
      prompt: 'For [8, 3, 9, 1], which value is at index 2?',
      options: ['3', '9', '1'],
      answer: 1,
      explanation: 'Count from zero: index 0 is 8, index 1 is 3, and index 2 is 9.',
    },
    challenge:
      'Create a list of three daily temperatures. Display the first and last values, then visit every value with a loop.',
    summary: [
      'Collections hold ordered elements.',
      'Indexes start at zero.',
      'Length and last index are different numbers.',
    ],
    glossary: ['array', 'index', 'element', 'traversal'],
    visualizer: 'array',
    problemId: 'count-positive',
  },
  {
    id: 'strings',
    topicId: 'programming-basics',
    title: 'Work with text',
    subtitle: 'Read, join, and inspect characters.',
    minutes: 9,
    objective: 'Measure simple text, access a character, and build a new string.',
    explanation: [
      'A string is an ordered sequence of text. You can join strings, inspect their length, and access positions, much like a collection.',
      'Strings are immutable in Python and JavaScript: you create a new string rather than replacing a character in the existing value. A variable can still be reassigned to that new string.',
      'Our introductory length exercise uses English letters and spaces, so Python len and JavaScript length agree. Real text can include emoji or combined characters that these languages count differently. A production character counter needs a deliberate text-counting rule.',
    ],
    analogy:
      'A name badge contains ordered characters. Changing the name means printing a new badge, not changing the meaning of the old one.',
    example: {
      python:
        'word = "code"\nprint(len(word))\nprint(word[0])\nmessage = "I can " + word\nprint(message)',
      javascript:
        'const word = "code";\nconsole.log(word.length);\nconsole.log(word[0]);\nconst message = "I can " + word;\nconsole.log(message);',
      cpp:
        '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string word = "code";\n    cout << word.size() << "\\n" << word[0] << endl;\n    string message = "I can " + word;\n    cout << message << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'code contains four simple characters.',
      'Index 0 is the character c.',
      'Joining the prefix with word produces I can code.',
    ],
    question: {
      prompt: 'How many characters are in "hi there", including the space?',
      options: ['7', '8', '9'],
      answer: 1,
      explanation: 'There are 2 letters, 1 space, and 5 more letters: 8 characters.',
    },
    challenge:
      'Build a greeting from a name variable. Include the spaces and punctuation deliberately.',
    summary: [
      'Strings are ordered text.',
      'Spaces and punctuation count as characters.',
      'Real-world Unicode text needs careful handling.',
    ],
    glossary: ['string', 'index', 'immutable'],
    problemId: 'word-length',
  },
  {
    id: 'debugging',
    topicId: 'programming-basics',
    title: 'Find the first wrong step',
    subtitle: 'Debug with evidence instead of guessing.',
    minutes: 10,
    objective: 'Distinguish syntax, runtime, and logic errors and trace a small failing program.',
    explanation: [
      'A syntax error means the language cannot understand the structure of your code. A runtime error happens while code executes, such as reading a missing value. A logic error means the program runs but computes the wrong answer.',
      'Start by writing the expected answer for one small input. Trace each statement and compare the actual values with your expectation. The first difference is usually more useful than the final wrong output.',
      'Fix one cause at a time, rerun the failing case, and then check an ordinary case and a boundary case. A passing example is evidence, but it does not prove every input works.',
    ],
    analogy:
      'If a recipe produces a salty cake, inspect the first step that differs from the recipe. Repeating the final baking step cannot fix salt added earlier.',
    example: {
      python:
        '# Bug: total is reset on every iteration.\nfor number in [2, 4, 6]:\n    total = 0\n    total = total + number\nprint(total)',
      javascript:
        '// Bug: total is reset on every iteration.\nlet total;\nfor (const number of [2, 4, 6]) {\n  total = 0;\n  total = total + number;\n}\nconsole.log(total);',
      cpp:
        '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Bug: total is reset on every iteration.\n    int total = 0;\n    for (int number : vector<int>{2, 4, 6}) {\n        total = 0;\n        total = total + number;\n    }\n    cout << total << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'The intended total is 2 + 4 + 6 = 12.',
      'After the first turn, total is 2.',
      'The second turn resets total to 0, losing the 2.',
      'The final result is 6. Move the initialization before the loop.',
    ],
    question: {
      prompt: 'The program runs and prints 6 instead of 12. What kind of error is this?',
      options: ['Syntax error.', 'Logic error.', 'A network error.'],
      answer: 1,
      explanation: 'The code is executable, but its instructions compute the wrong result.',
    },
    challenge:
      'Repair the example. Then check an empty list: the repaired program should still have a defined total of 0.',
    summary: [
      'Use a small input with a known expected answer.',
      'Trace values to find the first incorrect step.',
      'Retest the failure and boundary cases after a fix.',
    ],
    glossary: ['debugging', 'syntax', 'runtime', 'edge case'],
    problemId: 'sum-to-n',
  },
  {
    id: 'problem-solving',
    topicId: 'programming-basics',
    title: 'Turn a question into a plan',
    subtitle: 'Understand, work an example, then write code.',
    minutes: 10,
    objective: 'Describe inputs, outputs, examples, and a simple algorithm before implementing it.',
    explanation: [
      'Before writing code, restate the task in your own words. Identify what information goes in, what answer must come out, and which rules constrain the input.',
      'Solve one small example by hand. Describe the repeated steps in plain language. This is an algorithm: a precise process for producing the answer.',
      'Choose cases that challenge your assumptions. For “count positive numbers,” zero is not positive, an empty list contains none, and negative values should not increase the count.',
    ],
    analogy:
      'Planning a short trip starts with your starting point, destination, and route. Typing code before understanding the task is like driving before choosing the destination.',
    example: {
      python:
        'values = [-2, 0, 5, 3]\ncount = 0\nfor value in values:\n    if value > 0:\n        count = count + 1\nprint(count)',
      javascript:
        'const values = [-2, 0, 5, 3];\nlet count = 0;\nfor (const value of values) {\n  if (value > 0) {\n    count = count + 1;\n  }\n}\nconsole.log(count);',
      cpp:
        '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> values = {-2, 0, 5, 3};\n    int count = 0;\n    for (int value : values) {\n        if (value > 0) count++;\n    }\n    cout << count << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'The input is a collection of numbers; the output is a count.',
      'Start the count at 0.',
      'Ignore -2 and 0 because neither is greater than 0.',
      'Count 5 and 3 to obtain 2.',
    ],
    question: {
      prompt: 'What should the positive-number count be for [-3, 0, -1]?',
      options: ['0', '1', '3'],
      answer: 0,
      explanation: 'None of these values is greater than zero. Zero itself is not positive.',
    },
    challenge:
      'Describe your algorithm for Count Sunny Readings without writing code. Include what happens for an empty input.',
    summary: [
      'Identify inputs, outputs, and constraints.',
      'Work a small example by hand.',
      'Test assumptions with edge cases.',
    ],
    glossary: ['algorithm', 'constraint', 'edge case'],
    problemId: 'count-positive',
  },
  {
    id: 'loop-patterns',
    topicId: 'programming-basics',
    title: 'Count, add, and find',
    subtitle: 'Recognize three reusable loop patterns.',
    minutes: 12,
    objective: 'Choose between counting, accumulating a sum, and searching for a matching element.',
    explanation: [
      'Many small programs use one of three patterns: count elements meeting a condition, add values into a total, or find a position that matches a target.',
      'Counting adds 1 for a match. Summing adds the value itself. Searching often keeps an index and stops as soon as a required match is found.',
      'A search needs a clear result for “not found.” In our exercises, -1 is a sentinel: a special value that cannot be a valid nonnegative array index.',
    ],
    analogy:
      'In a basket of fruit, you might count the apples, weigh all the fruit, or locate the first pear. Each task visits items but keeps different information.',
    example: {
      python:
        'values = [4, 8, 6]\ntarget = 8\nfound = -1\nfor index in range(len(values)):\n    if values[index] == target:\n        found = index\n        break\nprint(found)',
      javascript:
        'const values = [4, 8, 6];\nconst target = 8;\nlet found = -1;\nfor (let index = 0; index < values.length; index++) {\n  if (values[index] === target) {\n    found = index;\n    break;\n  }\n}\nconsole.log(found);',
      cpp:
        '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> values = {4, 8, 6};\n    int target = 8, found = -1;\n    for (int index = 0; index < (int)values.size(); index++) {\n        if (values[index] == target) {\n            found = index;\n            break;\n        }\n    }\n    cout << found << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'Initialize found to -1.',
      'Index 0 holds 4, which is not 8.',
      'Index 1 holds 8. Store 1 and stop the loop.',
      'The answer is the position 1, not the value 8.',
    ],
    question: {
      prompt: 'If the target were 9, what would this search return?',
      options: ['0', '-1', '9'],
      answer: 1,
      explanation: 'No element matches 9, so found keeps its initial sentinel value of -1.',
    },
    challenge:
      'Modify the example to search for the first value greater than 5. Explain why stopping at the first match matters.',
    summary: [
      'Counting, summing, and finding keep different state.',
      'Return the kind of answer requested: value, count, or index.',
      'Define the not-found result explicitly.',
    ],
    glossary: ['sentinel', 'index', 'loop'],
    visualizer: 'linear-search',
    problemId: 'first-match',
  },
  {
    id: 'first-program',
    topicId: 'programming-basics',
    title: 'Put the pieces together',
    subtitle: 'Build and test a small ticket-pricing function.',
    minutes: 12,
    objective:
      'Combine variables, conditions, functions, and test cases in an independent solution.',
    explanation: [
      'You now have the building blocks for a useful program: values, expressions, choices, repetition, collections, and functions. A small solution often needs only a few of them.',
      'Our community science center charges 0 credits for children younger than 5, 6 credits for ages 5 through 17, and 10 credits for adults. The task is to return the price for one age.',
      'Write the rules in the same order you will check them. Test ages 4 and 5, then 17 and 18. These pairs cross the boundaries where the answer changes.',
    ],
    analogy:
      'Building a small program is like assembling a simple shelf: choose the needed pieces, connect them deliberately, then check that it supports the intended load.',
    example: {
      python:
        '# A different example: shipping fees.\ndef shipping_fee(items):\n    if items == 0:\n        return 0\n    if items < 3:\n        return 4\n    return 2\n\nprint(shipping_fee(3))',
      javascript:
        '// A different example: shipping fees.\nfunction shippingFee(items) {\n  if (items === 0) return 0;\n  if (items < 3) return 4;\n  return 2;\n}\n\nconsole.log(shippingFee(3));',
      cpp:
        '#include <iostream>\nusing namespace std;\n\nint shippingFee(int items) {\n    if (items == 0) return 0;\n    if (items < 3) return 4;\n    return 2;\n}\n\nint main() {\n    cout << shippingFee(3) << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'The function receives one quantity.',
      'The first rule handles the special case of zero.',
      'The next rule handles quantities below three.',
      'Remaining quantities use the final price. For 3 items, it returns 2.',
    ],
    question: {
      prompt: 'Which pair best checks the boundary between child and adult ticket prices?',
      options: ['8 and 9', '17 and 18', '30 and 40'],
      answer: 1,
      explanation:
        '17 receives the child price; 18 receives the adult price. This pair checks the exact transition.',
    },
    challenge:
      'Solve Science Center Tickets independently. Write four boundary examples first, run the public cases, then submit when a judge is configured.',
    summary: [
      'Translate each requirement into a deliberate rule.',
      'Use small functions with clear input and output.',
      'Confidence comes from explanations and tests, not just finished code.',
    ],
    glossary: ['function', 'conditional', 'edge case'],
    problemId: 'ticket-price',
  },
  {
    id: 'array-traversal',
    topicId: 'arrays',
    title: 'A closer look at arrays',
    subtitle: 'Visit each position and keep just the state you need.',
    minutes: 10,
    objective: 'Trace an array traversal and explain linear time and constant auxiliary space.',
    explanation: [
      'An array stores elements in an order and supports access by index. In the usual array model, reading a known index takes constant time: the work does not grow with the number of elements.',
      'To inspect every element, a traversal takes one step per element. If the collection doubles in size, this work approximately doubles. We describe that growth as O(n), or linear time.',
      'A loop using only a counter and a current value needs O(1) auxiliary space: it does not allocate another collection that grows with the input. The input itself still occupies memory.',
    ],
    analogy:
      'Opening locker 12 is a direct lookup. Checking every locker for a lost book requires walking along the whole row.',
    example: {
      python:
        'values = [5, -1, 0, 8]\npositive = 0\nfor value in values:\n    if value > 0:\n        positive += 1\nprint(positive)',
      javascript:
        'const values = [5, -1, 0, 8];\nlet positive = 0;\nfor (const value of values) {\n  if (value > 0) positive += 1;\n}\nconsole.log(positive);',
      cpp:
        '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> values = {5, -1, 0, 8};\n    int positive = 0;\n    for (int value : values) {\n        if (value > 0) positive++;\n    }\n    cout << positive << endl;\n    return 0;\n}',
    },
    walkthrough: [
      'Visit 5: increase the count to 1.',
      'Visit -1 and 0: neither is positive.',
      'Visit 8: increase the count to 2.',
      'Each of the four values is inspected once.',
    ],
    question: {
      prompt: 'How many elements must you inspect to guarantee an accurate positive count?',
      options: ['Only the first.', 'At most half.', 'Every element.'],
      answer: 2,
      explanation: 'Any unvisited element could be positive and change the answer.',
    },
    challenge:
      'Adapt the traversal to count values at least 10. State its time and auxiliary-space complexity.',
    summary: [
      'Known-index access is constant time in the array model.',
      'A full traversal is O(n).',
      'A fixed number of variables is O(1) auxiliary space.',
    ],
    glossary: ['array', 'traversal', 'complexity', 'auxiliary space'],
    visualizer: 'array',
    problemId: 'count-positive',
  },
  {
    id: 'linear-search-steps',
    topicId: 'linear-search',
    title: 'Find it one step at a time',
    subtitle: 'Search an unsorted collection without assumptions.',
    minutes: 10,
    objective: 'Implement first-occurrence linear search and handle missing targets.',
    explanation: [
      'Linear search inspects elements from left to right until it finds a match. It works even if values are unsorted.',
      'Returning immediately at a match ensures the result is the first occurrence. If the loop finishes without a match, return the agreed not-found value.',
      'The best case takes one comparison. The worst case examines all n elements, so the worst-case time is O(n). Only an index is needed in addition to the input.',
    ],
    analogy:
      'Searching a pile of unsorted letters for one sender means checking envelopes in order until you find the right one.',
    example: {
      python:
        'def first_index(values, target):\n    for index in range(len(values)):\n        if values[index] == target:\n            return index\n    return -1\n\nprint(first_index([7, 2, 7], 7))',
      javascript:
        'function firstIndex(values, target) {\n  for (let index = 0; index < values.length; index++) {\n    if (values[index] === target) return index;\n  }\n  return -1;\n}\n\nconsole.log(firstIndex([7, 2, 7], 7));',
      cpp:
        'int firstIndex(const vector<int>& values, int target) {\n    for (int index = 0; index < (int)values.size(); index++) {\n        if (values[index] == target) return index;\n    }\n    return -1;\n}',
    },
    walkthrough: [
      'Compare the value at index 0 with 7.',
      'It matches, so return 0 immediately.',
      'Do not continue to the later occurrence at index 2.',
    ],
    question: {
      prompt: 'What does first-occurrence search return for [4, 2, 4] with target 4?',
      options: ['0', '2', '4'],
      answer: 0,
      explanation:
        'The first matching value appears at index 0. The answer is an index, not the value itself.',
    },
    challenge: 'Test your search with an empty list, a missing target, and repeated targets.',
    summary: [
      'Linear search works on unsorted input.',
      'Return at the first match when first occurrence is required.',
      'Worst-case work grows linearly with input size.',
    ],
    glossary: ['linear search', 'sentinel', 'complexity'],
    visualizer: 'linear-search',
    problemId: 'first-match',
  },
  {
    id: 'binary-search-halves',
    topicId: 'binary-search',
    title: 'Rule out half at a time',
    subtitle: 'Use sorted order to shrink a search.',
    minutes: 14,
    objective:
      'Trace binary search on strictly increasing values and preserve valid search boundaries.',
    explanation: [
      'Binary search uses sorted order to discard half of the remaining candidates after a comparison. This only works when the input satisfies the ordering requirement.',
      'Keep an inclusive interval from low through high. Choose mid halfway between them. If the middle value is too small, every value at or before mid is also too small, so move low to mid + 1.',
      'If the middle value is too large, move high to mid - 1. Stop when low exceeds high. Repeated halving gives O(log n) time with O(1) auxiliary space for this iterative version.',
    ],
    analogy:
      'In a number-guessing game, a “higher” or “lower” answer lets you discard an entire side of the remaining range.',
    example: {
      python:
        'def search(values, target):\n    low, high = 0, len(values) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if values[mid] == target:\n            return mid\n        if values[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1',
      javascript:
        'function search(values, target) {\n  let low = 0, high = values.length - 1;\n  while (low <= high) {\n    const mid = Math.floor((low + high) / 2);\n    if (values[mid] === target) return mid;\n    if (values[mid] < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return -1;\n}',
      cpp:
        'int search(const vector<int>& values, int target) {\n    int low = 0, high = (int)values.size() - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (values[mid] == target) return mid;\n        if (values[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}',
    },
    walkthrough: [
      'For [2, 5, 9, 14, 20] and target 14, start with low 0 and high 4.',
      'mid is 2. The value 9 is too small; move low to 3.',
      'mid is now 3. The value 14 matches, so return 3.',
    ],
    question: {
      prompt: 'Why is binary search unsafe on an unsorted array?',
      options: [
        'It always uses too much memory.',
        'A middle comparison cannot safely rule out either side.',
        'It requires at least 100 values.',
      ],
      answer: 1,
      explanation:
        'Without sorted order, smaller and larger values may appear on either side of the middle.',
    },
    challenge:
      'Trace a missing target of 8 in [2, 5, 9, 14, 20]. Show the final low and high values.',
    summary: [
      'Sorted order is a prerequisite.',
      'Exclude the checked middle when narrowing the interval.',
      'Repeated halving gives logarithmic time.',
    ],
    glossary: ['binary search', 'invariant', 'complexity'],
    visualizer: 'binary-search',
    problemId: 'sorted-position',
  },
  {
    id: 'sorting-neighbors',
    topicId: 'sorting',
    title: 'Put values in order',
    subtitle: 'Understand sorting through adjacent comparisons.',
    minutes: 12,
    objective:
      'Trace bubble sort and explain why educational simplicity is different from production efficiency.',
    explanation: [
      'Sorting rearranges elements according to an order, such as smallest to largest. Ordered data can make later tasks, such as binary search, possible.',
      'Bubble sort compares neighbors and swaps them when they are out of order. After one complete left-to-right pass, the largest remaining value reaches the right end.',
      'Repeated passes eventually sort the array. This simple version needs O(n²) comparisons in the worst case and O(1) auxiliary space if it modifies the array in place. Real applications usually use optimized library sorts.',
    ],
    analogy:
      'People in a line compare heights with a neighbor and swap if necessary. Repeating this eventually orders the line.',
    example: {
      python:
        'values = [5, 2, 4]\nfor end in range(len(values) - 1, 0, -1):\n    for index in range(end):\n        if values[index] > values[index + 1]:\n            values[index], values[index + 1] = values[index + 1], values[index]\nprint(values)',
      javascript:
        'const values = [5, 2, 4];\nfor (let end = values.length - 1; end > 0; end--) {\n  for (let i = 0; i < end; i++) {\n    if (values[i] > values[i + 1]) {\n      [values[i], values[i + 1]] = [values[i + 1], values[i]];\n    }\n  }\n}\nconsole.log(values);',
      cpp:
        'vector<int> values = {5, 2, 4};\nfor (int end = (int)values.size() - 1; end > 0; end--) {\n    for (int i = 0; i < end; i++) {\n        if (values[i] > values[i + 1]) swap(values[i], values[i + 1]);\n    }\n}',
    },
    walkthrough: [
      'Compare 5 and 2; swap to get [2, 5, 4].',
      'Compare 5 and 4; swap to get [2, 4, 5].',
      'The largest value is in its final position.',
      'The final pass compares 2 and 4 and leaves them unchanged.',
    ],
    question: {
      prompt: 'What is guaranteed after a full first pass of bubble sort?',
      options: [
        'Every value is sorted.',
        'The largest value is at the right end.',
        'The smallest value is at the right end.',
      ],
      answer: 1,
      explanation:
        'Adjacent swaps keep moving the largest value right until it reaches the final position.',
    },
    challenge: 'Trace [3, 1, 2] and count comparisons. Then try an already sorted input.',
    summary: [
      'Sorting creates an order that other algorithms can use.',
      'Bubble sort repeatedly compares neighbors.',
      'Use this algorithm to learn; production sorting usually needs a better choice.',
    ],
    glossary: ['sorting', 'in-place', 'complexity'],
    visualizer: 'bubble-sort',
    problemId: 'sort-scores',
  },
  {
    id: 'two-sum-complements',
    topicId: 'two-sum',
    title: 'Remember what you have seen',
    subtitle: 'Find a pair by looking up its missing complement.',
    minutes: 14,
    objective: 'Use a hash map to find two distinct indices that sum to a target.',
    explanation: [
      'For a current price p and a target budget b, the missing price is b - p. Instead of comparing p with every earlier price, remember earlier prices in a hash map.',
      'At each index, first check whether the complement is already in the map. If it is, you have a pair of distinct positions. Otherwise store the current price and its index.',
      'Checking before storing prevents reusing the same item twice. Hash-map lookups are expected O(1), giving expected O(n) time overall and O(n) extra space. Worst-case hash behavior depends on the implementation.',
    ],
    analogy:
      'While shopping, keep a small note of prices you have already seen. For an item costing 12 with a budget of 30, ask whether your note contains 18.',
    example: {
      python:
        'def find_pair(prices, budget):\n    seen = {}\n    for index, price in enumerate(prices):\n        complement = budget - price\n        if complement in seen:\n            return [seen[complement], index]\n        if price not in seen:\n            seen[price] = index\n    return []',
      javascript:
        'function findPair(prices, budget) {\n  const seen = new Map();\n  for (let i = 0; i < prices.length; i++) {\n    const complement = budget - prices[i];\n    if (seen.has(complement)) return [seen.get(complement), i];\n    if (!seen.has(prices[i])) seen.set(prices[i], i);\n  }\n  return [];\n}',
      cpp:
        'vector<int> findPair(const vector<int>& prices, int budget) {\n    unordered_map<int, int> seen;\n    for (int i = 0; i < (int)prices.size(); i++) {\n        int complement = budget - prices[i];\n        if (seen.count(complement)) return {seen[complement], i};\n        seen.emplace(prices[i], i);\n    }\n    return {};\n}',
    },
    walkthrough: [
      'For [12, 7, 18] and budget 30, price 12 needs 18. Store 12 at index 0.',
      'Price 7 needs 23. Store 7 at index 1.',
      'Price 18 needs 12, which is stored at index 0.',
      'Return [0, 2]. These are distinct product positions.',
    ],
    question: {
      prompt: 'With prices [10] and budget 20, is there a valid pair?',
      options: [
        'Yes, reuse the 10 twice.',
        'No, two distinct indices are required.',
        'Yes, return index 20.',
      ],
      answer: 1,
      explanation:
        'One item cannot occupy both positions. Checking the map before storing the current item avoids this mistake.',
    },
    challenge: 'Explain why [10, 10] can produce a pair for budget 20 while [10] cannot.',
    summary: [
      'A complement converts a pair question into a lookup.',
      'Store previously seen values with their indices.',
      'Check before insertion to keep the indices distinct.',
    ],
    glossary: ['hash map', 'complement', 'complexity'],
    problemId: 'budget-pair',
  },
  {
    id: 'sliding-window-sums',
    topicId: 'sliding-window',
    title: 'Move the window, reuse the work',
    subtitle: 'Find the strongest fixed-length streak.',
    minutes: 12,
    objective:
      'Maintain a fixed-size window sum by subtracting the outgoing value and adding the incoming value.',
    explanation: [
      'A sliding window represents consecutive elements of a collection. When you compare all windows of the same size, neighboring windows share most of their values.',
      'Compute the first window’s sum once. To move one position right, subtract the value that leaves and add the value that enters. Reusing the previous sum avoids adding the whole window again.',
      'Track the best sum seen so far. Initialize it from the actual first window, not zero: if every value is negative, zero may be an impossible answer. This approach takes O(n) time and O(1) auxiliary space.',
    ],
    analogy:
      'A three-day activity summary moves forward one day at a time: remove the oldest day and include the newest.',
    example: {
      python:
        'values = [3, 1, 5, 2]\nk = 2\nwindow = 0\nfor index in range(k):\n    window += values[index]\nbest = window\nfor right in range(k, len(values)):\n    window += values[right] - values[right - k]\n    best = max(best, window)\nprint(best)',
      javascript:
        'const values = [3, 1, 5, 2];\nconst k = 2;\nlet window = 0;\nfor (let i = 0; i < k; i++) window += values[i];\nlet best = window;\nfor (let right = k; right < values.length; right++) {\n  window += values[right] - values[right - k];\n  best = Math.max(best, window);\n}\nconsole.log(best);',
      cpp:
        'vector<int> values = {3, 1, 5, 2};\nint k = 2, window = 0;\nfor (int i = 0; i < k; i++) window += values[i];\nint best = window;\nfor (int right = k; right < (int)values.size(); right++) {\n    window += values[right] - values[right - k];\n    best = max(best, window);\n}',
    },
    walkthrough: [
      'The first window [3, 1] sums to 4.',
      'Remove 3 and add 5: the next sum is 6.',
      'Remove 1 and add 2: the next sum is 7.',
      'The maximum window sum is 7.',
    ],
    question: {
      prompt: 'When [3, 1] moves right to [1, 5], what update is needed?',
      options: [
        'Add 3 and remove 5.',
        'Remove 3 and add 5.',
        'Remove both values and start from zero.',
      ],
      answer: 1,
      explanation: 'The value 3 leaves the window and 5 enters. The value 1 is shared.',
    },
    challenge:
      'Test [-5, -2, -4] with k = 2. Explain why best must start at the first window’s sum.',
    summary: [
      'A window contains consecutive elements.',
      'Reuse overlapping work when moving the window.',
      'Initialize best from a valid candidate.',
    ],
    glossary: ['sliding window', 'accumulator', 'complexity'],
    visualizer: 'sliding-window',
    problemId: 'best-streak',
  },
  {
    id: 'stack-last-in-first-out',
    topicId: 'stacks',
    title: 'Undo the most recent step',
    subtitle: 'Use a stack when order must reverse.',
    minutes: 12,
    objective:
      'Trace push and pop operations and apply last-in, first-out behavior to parentheses.',
    explanation: [
      'A stack allows you to add an item to the top (push) and remove the top item (pop). The last item added is the first removed: last in, first out.',
      'For balanced parentheses, push each opening parenthesis. Each closing parenthesis must match an unmatched opening one, so pop an item. A closing symbol with an empty stack is immediately invalid.',
      'After all characters, the stack must be empty. Leftover opening symbols are also invalid. This traversal is O(n) time with O(n) auxiliary space in the worst case.',
    ],
    analogy:
      'A pile of plates is a stack. You remove the top plate, which was the most recently added one.',
    example: {
      python:
        'def balanced(text):\n    stack = []\n    for char in text:\n        if char == "(":\n            stack.append(char)\n        else:\n            if not stack:\n                return False\n            stack.pop()\n    return len(stack) == 0',
      javascript:
        'function balanced(text) {\n  const stack = [];\n  for (const char of text) {\n    if (char === "(") stack.push(char);\n    else {\n      if (stack.length === 0) return false;\n      stack.pop();\n    }\n  }\n  return stack.length === 0;\n}',
      cpp:
        'bool balanced(const string& text) {\n    stack<char> st;\n    for (char c : text) {\n        if (c == \'(\') st.push(c);\n        else {\n            if (st.empty()) return false;\n            st.pop();\n        }\n    }\n    return st.empty();\n}',
    },
    walkthrough: [
      'For (()), push the first opening parenthesis.',
      'Push the second opening parenthesis.',
      'Each closing parenthesis pops one opening parenthesis.',
      'The stack ends empty, so the parentheses are balanced.',
    ],
    question: {
      prompt: 'Is )( balanced just because it has one opening and one closing parenthesis?',
      options: [
        'Yes, the counts match.',
        'No, a closing parenthesis appears before an opening one.',
        'Only if the string is sorted.',
      ],
      answer: 1,
      explanation:
        'Order matters. The first closing parenthesis has no earlier opening parenthesis to match.',
    },
    challenge: 'Trace (), ((), and )(. Explain which rule rejects each invalid input.',
    summary: [
      'Stacks use last-in, first-out order.',
      'A pop requires an existing item.',
      'Balanced counts alone do not guarantee balanced nesting.',
    ],
    glossary: ['stack', 'push', 'pop', 'LIFO'],
    visualizer: 'stack',
    problemId: 'balanced-brackets',
  },
  {
    id: 'recursion-smaller-problems',
    topicId: 'recursion',
    title: 'Solve a smaller version',
    subtitle: 'Understand recursive calls and the base case.',
    minutes: 14,
    objective: 'Trace a recursive function with a base case and explain its call-stack cost.',
    explanation: [
      'A recursive function calls itself on a smaller version of the same problem. It needs a base case that returns without another recursive call.',
      'To add numbers from 1 through n, use the relationship sum(n) = n + sum(n - 1). The base case sum(0) = 0 stops the chain. Each call waits for the smaller call to return.',
      'The waiting calls occupy a call stack. This recursive sum uses O(n) time and O(n) stack space. A loop can compute the same result with O(1) auxiliary space, and deep recursion may exceed a language’s stack limit.',
    ],
    analogy:
      'A row of people passes a question down the line. The last person knows the simplest answer; each person adds their part as the answer comes back.',
    example: {
      python:
        'def total(n):\n    if n == 0:\n        return 0\n    return n + total(n - 1)\n\nprint(total(3))',
      javascript:
        'function total(n) {\n  if (n === 0) return 0;\n  return n + total(n - 1);\n}\n\nconsole.log(total(3));',
      cpp:
        'int total(int n) {\n    if (n == 0) return 0;\n    return n + total(n - 1);\n}',
    },
    walkthrough: [
      'total(3) waits for 3 + total(2).',
      'total(2) waits for 2 + total(1).',
      'total(1) waits for 1 + total(0), and total(0) returns 0.',
      'The calls return 1, then 3, then 6 as the stack unwinds.',
    ],
    question: {
      prompt: 'What guarantees that this recursion stops for a nonnegative integer n?',
      options: [
        'The function has a short name.',
        'Each call reduces n and n = 0 returns directly.',
        'The program prints its answer.',
      ],
      answer: 1,
      explanation:
        'The input moves toward a reachable base case, which makes no further recursive call.',
    },
    challenge:
      'Trace total(4) on paper. Label the values when calls are made and when they return.',
    summary: [
      'A recursive step reduces the problem.',
      'A reachable base case stops recursion.',
      'Waiting calls use stack memory.',
    ],
    glossary: ['recursion', 'base case', 'call stack'],
    visualizer: 'recursion',
    problemId: 'countdown-sum',
  },
  ...advancedLessons,
  ...pathLessons,
];
