import type { Plugin } from "@opencode-ai/plugin"

/**
 * {{plugin-name}} — {{one-line-purpose}}
 *
 * Triggers: {{trigger-events}}
 * What it does: {{what-it-does}}
 */

export default (async ({ client, project, directory, $ }) => {
  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool !== "{{target-tool}}") return
      // {{validation-logic}}
      // Return early (do nothing) when not relevant; throw to block.
    },

    "tool.execute.after": async (input, output) => {
      if (input.tool !== "{{target-tool}}") return
      // {{post-execution-logic}}
    },

    event: async ({ event }) => {
      // {{event-listener-logic}}
    },
  }
}) satisfies Plugin
