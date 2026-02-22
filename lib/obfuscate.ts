export type ObfuscationMethod =
  | "unicode-escape"
  | "base64-eval"
  | "char-code"
  | "hex-entities"
  | "percent-encode"
  | "reverse-decode";

export interface ObfuscationOptions {
  method: ObfuscationMethod;
  disableRightClick: boolean;
  disableViewSource: boolean;
  disableSelection: boolean;
  disableDevTools: boolean;
}

function toUnicodeEscape(html: string): string {
  const encoded = Array.from(html)
    .map((char) => {
      const code = char.charCodeAt(0);
      if (code > 127 || /[<>"'&/\\]/.test(char)) {
        return `\\u${code.toString(16).padStart(4, "0")}`;
      }
      return char;
    })
    .join("");

  return wrapInDocWrite(
    `var _0x=[${JSON.stringify(encoded)}];document.write(decodeURIComponent(escape(_0x[0])));`
  );
}

function toBase64Eval(html: string): string {
  const encoded = Buffer.from(html, "utf-8").toString("base64");
  return wrapInDocWrite(
    `var _0xb="${encoded}";document.write(atob(_0xb));`
  );
}

function toCharCode(html: string): string {
  const codes = Array.from(html).map((c) => c.charCodeAt(0));
  return wrapInDocWrite(
    `var _0xc=[${codes.join(",")}];document.write(String.fromCharCode.apply(null,_0xc));`
  );
}

function toHexEntities(html: string): string {
  const encoded = Array.from(html)
    .map((char) => `&#x${char.charCodeAt(0).toString(16)};`)
    .join("");
  return `<!-- Protected by HTMLShield -->\n${encoded}`;
}

function toPercentEncode(html: string): string {
  const encoded = Array.from(html)
    .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`)
    .join("");
  return wrapInDocWrite(
    `document.write(decodeURIComponent("${encoded}"));`
  );
}

function toReverseDecode(html: string): string {
  const reversed = html.split("").reverse().join("");
  const encoded = Buffer.from(reversed, "utf-8").toString("base64");
  return wrapInDocWrite(
    `var _0xr="${encoded}";document.write(atob(_0xr).split("").reverse().join(""));`
  );
}

function wrapInDocWrite(script: string): string {
  return `<script type="text/javascript">//<![CDATA[\n${script}\n//]]></script>`;
}

function getProtectionScripts(options: ObfuscationOptions): string {
  const scripts: string[] = [];

  if (options.disableRightClick) {
    scripts.push(
      `document.addEventListener("contextmenu",function(e){e.preventDefault();return false;});`
    );
  }

  if (options.disableSelection) {
    scripts.push(
      `document.addEventListener("selectstart",function(e){e.preventDefault();return false;});`,
      `document.addEventListener("copy",function(e){e.preventDefault();return false;});`
    );
  }

  if (options.disableViewSource) {
    scripts.push(
      `document.addEventListener("keydown",function(e){if(e.ctrlKey&&e.key==="u"){e.preventDefault();return false;}});`
    );
  }

  if (options.disableDevTools) {
    scripts.push(
      `document.addEventListener("keydown",function(e){if(e.key==="F12"||(e.ctrlKey&&e.shiftKey&&(e.key==="I"||e.key==="J"||e.key==="C"))){e.preventDefault();return false;}});`
    );
  }

  if (scripts.length === 0) return "";

  return `\n<script type="text/javascript">//<![CDATA[\n${scripts.join("\n")}\n//]]></script>`;
}

export function obfuscateHTML(
  html: string,
  options: ObfuscationOptions
): string {
  let result: string;

  switch (options.method) {
    case "unicode-escape":
      result = toUnicodeEscape(html);
      break;
    case "base64-eval":
      result = toBase64Eval(html);
      break;
    case "char-code":
      result = toCharCode(html);
      break;
    case "hex-entities":
      result = toHexEntities(html);
      break;
    case "percent-encode":
      result = toPercentEncode(html);
      break;
    case "reverse-decode":
      result = toReverseDecode(html);
      break;
    default:
      result = html;
  }

  const protectionScripts = getProtectionScripts(options);

  return `<!-- Obfuscated with HTMLShield -->\n${result}${protectionScripts}`;
}

export const METHOD_INFO: Record<
  ObfuscationMethod,
  { label: string; description: string }
> = {
  "unicode-escape": {
    label: "Unicode Escape",
    description: "Converts characters to Unicode escape sequences then writes via JS",
  },
  "base64-eval": {
    label: "Base64 Encode",
    description: "Encodes the entire HTML as Base64 and decodes at runtime",
  },
  "char-code": {
    label: "CharCode Array",
    description: "Converts to an array of character codes reconstructed in the browser",
  },
  "hex-entities": {
    label: "Hex Entities",
    description: "Replaces every character with its hexadecimal HTML entity",
  },
  "percent-encode": {
    label: "Percent Encode",
    description: "Percent-encodes every character and decodes with decodeURIComponent",
  },
  "reverse-decode": {
    label: "Reverse + Base64",
    description: "Reverses the string, Base64 encodes it, then reverses back at runtime",
  },
};
