export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="by">⌁ THANKS FOR PLAYING ⌁</div>
      <div className="meta">
        jakir.exe · v8.2 · built in dubai · © {year} jakir hussain
      </div>
      <div className="insert">⏎ PRESS ANY KEY TO CONTINUE</div>
    </footer>
  )
}
