const SKILL_PATH_RE = /(^|\/)\.opencode\/(skills|commands|agents)\/.*\.md$/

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

export async function validateSkillChange(input: ToolInput, _output: ToolOutput): Promise<void> {
  const path = input.args.filePath ?? ""
  if (!SKILL_PATH_RE.test(path)) return

  console.warn(
    `[validate-skill-change] WARN: ${path} was modified. After changing a skill, command, or agent, run /skill-test to verify the studio still works.`,
  )
}
