// Placeholder links and contact details: replace before launch.
const columns: [string, string[]][] = [
  ["Explore", ["Browse stays", "Discover Zanzibar", "Destinations"]],
  ["About", ["About Us", "Our story", "Contact Us"]],
  ["Partners", ["List your property"]],
  ["Contact Us", ["+ 901 324 565 898", "info@seezenji.com", "Send a message"]],
];

export function Footer() {
  return (
    <footer className="s-footer">
      <div className="top">
        <div className="brand">
          <span className="logo">SeeZenji</span>
          <p>Private run villas across Zanzibar, inspected by us and run by people who live here</p>
        </div>
        {columns.map(([title, items]) => (
          <div key={title}><h3>{title}</h3>{items.map((i) => <a key={i} href="#">{i}</a>)}</div>
        ))}
      </div>
      <div className="bottom">
        <span>© 2026 SeeZenji. All rights reserved</span>
        <span>{["Facebook", "TikTok", "LinkedIn", "Instagram", "X"].map((s) => <a key={s} href="#">{s}</a>)}</span>
        <span>{["Privacy", "Terms", "Cancellation Policy"].map((s) => <a key={s} href="#">{s}</a>)}</span>
      </div>
      <div className="wordmark" aria-hidden>SeeZenji</div>
    </footer>
  );
}
