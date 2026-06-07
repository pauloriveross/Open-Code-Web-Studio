---
status: Draft | Approved
owner: {{name}}
last-updated: {{date}}
---

# Microcopy Style Guide

## Voice

- {{tone-1}} (e.g., friendly, direct, expert)
- {{tone-2}}
- {{tone-3}}

## Principles

1. {{principle-1}}
2. {{principle-2}}
3. {{principle-3}}

## Grammar

- **Sentence case** for buttons, labels, and titles.
- **No terminal punctuation** for buttons and labels. Use it for full sentences.
- **Active voice.** "Save changes" not "Changes will be saved".
- **Second person** in instructions. "Tap to continue" not "The user taps to continue".
- **Avoid jargon.** {{examples-of-banned-terms-and-replacements}}.

## Capitalization

- Title Case: {{when}}
- Sentence case: {{when}}
- lowercase: {{when}}

## Punctuation

- Oxford comma: {{yes/no, when}}
- Em dash: {{usage}}
- Quotation marks: {{straight | curly}}

## Numbers and Units

- Spell out numbers under 10: {{yes/no}}
- Always use units: `5 mb` not `5mb`
- Currency: localized via `Intl.NumberFormat`

## Buttons

| Action | Preferred verb | Avoid |
|---|---|---|
| Primary action | {{verb}} | {{avoid}} |
| Destructive | {{verb}} | {{avoid}} |
| Cancellation | {{verb}} | {{avoid}} |

## Errors

- **Tone:** {{empathetic | direct | both}}
- **Format:** `{{problem}}. {{action}}`
- **Avoid:** "Error:", "Invalid input", "Something went wrong"

## Empty States

- **Format:** `{{headline}}. {{explanation}}. {{cta}}`
- **Tone:** {{inviting | neutral | action-oriented}}

## Examples

### Good

- "{{good-example-1}}"
- "{{good-example-2}}"

### Bad

- "{{bad-example-1}}" — why: {{reason}}
- "{{bad-example-2}}" — why: {{reason}}
