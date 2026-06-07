import type { Plugin } from "@opencode-ai/plugin"

import { validateCommit } from "./validate-commit"
import { validatePush } from "./validate-push"
import { validateComponent } from "./validate-component"
import { validateSkillChange } from "./validate-skill-change"
import { onSessionStart, onSessionStop, onNotification } from "./session-lifecycle"
import { detectGaps } from "./gap-detector"
import { compactGuards, postCompact } from "./compact-guards"
import { notify } from "./notify"
import { onSubagentStart, onSubagentStop } from "./agent-audit"
import { injectPathScopedRules, setActiveEditPath } from "./path-scoped-rules"
import { onStudioEvent } from "./studio-coordinator"

export default (async ({ client, project, directory, $ }) => {
  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool === "bash") {
        await validateCommit(output.args)
        await validatePush(output.args)
      }
    },

    "tool.execute.after": async (input, output) => {
      if (input.tool === "write" || input.tool === "edit") {
        setActiveEditPath(input.args.filePath ?? null)
        await validateComponent(input, output)
        await validateSkillChange(input, output)
      }
    },

    event: async ({ event }) => {
      const type = (event as { type: string }).type
      await onStudioEvent({ type, event, directory })

      switch (type) {
        case "session_start":
          await onSessionStart({ event, directory })
          await detectGaps({ event, directory, client })
          break
        case "session_stop":
          await onSessionStop({ event, directory })
          break
        case "notification":
          await onNotification({ event, directory })
          await notify({ event, $ })
          break
        case "subagent_start":
          await onSubagentStart({ event, directory })
          break
        case "subagent_stop":
          await onSubagentStop({ event, directory })
          break
      }
    },

    "experimental.session.compacting": async (input) => {
      await compactGuards(input, directory)
    },

    "experimental.chat.system.transform": async (input, output) => {
      await postCompact(output)
      await injectPathScopedRules(input, output, directory)
    },
  }
}) satisfies Plugin
