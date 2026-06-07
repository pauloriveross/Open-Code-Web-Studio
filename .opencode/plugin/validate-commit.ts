const CONVENTIONAL_COMMIT_RE = /^(feat|fix|chore|docs|refactor|perf|test|build|ci|style|revert)(\([a-z0-9-]+\))?!?: .{1,72}$/

const SECRET_PATTERNS: Array<{ name: string; re: RegExp }> = [
  { name: "AWS access key", re: /AKIA[0-9A-Z]{16}/g },
  { name: "AWS secret key", re: /aws(.{0,20})?(secret|access)?(.{0,20})?['"][0-9a-zA-Z\/+=]{40}['"]/gi },
  { name: "private key block", re: /-----BEGIN (RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/g },
  { name: "GitHub token (classic)", re: /ghp_[A-Za-z0-9]{30,}/g },
  { name: "GitHub fine-grained token", re: /github_pat_[A-Za-z0-9_]{50,}/g },
  { name: "npm token", re: /npm_[A-Za-z0-9]{30,}/g },
  { name: "Slack token", re: /xox[abprs]-[A-Za-z0-9-]{10,}/g },
  { name: "Stripe live key", re: /sk_live_[A-Za-z0-9]{20,}/g },
  { name: "OpenAI key", re: /sk-[A-Za-z0-9]{20,}T3BlbkFJ[A-Za-z0-9]{20,}/g },
  { name: "Anthropic key", re: /sk-ant-[A-Za-z0-9-]{20,}/g },
  { name: "Google API key", re: /AIza[0-9A-Za-z\-_]{35}/g },
]

export interface BashArgs {
  command?: string
  description?: string
}

export async function validateCommit(args: BashArgs): Promise<void> {
  const cmd = (args.command ?? "").trim()
  if (!cmd.startsWith("git commit") && !/^git\b.*\bcommit\b/.test(cmd)) return

  const fileFlagMatch = cmd.match(/(?:^|\s)-m\s+(['"])([^'"]+)\1/)
  const m = fileFlagMatch?.[2] ?? extractInlineMessage(cmd)

  if (!m) {
    return warn("validate-commit", "could not extract commit message; skipping format check")
  }

  if (m.length > 72) {
    return warn("validate-commit", `commit subject is ${m.length} chars; conventional commits expect <= 72`)
  }

  if (!CONVENTIONAL_COMMIT_RE.test(m)) {
    return warn(
      "validate-commit",
      `commit message does not match Conventional Commits format. Expected: type(scope)?: summary. Got: "${m}"`,
    )
  }

  for (const { name, re } of SECRET_PATTERNS) {
    if (re.test(m)) {
      return block("validate-commit", `possible ${name} detected in commit message`)
    }
  }

  return ok("validate-commit", `commit message OK: "${m}"`)
}

function extractInlineMessage(cmd: string): string | null {
  const matches = [...cmd.matchAll(/-m\s+(['"])([^'"]+)\1/g)]
  if (matches.length === 0) {
    const eq = cmd.match(/--message=([^\s]+)/)
    if (eq) return eq[1].replace(/^['"]|['"]$/g, "")
    return null
  }
  return matches.map((m) => m[2]).join("\n\n")
}

type Severity = "warn" | "block" | "ok"

function warn(name: string, message: string): never | void {
  emit(name, "warn", message)
}

function block(name: string, message: string): never {
  emit(name, "block", message)
  throw new Error(`[${name}] ${message}`)
}

function ok(name: string, message: string): void {
  emit(name, "ok", message)
}

function emit(name: string, severity: Severity, message: string): void {
  const tag = `[${name}]`
  if (severity === "block") {
    console.error(`${tag} BLOCK: ${message}`)
  } else if (severity === "warn") {
    console.warn(`${tag} WARN: ${message}`)
  } else {
    console.log(`${tag} OK: ${message}`)
  }
}
