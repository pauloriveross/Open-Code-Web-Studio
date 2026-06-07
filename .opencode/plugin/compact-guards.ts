import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { join } from "node:path"

export interface CompactingInput {
  [k: string]: unknown
}

export interface ChatSystemOutput {
  system: string[]
}

export async function compactGuards(input: CompactingInput, directory: string): Promise<void> {
  console.log("[compact-guards] session compacting — preserving state")

  const activePath = join(directory, "production", "active.md")
  const stagePath = join(directory, "production", "stage.txt")
  const reviewPath = join(directory, "production", "review-mode.txt")

  const sections: string[] = []
  if (existsSync(stagePath)) sections.push(`Stage: ${readFileSync(stagePath, "utf8").trim()}`)
  if (existsSync(reviewPath)) sections.push(`Review mode: ${readFileSync(reviewPath, "utf8").trim()}`)

  if (sections.length > 0) {
    const note = `\n\n<!-- compact-guards: state at compaction -->\n${sections.join("\n")}\n`
    try {
      mkdirSync(join(directory, "production"), { recursive: true })
      writeFileSync(activePath, note, "utf8")
    } catch {
      // best-effort
    }
  }
}

export async function postCompact(output: ChatSystemOutput): Promise<void> {
  output.system.push(
    "\n\n[compact-guards] Session was compacted. Read production/active.md for preserved state, then re-state the current goal before continuing.\n",
  )
}
