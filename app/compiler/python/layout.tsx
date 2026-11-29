import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Python Compiler | CodingBanana",
  description:
    "Write and run Python code directly in your browser with the CodingBanana Python compiler. No install needed — powered by Skulpt.",
};

export default function PythonCompilerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
