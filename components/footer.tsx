export function Footer() {
  return (
    <footer className="mt-20 border-t border-black/5 py-8">
      <div className="container-shell flex flex-col gap-2 text-sm text-black/70 sm:flex-row sm:justify-between">
        <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
        <p>Contact: care@ramyadivine.in</p>
        <p>© {new Date().getFullYear()} The Ramya Divine Store</p>
      </div>
    </footer>
  );
}
