import { existsSync, statSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

export interface GapInput {
  event: { type: string; [k: string]: unknown }
  directory: string
  client: unknown
}

const FRESH_PROJECT_HINT = [
  "[gap-detector] This looks like a fresh template. No source code, no design docs.",
  '[gap-detector] Run /start for guided onboarding, or jump to /brainstorm if you have an idea.',
]

const MISSING_FRAMEWORK_HINT = [
  "[gap-detector] No framework detected in opencode.json agent registry.",
  '[gap-detector] Run /setup-framework react|vue|angular|svelte to opt in to framework specialists.',
]

const MISSING_DESIGN_HINT = [
  "[gap-detector] Source code exists but no FDSDs found under design/fdsd/.",
  '[gap-detector] Run /design-system <feature> to author one before further implementation.',
]

const MISSING_TOKENS_HINT = [
  "[gap-detector] Implementation exists but no design tokens found under design/tokens/.",
  "[gap-detector] Without tokens, hardcoded values will leak into the UI. Author them in design/tokens/ before adding components.",
]

export async function detectGaps({ directory }: GapInput): Promise<void> {
  const hints: string[] = []

  const srcExists = hasAnyFile(`${directory}/src`)
  const fdsdExists = hasAnyFile(`${directory}/design/fdsd`)
  const tokensExist = hasAnyFile(`${directory}/design/tokens`)
  const agentsExist = hasAnyFile(`${directory}/.opencode/agents`)

  if (!srcExists && !fdsdExists) {
    hints.push(...FRESH_PROJECT_HINT)
  } else if (srcExists && !fdsdExists) {
    hints.push(...MISSING_DESIGN_HINT)
  }

  if (srcExists && !tokensExist) {
    hints.push(...MISSING_TOKENS_HINT)
  }

  if (!agentsExist) {
    hints.push("[gap-detector] No agents in .opencode/agents/ — studio is empty.")
  }

  const frameworkConfigured = isFrameworkConfigured(directory)
  if (!frameworkConfigured) {
    hints.push(...MISSING_FRAMEWORK_HINT)
  }

  if (hints.length === 0) return
  for (const h of hints) console.log(h)
}

function hasAnyFile(dir: string): boolean {
  try {
    if (!existsSync(dir)) return false
    const stat = statSync(dir)
    if (!stat.isDirectory()) return false
    const stack: string[] = [dir]
    let count = 0
    while (stack.length && count < 20) {
      const cur = stack.pop()!
      const entries = readdirSync(cur, { withFileTypes: true })
      for (const e of entries) {
        if (e.isFile()) return true
        if (e.isDirectory()) stack.push(join(cur, e.name))
      }
      count++
    }
    return false
  } catch {
    return false
  }
}

function isFrameworkConfigured(directory: string): boolean {
  const configPath = join(directory, "opencode.json")
  if (!existsSync(configPath)) return false
  try {
    const raw = readFileSync(configPath, "utf8")
    const cfg = JSON.parse(raw) as {
      agent?: Record<string, unknown>
    }
    const agents = cfg.agent ?? {}
    return Object.keys(agents).some((k) => k.startsWith("react-") || k.startsWith("vue-") || k.startsWith("angular-") || k.startsWith("svelte-"))
  } catch {
    return false
  }
}
