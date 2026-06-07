# i18n Catalog Fragment — {{feature}}

## Keys

```json
{
  "{{feature}}": {
    "{{slot}}": {
      "title": "{{translation}}",
      "body": "{{translation}}",
      "cta": "{{translation}}",
      "errors": {
        "{{error-key}}": "{{translation}}"
      }
    }
  }
}
```

## Pluralization

```json
{
  "{{feature}}.{{slot}}.count": "{count, plural, =0 {No items} one {1 item} other {# items}}"
}
```

## Selects

```json
{
  "{{feature}}.greeting": "{gender, select, male {Hello, sir} female {Hello, madam} other {Hello}}"
}
```

## Translation Notes

- `{{key}}` — context: {{context}}. {{note}}
