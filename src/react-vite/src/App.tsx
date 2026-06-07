import { Button } from "./components/Button";
import { tokens } from "./styles/tokens";

export function App() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: tokens.color.bg,
        color: tokens.color.fg,
        fontFamily: tokens.font.sans,
        padding: tokens.space[8],
      }}
    >
      <header style={{ marginBottom: tokens.space[8] }}>
        <h1
          style={{
            fontSize: tokens.font.size[4],
            fontWeight: tokens.font.weight.bold,
            margin: 0,
            marginBottom: tokens.space[2],
          }}
        >
          OpenCode Web Studio
        </h1>
        <p
          style={{
            fontSize: tokens.font.size[1],
            color: tokens.color.fgMuted,
            margin: 0,
          }}
        >
          React 19 + Vite 5 + TypeScript 5. The reference app.
        </p>
      </header>

      <section aria-labelledby="components-heading">
        <h2
          id="components-heading"
          style={{
            fontSize: tokens.font.size[2],
            fontWeight: tokens.font.weight.semibold,
            marginBottom: tokens.space[4],
          }}
        >
          Components
        </h2>
        <div
          style={{
            display: "flex",
            gap: tokens.space[3],
            flexWrap: "wrap",
            marginBottom: tokens.space[8],
          }}
        >
          <Button variant="primary">Primary action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger" disabled>
            Disabled
          </Button>
        </div>
      </section>

      <section aria-labelledby="next-heading">
        <h2
          id="next-heading"
          style={{
            fontSize: tokens.font.size[2],
            fontWeight: tokens.font.weight.semibold,
            marginBottom: tokens.space[2],
          }}
        >
          Next steps
        </h2>
        <ol
          style={{
            color: tokens.color.fgMuted,
            lineHeight: tokens.lineHeight.relaxed,
            paddingLeft: tokens.space[5],
          }}
        >
          <li>Read the brand bible at <code>design/brand/brand-bible.md</code>.</li>
          <li>Author an FDSD for your first system with <code>/design-system</code>.</li>
          <li>Author a component spec for each new component with <code>/component-spec</code>.</li>
          <li>Run <code>/code-review</code> and <code>/a11y-audit</code> before merging.</li>
        </ol>
      </section>
    </main>
  );
}
