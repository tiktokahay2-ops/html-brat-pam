"use client";

import { useRef, useCallback } from "react";
import { Clipboard, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  label: string;
  lineCount: number;
}

export function CodeEditor({
  value,
  onChange,
  placeholder,
  readOnly = false,
  label,
  lineCount,
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleCopy = useCallback(async () => {
    if (value) {
      await navigator.clipboard.writeText(value);
    }
  }, [value]);

  const handleClear = useCallback(() => {
    onChange("");
    textareaRef.current?.focus();
  }, [onChange]);

  const lines = Math.max(lineCount, 1);

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <div className="flex items-center gap-1">
          {value && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className="h-7 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground"
            >
              <Clipboard className="h-3.5 w-3.5" />
              Copy
            </Button>
          )}
          {!readOnly && value && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClear}
              className="h-7 gap-1.5 px-2 text-xs text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </Button>
          )}
        </div>
      </div>
      <div className="relative flex flex-1">
        <div
          className="flex flex-col items-end border-r border-border bg-muted/30 px-3 py-3 select-none"
          aria-hidden="true"
        >
          {Array.from({ length: lines }, (_, i) => (
            <span
              key={i}
              className="font-mono text-xs leading-6 text-muted-foreground/50"
            >
              {i + 1}
            </span>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          readOnly={readOnly}
          placeholder={placeholder}
          spellCheck={false}
          className="flex-1 resize-none bg-transparent px-4 py-3 font-mono text-sm leading-6 text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
          style={{ minHeight: `${Math.max(lines, 8) * 24 + 24}px` }}
        />
      </div>
      <div className="flex items-center justify-between border-t border-border px-4 py-1.5">
        <span className="text-xs text-muted-foreground/60">
          {lines} {lines === 1 ? "line" : "lines"}
        </span>
        <span className="text-xs text-muted-foreground/60">
          {new TextEncoder().encode(value).length.toLocaleString()} bytes
        </span>
      </div>
    </div>
  );
}
