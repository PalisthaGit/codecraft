import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How I'd Learn Python If I Started Over — CodingBanana",
  description:
    "A complete beginner roadmap for learning Python in 2026, with step-by-step lessons and real projects.",
  openGraph: {
    title: "How I'd Learn Python If I Started Over — CodingBanana",
    description:
      "A complete beginner roadmap for learning Python in 2026, with step-by-step lessons and real projects.",
    url: "https://www.codingbanana.com/python",
    siteName: "CodingBanana",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "How I'd Learn Python If I Started Over — CodingBanana",
    description:
      "A complete beginner roadmap for learning Python in 2026, with step-by-step lessons and real projects.",
  },
  alternates: {
    canonical: "https://www.codingbanana.com/python",
  },
};

function CB({ children }: { children: string }) {
  return (
    <pre className="bg-[#1e293b] text-[#e2e8f0] rounded-[10px] p-4 font-mono text-sm overflow-x-auto leading-relaxed my-5">
      <code>{children.trim()}</code>
    </pre>
  );
}

export default function PythonRoadmapPage() {
  return (
    <article className="max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-[#64748b] mb-6">
        <Link href="/" className="text-[#6367ff] font-semibold hover:underline">
          Home
        </Link>
        <span className="text-[#e5e7eb]">›</span>
        <span>Python</span>
      </nav>

      {/* Badge */}
      <span className="inline-block bg-emerald-500/10 text-emerald-600 text-[0.72rem] font-bold tracking-[0.08em] uppercase px-3 py-1 rounded-full mb-4">
        Article
      </span>

      {/* Title */}
      <h1 className="text-[clamp(1.6rem,4vw,2.2rem)] font-black text-[#0f172a] leading-tight tracking-tight mb-4">
        How I&apos;d Learn Python If I Started Over (A Beginner Roadmap for 2026)
      </h1>

      {/* Byline */}
      <p className="text-xs text-[#64748b] font-semibold mb-8">
        Dec 2, 2026 &nbsp;·&nbsp; @pali
      </p>

      {/* Introduction */}
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        If I had to learn Python from scratch today, I&apos;d do it completely differently.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        When I first learned Python, I had no direction. I jumped from video to video, learned random bits of syntax, rewatched the same topics from different creators, and waited until the very end to build anything. I knew how to write Python, but I didn&apos;t really know how to learn it.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        And it wasn&apos;t just me. After helping thousands of beginners learn programming and following their journeys closely, I&apos;ve seen where they get stuck, what confuses them, and what makes learning harder than it needs to be.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        So in this article, I&apos;ll show you exactly how I&apos;d learn Python if I were starting over: what to learn, in what order, and which small projects to build along the way.
      </p>

      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-8">
        Here is everything we&apos;ll cover:
      </p>

      {/* Table of Contents */}
      <div className="bg-white border-[1.5px] border-[#e5e7eb] rounded-[14px] p-6 mb-8 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
        <p className="text-[0.72rem] font-bold text-[#64748b] uppercase tracking-widest mb-4">
          Table of Contents
        </p>
        <ul className="text-sm text-[#374151] space-y-1.5 leading-relaxed">
          <li>• Introduction</li>
          <li>• Common Mistakes</li>
          <li>
            • Step 1: Before You Start
            <ul className="pl-5 mt-1 space-y-1">
              <li>◦ Know Your Why</li>
              <li>◦ First Program Online</li>
            </ul>
          </li>
          <li>
            • Step 2: Python Basics
            <ul className="pl-5 mt-1 space-y-1">
              <li>◦ Print function</li>
              <li>◦ Comments</li>
              <li>◦ Variables</li>
              <li>◦ Data Types</li>
              <li>◦ Operators</li>
              <li>◦ User Input</li>
              <li>◦ Type Conversion</li>
              <li>◦ If / Elif / Else</li>
              <li>◦ Project: Calculator</li>
            </ul>
          </li>
          <li>
            • Step 3: Control Flow &amp; Functions
            <ul className="pl-5 mt-1 space-y-1">
              <li>◦ Logical Operators</li>
              <li>◦ Loops</li>
              <li>◦ range()</li>
              <li>◦ Break &amp; Continue</li>
              <li>◦ Functions</li>
              <li>◦ Default Arguments</li>
              <li>◦ Project: Loop the Calculator</li>
            </ul>
          </li>
          <li>
            • Step 4: Data Structures
            <ul className="pl-5 mt-1 space-y-1">
              <li>◦ Lists</li>
              <li>◦ Tuples</li>
              <li>◦ Strings</li>
              <li>◦ F-Strings</li>
              <li>◦ Dictionaries</li>
              <li>◦ Sets</li>
              <li>◦ Project: Contact Book</li>
            </ul>
          </li>
          <li>
            • Step 5: Intermediate Concepts
            <ul className="pl-5 mt-1 space-y-1">
              <li>◦ Install Python &amp; Editor</li>
              <li>◦ Modules</li>
              <li>◦ pip Packages</li>
              <li>◦ Nested Loops</li>
              <li>◦ List Comprehensions</li>
              <li>◦ Lambda Functions</li>
            </ul>
          </li>
          <li>
            • Step 6: APIs
            <ul className="pl-5 mt-1 space-y-1">
              <li>◦ What Is an API?</li>
              <li>◦ JSON Data</li>
              <li>◦ Project: Fetch an API</li>
            </ul>
          </li>
          <li>
            • Step 7: Object-Oriented Programming
            <ul className="pl-5 mt-1 space-y-1">
              <li>◦ Classes &amp; Objects</li>
              <li>◦ Inheritance</li>
              <li>◦ Project: OOP Contact Book</li>
            </ul>
          </li>
          <li>
            • Step 8: Real-World Programs
            <ul className="pl-5 mt-1 space-y-1">
              <li>◦ Error Handling</li>
              <li>◦ File I/O</li>
              <li>◦ Your Own Modules</li>
              <li>◦ GUI with Tkinter</li>
            </ul>
          </li>
          <li>
            • Step 9: Build Projects
            <ul className="pl-5 mt-1 space-y-1">
              <li>◦ Final Project</li>
              <li>◦ Portfolio Projects</li>
              <li>◦ Git &amp; GitHub</li>
            </ul>
          </li>
          <li>• FAQs</li>
          <li>• Conclusion</li>
        </ul>
      </div>

      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-12">
        Let&apos;s see each one in detail.
      </p>

      {/* ── Common Mistakes ───────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Common Mistakes Beginners Make When Learning Python
      </h2>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Before we start, here are the traps I fell into and see beginners fall into all the time:
      </p>
      <ul className="space-y-3 text-[0.95rem] leading-[1.8] text-[#374151] mb-6">
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold shrink-0">•</span>
          <span><strong>Tutorial hopping.</strong> Jumping between videos and courses means you relearn the same basics over and over and never move forward.</span>
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold shrink-0">•</span>
          <span><strong>Learning without a goal.</strong> Without a reason to learn, it&apos;s easy to quit when things get hard.</span>
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold shrink-0">•</span>
          <span><strong>Waiting too long to build.</strong> You don&apos;t need to know all of Python before your first project. You learn the most by building.</span>
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold shrink-0">•</span>
          <span><strong>Only watching, never typing.</strong> Watching someone code feels productive, but the learning happens when you write and break the code yourself.</span>
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold shrink-0">•</span>
          <span><strong>Being afraid of errors.</strong> Errors are normal. Every programmer sees them every day.</span>
        </li>
      </ul>

      {/* ── Step 1 ────────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Step 1: Before You Start
      </h2>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Know Why You&apos;re Learning Python
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Before writing a single line of code, I&apos;d figure out what Python is and why I&apos;m learning it.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-2">Ask yourself:</p>
      <ul className="space-y-1.5 text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span>What do I want to do with Python?</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span>Why Python instead of another language?</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span>Is it for a career in programming, for data science, for automating boring tasks, or just for fun?</li>
      </ul>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Only after I&apos;m clear on that would I start. That way, I have a reason to keep going when learning gets difficult, instead of quitting halfway and wondering, &ldquo;What am I even doing this for?&rdquo;
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Run Your First Python Program Online
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        I wouldn&apos;t install Python yet. Setting it up can be confusing on day one, and it&apos;s not what matters right now.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Instead, I&apos;d search for a free online Python compiler and pick one that looks easy to use. Programiz, Replit and OnlineGDB all work well. You type code, press Run, and see the result straight away.
      </p>

      {/* ── Step 2 ────────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Step 2: Learn the Python Basics
      </h2>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Printing Output in Python
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        The very first thing I&apos;d go for is the feeling that I can write a program and it actually works. You write some code and Python answers, almost like a conversation.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-2">
        So I&apos;d learn how to print, then display my name, some numbers, and the sum and product of two numbers:
      </p>
      <CB>{`print("Hi, I'm Sam")
print(25)
print(4 + 6)
print(4 * 6)`}</CB>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        The goal here is simply to get comfortable seeing your code do something.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Comments
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Comments are notes in your code that Python ignores. They start with <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">#</code>. Use them to explain why your code does something, so future you (and other people) can understand it.
      </p>
      <CB>{`# This prints a greeting
print("Hello!")`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Variables
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Typing the same values again and again gets old fast. Variables let you store a value under a name and use it whenever you want.
      </p>
      <CB>{`name = "Sam"
age = 21
print(name)
print(age)`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Data Types
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Every value in Python has a type. The four you&apos;ll use most at the start are:
      </p>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm text-[#374151] border-collapse">
          <thead>
            <tr className="bg-[#f8fafc] border-b-2 border-[#e5e7eb]">
              <th className="text-left px-4 py-3 font-extrabold text-[#0f172a]">Type</th>
              <th className="text-left px-4 py-3 font-extrabold text-[#0f172a]">What it holds</th>
              <th className="text-left px-4 py-3 font-extrabold text-[#0f172a]">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#e5e7eb]">
              <td className="px-4 py-3 font-mono text-emerald-700 font-semibold">str</td>
              <td className="px-4 py-3">Text</td>
              <td className="px-4 py-3 font-mono">&quot;Hello&quot;</td>
            </tr>
            <tr className="border-b border-[#e5e7eb] bg-[#f8fafc]">
              <td className="px-4 py-3 font-mono text-emerald-700 font-semibold">int</td>
              <td className="px-4 py-3">Whole numbers</td>
              <td className="px-4 py-3 font-mono">42</td>
            </tr>
            <tr className="border-b border-[#e5e7eb]">
              <td className="px-4 py-3 font-mono text-emerald-700 font-semibold">float</td>
              <td className="px-4 py-3">Decimal numbers</td>
              <td className="px-4 py-3 font-mono">3.14</td>
            </tr>
            <tr className="bg-[#f8fafc]">
              <td className="px-4 py-3 font-mono text-emerald-700 font-semibold">bool</td>
              <td className="px-4 py-3">True or False</td>
              <td className="px-4 py-3 font-mono">True</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        You can check a value&apos;s type with <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">type()</code>, for example <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">print(type(42))</code>.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Operators
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-2">
        Operators let you do things with values:
      </p>
      <ul className="space-y-2 text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold shrink-0">•</span>
          <span><strong>Arithmetic:</strong> <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">+</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">-</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">*</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">/</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">//</code> (whole-number division), <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">%</code> (remainder), <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">**</code> (power)</span>
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold shrink-0">•</span>
          <span><strong>Comparison:</strong> <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">{"=="}</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">{"!="}</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">{">"}</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">{"<"}</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">{">="}</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">{"<="}</code>, which give True or False</span>
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold shrink-0">•</span>
          <span><strong>Logical:</strong> <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">and</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">or</code>, <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">not</code> (more on these in Step 3)</span>
        </li>
      </ul>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Taking User Input in Python
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Printing values you typed into the code isn&apos;t very practical. So next, I&apos;d learn to take input from the user:
      </p>
      <CB>{`name = input("What's your name? ")
print("Hello, " + name)`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Type Conversion
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Here&apos;s the trap every beginner hits: <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">input()</code> always gives you text, even when the user types a number. So <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">&quot;4&quot; + &quot;6&quot;</code> becomes <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">&quot;46&quot;</code>, not <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">10</code>.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-2">
        To fix it, convert the input with <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">int()</code> or <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">float()</code>:
      </p>
      <CB>{`a = int(input("First number: "))
b = int(input("Second number: "))
print("Sum:", a + b)
print("Product:", a * b)`}</CB>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Play with this until taking input feels natural.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        If, Elif and Else Statements
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Right now, the program always does the same thing. Conditions let it make its own choices.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        If it&apos;s raining, say &ldquo;carry an umbrella.&rdquo; If the user types x, multiply; if they type +, add. This is the moment a program starts to feel like it&apos;s thinking for itself.
      </p>
      <CB>{`operation = input("Choose + or x: ")

if operation == "+":
    print(a + b)
elif operation == "x":
    print(a * b)
else:
    print("Unknown operation")`}</CB>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">elif</code> lets you check more than two options without stacking lots of separate <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">if</code> statements.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Project: Build a Simple Calculator
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        You now know how to print, store values, take input and use conditions. That&apos;s enough for your first real project. Don&apos;t wait until you&apos;ve learned all of Python.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-2">Build this: a calculator that</p>
      <ol className="space-y-1.5 text-[0.95rem] leading-[1.8] text-[#374151] mb-4 list-decimal list-inside">
        <li>Takes two numbers from the user</li>
        <li>Asks which operation to use (+, -, *, /)</li>
        <li>Prints the result</li>
      </ol>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Keep it simple and don&apos;t overthink it. This is your first actual Python project.
      </p>

      {/* ── Step 3 ────────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Step 3: Control Flow and Functions
      </h2>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Combining Conditions with Logical Operators
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        With the calculator built, I&apos;d want my programs a little smarter. What if you need to check more than one condition at the same time? For example, carry an umbrella only if it&apos;s raining and windy.
      </p>
      <CB>{`raining = True
windy = True

if raining and windy:
    print("Carry an umbrella")`}</CB>
      <ul className="space-y-1.5 text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span><span><code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">and</code>: both conditions must be true</span></li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span><span><code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">or</code>: at least one must be true</span></li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span><span><code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">not</code>: flips True to False and False to True</span></li>
      </ul>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Loops (for and while)
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        My calculator only runs once. To use it again, I&apos;d have to restart the program. Loops fix that by repeating a block of code.
      </p>
      <ul className="space-y-2 text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span>A <strong>while loop</strong> repeats as long as a condition is true. It&apos;s useful when you don&apos;t know how many times it will run, like &ldquo;keep going until the user quits.&rdquo;</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span>A <strong>for loop</strong> repeats once for each item in a sequence. It&apos;s useful when you know what you&apos;re looping over.</li>
      </ul>
      <CB>{`count = 1
while count <= 3:
    print(count)
    count += 1`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        The range() Function
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">range()</code> gives you a sequence of numbers to loop over. <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">range(5)</code> gives 0 to 4, and <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">range(1, 6)</code> gives 1 to 5.
      </p>
      <CB>{`for i in range(1, 6):
    print(i)`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Break and Continue
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-2">Two small tools that make loops much more useful:</p>
      <ul className="space-y-1.5 text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span><code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">break</code> stops the loop completely.</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span><code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">continue</code> skips the rest of the current round and moves on to the next one.</li>
      </ul>
      <CB>{`while True:
    choice = input("Type q to quit: ")
    if choice == "q":
        break`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Project: Make the Calculator Loop
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Go back to your calculator and wrap it in a loop. It should keep asking for numbers and an operation until the user types something like <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">q</code> to quit.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Functions
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Instead of writing the same code again and again, a function lets you write it once, give it a name, and reuse it whenever you need it.
      </p>
      <CB>{`def add(a, b):
    return a + b

print(add(4, 6))`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Default Arguments
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        You can give a function&apos;s parameter a default value. It&apos;s used when no value is passed in.
      </p>
      <CB>{`def greet(name="friend"):
    print("Hello, " + name)

greet()        # Hello, friend
greet("Sam")   # Hello, Sam`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Project: Add Functions to the Calculator
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Refactor your calculator so add, subtract, multiply and divide each live in their own function. Your main loop becomes shorter and much easier to read.
      </p>

      {/* ── Step 4 ────────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Step 4: Python Data Structures
      </h2>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Lists
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        So far, every variable holds one value. A list stores many values in one place, in order, and you can change it later.
      </p>
      <CB>{`fruits = ["apple", "banana", "mango"]
fruits.append("orange")

for fruit in fruits:
    print(fruit)`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Tuples
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        A tuple is like a list you can&apos;t change after creating it. Use one for values that should stay fixed, like coordinates or the days of the week.
      </p>
      <CB>{`point = (10, 20)`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Working with Strings
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Next, I&apos;d get better at working with text: splitting it apart, joining it together and working with individual characters.
      </p>
      <CB>{`sentence = "learn python today"
words = sentence.split()      # ['learn', 'python', 'today']
print("-".join(words))        # learn-python-today
print(sentence[0])            # l
print(sentence.upper())       # LEARN PYTHON TODAY`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        F-Strings and String Formatting
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        F-strings are the cleanest way to put variables inside text. Add <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">f</code> before the quotes and put variables in curly braces:
      </p>
      <CB>{`name = "Sam"
age = 21
print(f"{name} is {age} years old")`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Dictionaries
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        What if you want to store information with a name attached? Instead of just a phone number, you could store it with the person&apos;s name. That&apos;s what dictionaries do, using key-value pairs.
      </p>
      <CB>{`contacts = {"Alice": "9800000000"}
contacts["Bob"] = "9811111111"
print(contacts["Alice"])`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Sets
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        A set only keeps unique values, so it&apos;s perfect for removing duplicates.
      </p>
      <CB>{`numbers = [1, 2, 2, 3, 3, 3]
unique = set(numbers)   # {1, 2, 3}`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Project: Build a Contact Book
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-2">
        Now you can build something a bit bigger. Make a contact book that lets you:
      </p>
      <ol className="space-y-1.5 text-[0.95rem] leading-[1.8] text-[#374151] mb-4 list-decimal list-inside">
        <li>Add a name and phone number</li>
        <li>Search for a contact</li>
        <li>See all saved contacts</li>
      </ol>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Just like the calculator, use what you already know: input, conditions, loops and a dictionary to store the contacts.
      </p>

      {/* ── Step 5 ────────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Step 5: Intermediate Python Concepts
      </h2>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Installing Python and a Code Editor
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        The online compiler has carried you this far. But to work with files, install packages and build a GUI, you need Python on your own computer.
      </p>
      <ol className="space-y-2 text-[0.95rem] leading-[1.8] text-[#374151] mb-4 list-decimal list-inside">
        <li>Download Python from python.org. On Windows, tick &ldquo;Add Python to PATH&rdquo; during setup.</li>
        <li>Install a code editor. VS Code with the Python extension is a great free choice, and PyCharm Community is a good alternative.</li>
        <li>Open your editor, create a file called <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">hello.py</code>, and run <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">print(&quot;Hello!&quot;)</code> to check everything works.</li>
      </ol>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Python Modules
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        As your projects grow, you&apos;ll realise you don&apos;t have to write everything yourself. Modules are files of ready-made code you can import into your program. Python comes with many built in.
      </p>
      <CB>{`import random
import math

print(random.randint(1, 10))
print(math.sqrt(16))`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Installing Packages with pip
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Beyond the built-in modules, thousands of free packages are available from the internet. You install them with pip, Python&apos;s package installer, from your terminal:
      </p>
      <CB>{`pip install requests`}</CB>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        You&apos;ll use <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">requests</code> in Step 6 to call APIs.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Nested Loops
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        A nested loop is a loop inside another loop. It&apos;s handy for grids, tables, or comparing every item in one group with every item in another.
      </p>
      <CB>{`for row in range(1, 4):
    for col in range(1, 4):
        print(row * col, end=" ")
    print()`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        List Comprehensions
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        A list comprehension is a shorter way to build a list without writing a full loop.
      </p>
      <CB>{`# The long way
squares = []
for n in range(1, 6):
    squares.append(n * n)

# With a list comprehension
squares = [n * n for n in range(1, 6)]`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Lambda Functions
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        A lambda is a small, one-line function without a name. It&apos;s useful when you need a quick function only once, such as when sorting.
      </p>
      <CB>{`square = lambda x: x * x
print(square(5))   # 25

names = ["Charlie", "al", "Bob"]
names.sort(key=lambda name: len(name))`}</CB>

      {/* ── Step 6 ────────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Step 6: Working with APIs
      </h2>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        What Is an API?
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        So far, every piece of data has come from you. An API (Application Programming Interface) lets your program request data from other services on the internet, such as the weather, currency rates or a random joke.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Think of it like a waiter: your program places an order (a request), and the API brings back what you asked for (a response).
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Working with JSON Data
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Most APIs send their data back as JSON. It looks almost exactly like a Python dictionary, so everything you learned in Step 4 applies here.
      </p>
      <CB>{`{"setup": "Why do programmers prefer dark mode?", "punchline": "Because light attracts bugs."}`}</CB>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        The <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">requests</code> library turns JSON into a dictionary for you with <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">.json()</code>.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Project: Fetch Data from an API
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Pick something simple, like a random joke or weather API, and get your program to fetch the data and print it:
      </p>
      <CB>{`import requests

response = requests.get("https://official-joke-api.appspot.com/random_joke")
joke = response.json()

print(joke["setup"])
print(joke["punchline"])`}</CB>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Want to go further? Add something live to your contact book, like the current time in each contact&apos;s city.
      </p>

      {/* ── Step 7 ────────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Step 7: Object-Oriented Programming
      </h2>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Classes and Objects
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        As programs get bigger, you need a better way to keep related data and functions together. That&apos;s what classes are for.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        A class is a blueprint, and objects are the actual things you create from it. For example, a Contact class can be used to create many different contacts:
      </p>
      <CB>{`class Contact:
    def __init__(self, name, phone):
        self.name = name
        self.phone = phone

    def show(self):
        print(f"{self.name}: {self.phone}")

alice = Contact("Alice", "9800000000")
alice.show()`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Inheritance
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Inheritance lets one class reuse the features of another instead of writing the same code again. The new class gets everything from the parent and can add its own extras.
      </p>
      <CB>{`class WorkContact(Contact):
    def __init__(self, name, phone, company):
        super().__init__(name, phone)
        self.company = company`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Project: Rebuild the Contact Book with Classes
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Rebuild your contact book so that each contact is its own object with a name and phone number. You&apos;ll see how much cleaner the code gets.
      </p>

      {/* ── Step 8 ────────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Step 8: Writing Real-World Programs
      </h2>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Error Handling with Try and Except
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Things will go wrong in your programs, and that&apos;s completely normal. What happens if someone types letters instead of numbers into your calculator? Right now, it crashes.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        With <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">try</code> and <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">except</code>, you can catch the error and keep the program running:
      </p>
      <CB>{`try:
    number = int(input("Enter a number: "))
except ValueError:
    print("That's not a number. Try again.")`}</CB>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Go back and add this to your calculator, and handle division by zero too.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Reading and Writing Files
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Right now, your programs forget everything when they stop. Files fix that. Save your contacts to a file, and they&apos;ll still be there the next time you open the contact book.
      </p>
      <CB>{`# Write to a file
with open("contacts.txt", "a") as file:
    file.write("Alice,9800000000\\n")

# Read it back
with open("contacts.txt", "r") as file:
    for line in file:
        print(line.strip())`}</CB>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        From here, learn how to work with files and folders from your code using the built-in <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">os</code> and <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">pathlib</code> modules.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Making Your Own Modules
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Just as you&apos;ve been importing other people&apos;s code, you can turn your own code into modules. Put your calculator functions in <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">calculator.py</code>, and in any other file in the same folder you can write:
      </p>
      <CB>{`from calculator import add

print(add(2, 3))`}</CB>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Building a GUI in Python
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Now give your program a real face: buttons, input boxes and windows instead of a plain console. Python&apos;s built-in Tkinter library is the easiest place to start.
      </p>
      <CB>{`import tkinter as tk

window = tk.Tk()
window.title("My App")
tk.Label(window, text="Hello from Python!").pack()
tk.Button(window, text="Close", command=window.destroy).pack()
window.mainloop()`}</CB>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Then rebuild your calculator or contact book with a GUI and see how it changes.
      </p>

      {/* ── Step 9 ────────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Step 9: Build Your Own Projects
      </h2>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Final Project: Build Something You Care About
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Now stop learning in little pieces. Pick one project you genuinely care about and build it from start to finish, using everything you&apos;ve learned: variables, loops, functions, data structures, APIs, classes, error handling, files and maybe even a GUI.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-2">A few ideas:</p>
      <ul className="space-y-1.5 text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span>An expense tracker that saves your spending to a file</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span>A weather app with a GUI</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span>A quiz game that pulls its questions from an API</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold shrink-0">•</span>A to-do list app with categories and due dates</li>
      </ul>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        While building it, you&apos;ll run into things you haven&apos;t learned yet. That&apos;s the point. You don&apos;t need to know everything before you start, because the project teaches you as you go.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        This project becomes your first portfolio piece. More importantly, it proves to you that you actually know how to use Python.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Build Portfolio Projects
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        After that, pick a few more projects that would look good in a portfolio and build them. Each one will push you into topics this roadmap didn&apos;t cover, and that&apos;s exactly how you keep growing.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Learn Git and GitHub
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Finally, learn Git to track changes in your code, and put your projects on GitHub. It keeps your work safe, lets you undo mistakes, and gives employers or clients a place to see what you&apos;ve built.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        At this point, you&apos;re no longer just following tutorials. You&apos;re learning by building.
      </p>

      {/* ── FAQs ──────────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        FAQs
      </h2>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        How long does it take to learn Python?
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        With about an hour of practice a day, most beginners get through the basics (Steps 1 to 4) in 1 to 2 months, and through the full roadmap in around 4 to 6 months. It depends on how much you practise, not how many videos you watch.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Do I need to install Python to start?
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        No. You can start with a free online compiler and install Python later, once you need files, packages or a GUI (Step 5).
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        Is Python good for complete beginners?
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Yes. Python&apos;s syntax is clean and reads almost like English, so you can focus on learning how to think like a programmer instead of fighting the language.
      </p>

      <h3 className="text-[1.1rem] font-extrabold text-[#0f172a] mt-8 mb-3">
        What should I build after learning the basics?
      </h3>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        Start small with a calculator, then a contact book, then something that uses an API. After that, build a project you genuinely care about. That&apos;s what keeps you motivated.
      </p>

      {/* ── Conclusion ────────────────────────────── */}
      <h2 className="text-2xl font-black text-[#0f172a] mt-12 mb-4 leading-tight">
        Conclusion
      </h2>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-4">
        You don&apos;t learn Python by watching endless tutorials or memorising syntax. You learn it by knowing why you&apos;re learning, picking up one concept at a time, and building small projects as soon as you can.
      </p>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-10">
        Start with <code className="bg-[#f1f5f9] text-emerald-700 font-mono text-[0.85em] px-1.5 py-0.5 rounded">print()</code>, build a calculator, grow it into a contact book, and keep going until you&apos;re building things you care about. Pick Step 1 today and write your first line of code.
      </p>

      <div className="h-px bg-[#e5e7eb] mb-10" />
    </article>
  );
}
