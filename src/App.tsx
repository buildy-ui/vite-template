/**
 * Product name — update this single constant when branding the app.
 * Replace this welcome screen wholesale on the first real build.
 */
const appName = "Buildy App"

export default function App() {
  return (
    <main className="page">
      <p className="eyebrow">{appName}</p>
      <h1>Ready to build</h1>
      <p className="lede">
        Ask the agent to design a page, add features, or restyle this screen. Preview runs on port
        3000 via Vite.
      </p>
    </main>
  )
}
