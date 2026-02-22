"use client";

import { Code, Shuffle, Lock, Download } from "lucide-react";

const STEPS = [
  {
    icon: Code,
    title: "Paste Your HTML",
    description:
      "Enter the HTML code you want to protect into the editor. Supports any valid HTML content.",
  },
  {
    icon: Shuffle,
    title: "Choose Method",
    description:
      "Select from 6 different obfuscation algorithms. Each transforms your code in a unique way.",
  },
  {
    icon: Lock,
    title: "Add Protection",
    description:
      "Enable optional layers like right-click blocking, view-source prevention, and DevTools interception.",
  },
  {
    icon: Download,
    title: "Get Protected Code",
    description:
      "Copy the obfuscated output. It renders identically in browsers but resists casual inspection.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground">
            How It Works
          </h2>
          <p className="mt-2 text-muted-foreground">
            Four simple steps to protect your HTML source code
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-secondary font-mono text-xs font-bold text-secondary-foreground">
                  {i + 1}
                </div>
                <h3 className="mb-1 text-sm font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
