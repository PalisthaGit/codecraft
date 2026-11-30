import type { ContentMeta } from "@/lib/contentRegistry";
import userPythonLessonsJson from "./userPythonLessons.json";

const userPythonLessons = userPythonLessonsJson as ContentMeta[];

export const pythonLessons: ContentMeta[] = [
  {
    slug: "printing",
    title: "Printing & Output",
    description: "Learn how to print numbers, text, and calculations to the screen using Python's print() function.",
    readTime: "7 min read",
    difficulty: "Beginner",
  },
  ...userPythonLessons,
];
