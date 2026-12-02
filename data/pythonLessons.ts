import type { ContentMeta } from "@/lib/contentRegistry";
import userPythonLessonsJson from "./userPythonLessons.json";

const userPythonLessons = userPythonLessonsJson as ContentMeta[];

export const pythonLessons: ContentMeta[] = [
  {
    slug: "printing",
    title: "Python print() Function: How to Print in Python (Beginner's Guide)",
    navTitle: "Python print()",
    description: "Learn how to print numbers, text, calculations and quotation marks in Python. Understand why 5 and \"5\" are different and how to fix the most common print errors.",
    readTime: "10 min read",
    difficulty: "Beginner",
  },
  {
    slug: "data-types",
    title: "Python Data Types Explained for Beginners",
    navTitle: "Python Data Types",
    description: "Learn Python's four basic data types: integers, floats, strings and booleans. Understand what makes each one different and how to check a value's type with type().",
    readTime: "8 min read",
    difficulty: "Beginner",
  },
  ...userPythonLessons,
];
