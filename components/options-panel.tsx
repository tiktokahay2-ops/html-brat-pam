"use client";

import {
  type ObfuscationMethod,
  type ObfuscationOptions,
  METHOD_INFO,
} from "@/lib/obfuscate";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MousePointerOff,
  EyeOff,
  Ban,
  Bug,
} from "lucide-react";

interface OptionsPanelProps {
  options: ObfuscationOptions;
  onChange: (options: ObfuscationOptions) => void;
}

const METHODS = Object.entries(METHOD_INFO) as [
  ObfuscationMethod,
  { label: string; description: string }
][];

const PROTECTIONS = [
  {
    key: "disableRightClick" as const,
    label: "Disable Right-Click",
    description: "Prevents context menu from opening",
    icon: MousePointerOff,
  },
  {
    key: "disableViewSource" as const,
    label: "Block View Source",
    description: "Intercepts Ctrl+U shortcut",
    icon: EyeOff,
  },
  {
    key: "disableSelection" as const,
    label: "Disable Select & Copy",
    description: "Prevents text selection and copy",
    icon: Ban,
  },
  {
    key: "disableDevTools" as const,
    label: "Block DevTools",
    description: "Intercepts F12 and Ctrl+Shift+I",
    icon: Bug,
  },
];

export function OptionsPanel({ options, onChange }: OptionsPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Obfuscation Method
        </Label>
        <Select
          value={options.method}
          onValueChange={(value: ObfuscationMethod) =>
            onChange({ ...options, method: value })
          }
        >
          <SelectTrigger className="h-11 bg-card text-foreground">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {METHODS.map(([key, info]) => (
              <SelectItem key={key} value={key}>
                <div className="flex flex-col">
                  <span className="font-medium">{info.label}</span>
                  <span className="text-xs text-muted-foreground">
                    {info.description}
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-3">
        <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Protection Layers
        </Label>
        <div className="flex flex-col gap-2">
          {PROTECTIONS.map((protection) => {
            const Icon = protection.icon;
            return (
              <div
                key={protection.key}
                className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {protection.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {protection.description}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={options[protection.key]}
                  onCheckedChange={(checked) =>
                    onChange({ ...options, [protection.key]: checked })
                  }
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
