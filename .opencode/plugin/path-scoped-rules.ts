import { readFileSync, existsSync } from "node:fs"
import { join } from "node:path"
import type { Model } from "@opencode-ai/sdk"

export interface ChatTransformInput {
  sessionID?: string
  model: Model
}

export interface ChatTransformOutput {
  system: string[]
}

interface RuleEntry {
  pattern: RegExp
  file: string
  description: string
}

const RULES: RuleEntry[] = [
  { pattern: /(^|\/)src\/components\//, file: "components.md", description: "Component standards" },
  { pattern: /(^|\/)src\/ui\//, file: "ui-primitives.md", description: "UI primitive standards" },
  { pattern: /(^|\/)src\/core\//, file: "core.md", description: "Core (framework-agnostic) standards" },
  { pattern: /(^|\/)src\/state\//, file: "state.md", description: "State management standards" },
  { pattern: /(^|\/)(src\/(api|data)\/|src\/.*\/api\/)/, file: "data-layer.md", description: "Data layer standards" },
  { pattern: /(^|\/)src\/routing\//, file: "routing.md", description: "Routing standards" },
  { pattern: /(^|\/)src\/styles\//, file: "styling.md", description: "Styling standards" },
  { pattern: /(^|\/)design\/fdsd\//, file: "fdsd-format.md", description: "FDSD format standards" },
  { pattern: /\.(test|spec)\.(t|j)sx?$/, file: "testing.md", description: "Testing standards" },
  { pattern: /(^|\/)prototypes\//, file: "prototypes.md", description: "Prototype standards" },
  { pattern: /(^|\/)(i18n|locales|src\/locales)\//, file: "i18n.md", description: "i18n standards" },
  { pattern: /(^|\/)design\/tokens\//, file: "design-tokens.md", description: "Design token standards" },
]

export async function injectPathScopedRules(
  _input: ChatTransformInput,
  output: ChatTransformOutput,
  directory: string,
): Promise<void> {
  const path = activePath
  if (!path) return

  const matched = new Map<string, RuleEntry>()
  for (const r of RULES) {
    if (r.pattern.test(path)) matched.set(r.file, r)
  }

  if (matched.size === 0) return

  const sections: string[] = []
  for (const [file, entry] of matched) {
    const rulePath = join(directory, "docs", "rules", file)
    if (!existsSync(rulePath)) continue
    try {
      const body = readFileSync(rulePath, "utf8")
      sections.push(`### ${entry.description} (\`docs/rules/${file}\`)\n\n${body}`)
    } catch {
      // skip unreadable rules
    }
  }

  if (sections.length === 0) return

  const block =
    "\n\n# Path-Scoped Rules (auto-injected)\n\n" +
    "The following standards apply to the file you are currently editing. " +
    "Follow them strictly. They override generic guidance.\n\n" +
    sections.join("\n\n---\n\n") +
    "\n"

  output.system.push(block)
}

let activePath: string | null = null

export function setActiveEditPath(p: string | null): void {
  activePath = p
}
