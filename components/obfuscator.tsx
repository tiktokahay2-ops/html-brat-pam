"use client";

import { useState, useCallback, useMemo } from "react";
import { Shield, Loader2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeEditor } from "@/components/code-editor";
import { OptionsPanel } from "@/components/options-panel";
import { StatsBar } from "@/components/stats-bar";
import type { ObfuscationOptions } from "@/lib/obfuscate";

const DEFAULT_OPTIONS: ObfuscationOptions = {
  method: "base64-eval",
  disableRightClick: false,
  disableViewSource: false,
  disableSelection: false,
  disableDevTools: false,
};

export function Obfuscator() {
  const [inputHTML, setInputHTML] = useState("");
  const [outputHTML, setOutputHTML] = useState("");
  const [options, setOptions] = useState<ObfuscationOptions>(DEFAULT_OPTIONS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [obfuscatedSize, setObfuscatedSize] = useState(0);

  const inputLineCount = useMemo(
    () => (inputHTML ? inputHTML.split("\n").length : 1),
    [inputHTML]
  );
  const outputLineCount = useMemo(
    () => (outputHTML ? outputHTML.split("\n").length : 1),
    [outputHTML]
  );

  const handleObfuscate = useCallback(async () => {
    if (!inputHTML.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/obfuscate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ html: inputHTML, options }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Obfuscation failed");
      }

      const data = await res.json();
      setOutputHTML(data.obfuscated);
      setOriginalSize(data.originalSize);
      setObfuscatedSize(data.obfuscatedSize);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }, [inputHTML, options]);

  const handleDownload = useCallback(() => {
    if (!outputHTML) return;
    const blob = new Blob([outputHTML], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "obfuscated.html";
    a.click();
    URL.revokeObjectURL(url);
  }, [outputHTML]);

  return (
    <div className="flex flex-col gap-8">
      {/* Hero */}
      <div className="text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Protect Your HTML Source Code
        </h2>
        <p className="mt-3 text-pretty text-muted-foreground md:text-lg">
          Obfuscate your HTML to make it unreadable while keeping it fully
          functional in the browser.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-4">
          <CodeEditor
            value={inputHTML}
            onChange={setInputHTML}
            placeholder={"<!-- Paste your HTML here -->\n<div>\n  <h1>Hello World</h1>\n  <p>This is my secret page</p>\n</div>"}
            label="Input HTML"
            lineCount={inputLineCount}
          />

          <div className="flex items-center gap-3">
            <Button
              onClick={handleObfuscate}
              disabled={!inputHTML.trim() || isLoading}
              className="h-11 gap-2 bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Shield className="h-4 w-4" />
              )}
              {isLoading ? "Obfuscating..." : "Obfuscate"}
            </Button>
            {outputHTML && (
              <Button
                variant="outline"
                onClick={handleDownload}
                className="h-11 gap-2"
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
            )}
          </div>

          {error && (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}

          {outputHTML && (
            <>
              <StatsBar
                originalSize={originalSize}
                obfuscatedSize={obfuscatedSize}
              />
              <CodeEditor
                value={outputHTML}
                onChange={() => {}}
                readOnly
                label="Obfuscated Output"
                lineCount={outputLineCount}
              />
            </>
          )}
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Settings
            </h3>
            <OptionsPanel options={options} onChange={setOptions} />
          </div>
        </aside>
      </div>
    </div>
  );
}
