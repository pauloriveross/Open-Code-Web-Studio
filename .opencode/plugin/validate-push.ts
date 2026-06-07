const PROTECTED_BRANCHES = ["main", "master", "release", "production", "prod"]

export interface BashArgs {
  command?: string
}

export async function validatePush(args: BashArgs): Promise<void> {
  const cmd = (args.command ?? "").trim()
  if (!cmd.startsWith("git push")) return

  if (/--force|-f\b/.test(cmd) && !/--force-with-lease/.test(cmd)) {
    throw new Error(
      "[validate-push] BLOCK: force push is not allowed. Use --force-with-lease if you must.",
    )
  }

  const target = extractPushTarget(cmd)
  if (target && PROTECTED_BRANCHES.some((b) => target === b || target.endsWith(`:${b}`))) {
    console.warn(
      `[validate-push] WARN: pushing to protected branch "${target}". Make sure this is intentional and follows the release process.`,
    )
    return
  }

  console.log(`[validate-push] OK: push to "${target ?? "<implicit>"}" allowed`)
}

function extractPushTarget(cmd: string): string | null {
  const parts = cmd.split(/\s+/).filter(Boolean)
  const idx = parts.indexOf("push")
  if (idx < 0) return null
  const tail = parts.slice(idx + 1)
  if (tail.length === 0) return null

  const remote = tail[0]
  if (remote.startsWith("-") || !remote.includes("/")) {
    return tail.find((p) => !p.startsWith("-") && p !== ".") ?? null
  }
  return remote
}
