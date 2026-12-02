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
  ...userPythonLessons,
];
