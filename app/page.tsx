import { Header } from "@/components/header";
import { Obfuscator } from "@/components/obfuscator";
import { HowItWorks } from "@/components/how-it-works";
import { Shield } from "lucide-react";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <Obfuscator />
      </main>
      <HowItWorks />
      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4 text-primary" />
            <span>HTMLShield</span>
          </div>
          <p className="text-xs text-muted-foreground/60">
            Client-rendered obfuscation. Your code never leaves the server
            response.
          </p>
        </div>
      </footer>
    </div>
  );
}
