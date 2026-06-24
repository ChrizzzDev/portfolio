"use client";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { materialDark, materialLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface MdxCodeBlockProps {
  cleanCode: string;
  language: string;
}

export function MdxCodeBlock({ cleanCode, language }: MdxCodeBlockProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <pre className="p-4 font-mono text-sm bg-neutral-950 text-neutral-200 rounded-xl">
        <code>{cleanCode}</code>
      </pre>
    );
  }

  const currentStyle = resolvedTheme === "dark" ? materialDark : materialLight;

  return (
    <SyntaxHighlighter
      PreTag="pre"
      children={cleanCode}
      language={language}
      style={currentStyle}
      customStyle={{
        margin: 0,
        borderRadius: 0,
        fontSize: "0.875rem",
      }}
    />
  );
}