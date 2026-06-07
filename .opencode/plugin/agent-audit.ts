import { appendFileSync, mkdirSync, existsSync } from "node:fs"
import { join } from "node:path"

export interface SubagentEvent {
  event: { type: string; agent?: string; [k: string]: unknown }
  directory: string
}

const AUDIT_DIR = ".opencode/state"
const AUDIT_FILE = "agent-audit.log"

export async function onSubagentStart({ event, directory }: SubagentEvent): Promise<void> {
  const dir = join(directory, AUDIT_DIR)
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
  const line = `${new Date().toISOString()}\tSTART\t${(event as { agent?: string }).agent ?? "<unknown>"}\n`
  appendFileSync(join(dir, AUDIT_FILE), line, "utf8")
}

export async function onSubagentStop({ event, directory }: SubagentEvent): Promise<void> {
  const dir = join(directory, AUDIT_DIR)
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
  const line = `${new Date().toISOString()}\tSTOP\t${(event as { agent?: string }).agent ?? "<unknown>"}\n`
  appendFileSync(join(dir, AUDIT_FILE), line, "utf8")
}
