export default function Footer() {
  return (
    <footer>
      <div className="footer-brand"><img src="/assets/logo.jpg" alt="Ati Kahve" /><span>ATI KAHVE</span></div>
      <p>İyi kahve. Güzel manzara. Samimi sohbet.</p>
      <p className="copyright">© {new Date().getFullYear()} Ati Kahve</p>
    </footer>
  );
}
