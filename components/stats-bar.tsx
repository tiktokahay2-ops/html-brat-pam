"use client";

import { FileText, FileCode, TrendingUp } from "lucide-react";

interface StatsBarProps {
  originalSize: number;
  obfuscatedSize: number;
}

export function StatsBar({ originalSize, obfuscatedSize }: StatsBarProps) {
  const ratio =
    originalSize > 0
      ? ((obfuscatedSize / originalSize) * 100).toFixed(1)
      : "0";

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
        <FileText className="h-4 w-4 text-muted-foreground" />
        <div>
          <p className="text-xs text-muted-foreground">Original</p>
          <p className="font-mono text-sm font-semibold text-foreground">
            {formatBytes(originalSize)}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
        <FileCode className="h-4 w-4 text-primary" />
        <div>
          <p className="text-xs text-muted-foreground">Obfuscated</p>
          <p className="font-mono text-sm font-semibold text-primary">
            {formatBytes(obfuscatedSize)}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
        <TrendingUp className="h-4 w-4 text-muted-foreground" />
        <div>
          <p className="text-xs text-muted-foreground">Size Ratio</p>
          <p className="font-mono text-sm font-semibold text-foreground">
            {ratio}%
          </p>
        </div>
      </div>
    </div>
  );
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}
