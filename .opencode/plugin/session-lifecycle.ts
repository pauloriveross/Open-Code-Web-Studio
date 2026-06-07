import { spawn } from "node:child_process"

export interface SessionEvent {
  event: { type: string; [k: string]: unknown }
  directory: string
}

export async function onSessionStart({ event, directory }: SessionEvent): Promise<void> {
  console.log("[session-lifecycle] session starting — orientation:")
  await runQuick("git", ["status", "--short", "--branch"], directory)
  await runQuick("git", ["log", "--oneline", "-5"], directory)
}

export async function onSessionStop({ event, directory }: SessionEvent): Promise<void> {
  console.log("[session-lifecycle] session ending — archiving active.md and recording activity")
  await archiveActive(directory)
  await runQuick("git", ["log", "--oneline", "-5", "--since=2.hours.ago"], directory)
}

export async function onNotification({ event, directory }: SessionEvent): Promise<void> {
  const message = (event as { message?: string }).message
  if (message) {
    console.log(`[session-lifecycle] notification: ${message}`)
  }
}

async function archiveActive(directory: string): Promise<void> {
  const activePath = `${directory}/production/active.md`
  const stamp = new Date().toISOString().replace(/[:.]/g, "-")
  const archivePath = `${directory}/production/session-state/active-${stamp}.md`
  await runQuick("mkdir", ["-p", `${directory}/production/session-state`], directory)
  await runQuick("mv", [activePath, archivePath], directory).catch(() => {
    // active.md may not exist — that's fine
  })
}

function runQuick(cmd: string, args: string[], cwd: string): Promise<void> {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { cwd, stdio: "ignore" })
    const timer = setTimeout(() => {
      child.kill()
      resolve()
    }, 4000)
    child.on("exit", () => {
      clearTimeout(timer)
      resolve()
    })
    child.on("error", () => {
      clearTimeout(timer)
      resolve()
    })
  })
}
