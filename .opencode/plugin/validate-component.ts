const COMPONENT_PATH_RE = /(^|\/)(src\/(?:components|ui|pages)\/|\.opencode\/(?:agents|commands|skills)\/).+\.(t|j)sx?$/

export interface ToolInput {
  tool: string
  args: { filePath?: string; content?: string; [k: string]: unknown }
  sessionID: string
  callID: string
}

export interface ToolOutput {
  title: string
  output: string
  metadata: unknown
}

const ISSUES: Array<{ name: string; check: (path: string, body: string) => string | null }> = [
  {
    name: "dangerouslySetInnerHTML",
    check: (_p, body) => (/dangerouslySetInnerHTML\s*=/.test(body) ? "uses dangerouslySetInnerHTML; ensure input is sanitized (DOMPurify) and not user-controlled" : null),
  },
  {
    name: "v-html",
    check: (_p, body) => (/\bv-html\s*=/.test(body) ? "uses v-html; ensure input is sanitized" : null),
  },
  {
    name: "[innerHTML] write",
    check: (_p, body) => (/\.innerHTML\s*=/.test(body) ? "writes to .innerHTML; use textContent or framework binding" : null),
  },
  {
    name: "raw <a> with target=_blank",
    check: (_p, body) => {
      const m = body.match(/<a\s+[^>]*target=["']_blank["'][^>]*>/g)
      if (!m) return null
      const missing = m.filter((tag) => !/\brel=["'][^"']*\bnoreferrer\b[^"']*["']/.test(tag))
      return missing.length > 0 ? `${missing.length} <a target="_blank"> missing rel="noreferrer noopener"` : null
    },
  },
  {
    name: "img without alt",
    check: (_p, body) => {
      const imgs = body.match(/<img\b[^>]*>/g) ?? []
      const missing = imgs.filter((tag) => !/\balt\s*=/.test(tag))
      return missing.length > 0 ? `${missing.length} <img> missing alt attribute` : null
    },
  },
  {
    name: "button without accessible name",
    check: (_p, body) => {
      const btns = body.match(/<button\b[^>]*>[\s\S]*?<\/button>/g) ?? []
      const named = btns.filter((b) => /aria-label\s*=|>[\s\S]+\S[\s\S]+</.test(b))
      const unnamed = btns.length - named.length
      return unnamed > 0 ? `${unnamed} <button> without aria-label or text content` : null
    },
  },
  {
    name: "input without label",
    check: (_p, body) => {
      const inputs = body.match(/<input\b[^>]*>/g) ?? []
      const withAria = inputs.filter((tag) => /\baria-label\s*=|\baria-labelledby\s*=/.test(tag))
      const missing = inputs.length - withAria.length
      return missing > 0 ? `${missing} <input> may need a <label> or aria-label` : null
    },
  },
  {
    name: "console.log left in",
    check: (_p, body) => {
      const m = body.match(/console\.log\(/g)
      return m && m.length > 0 ? `${m.length} console.log call(s) in code; use a logger` : null
    },
  },
  {
    name: "TODO without owner",
    check: (_p, body) => {
      const todos = body.match(/\/\/\s*TODO(?!\([^)]+\)):/g)
      return todos && todos.length > 0 ? `${todos.length} TODO without owner prefix (use TODO(name): ...)` : null
    },
  },
  {
    name: "ts-ignore / ts-nocheck",
    check: (_p, body) => {
      const m = body.match(/@ts-(ignore|nocheck)/g)
      return m && m.length > 0 ? `${m.length} @ts-ignore/@ts-nocheck; fix the type error instead` : null
    },
  },
]

export async function validateComponent(input: ToolInput, _output: ToolOutput): Promise<void> {
  const path = input.args.filePath ?? ""
  if (!COMPONENT_PATH_RE.test(path)) return
  if (path.endsWith(".test.ts") || path.endsWith(".test.tsx") || path.endsWith(".spec.ts") || path.endsWith(".spec.tsx")) return

  const body = input.args.content
  if (typeof body !== "string" || body.length === 0) return

  const findings: string[] = []
  for (const { name, check } of ISSUES) {
    const issue = check(path, body)
    if (issue) findings.push(`[${name}] ${issue}`)
  }

  if (findings.length === 0) {
    console.log(`[validate-component] OK: ${path}`)
    return
  }

  console.warn(`[validate-component] WARN: ${path}`)
  for (const f of findings) console.warn(`  - ${f}`)
}
