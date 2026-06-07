import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { join } from "node:path"

export interface StudioEventInput {
  type: string
  event: { type: string; [k: string]: unknown }
  directory: string
}

export async function onStudioEvent({ type, directory }: StudioEventInput): Promise<void> {
  if (type !== "session_start") return

  const state = readStudioState(directory)
  const lines: string[] = []
  lines.push(`# OpenCode Web Studio — session opened at ${new Date().toISOString()}`)
  lines.push("")
  lines.push("## Current state")
  if (state.stage) lines.push(`- Stage: \`${state.stage}\``)
  if (state.reviewMode) lines.push(`- Review mode: \`${state.reviewMode}\``)
  if (state.framework) lines.push(`- Active framework set: \`${state.framework}\``)
  else lines.push("- No framework set — run `/setup-framework` to opt in to specialists.")
  lines.push("")
  lines.push("Reminder: review `AGENTS.md` for the collaboration protocol before issuing complex requests.")
  lines.push("")

  try {
    mkdirSync(join(directory, "production"), { recursive: true })
    writeFileSync(join(directory, "production", "active.md"), lines.join("\n"), "utf8")
  } catch {
    // best-effort
  }

  console.log("[studio-coordinator] session start summary:")
  for (const l of lines) console.log(`  ${l}`)
}

function readStudioState(directory: string): { stage: string | null; reviewMode: string | null; framework: string | null } {
  const stage = readIfExists(join(directory, "production", "stage.txt"))
  const reviewMode = readIfExists(join(directory, "production", "review-mode.txt"))
  const framework = detectFramework(directory)
  return { stage, reviewMode, framework }
}

function readIfExists(p: string): string | null {
  if (!existsSync(p)) return null
  try {
    return readFileSync(p, "utf8").trim() || null
  } catch {
    return null
  }
}

function detectFramework(directory: string): string | null {
  const configPath = join(directory, "opencode.json")
  if (!existsSync(configPath)) return null
  try {
    const cfg = JSON.parse(readFileSync(configPath, "utf8")) as { agent?: Record<string, string> }
    const agents = Object.keys(cfg.agent ?? {})
    const has = (prefix: string) => agents.some((a) => a.startsWith(prefix))
    if (has("react-")) return "react"
    if (has("vue-")) return "vue"
    if (has("angular-")) return "angular"
    if (has("svelte-")) return "svelte"
    return null
  } catch {
    return null
  }
}
