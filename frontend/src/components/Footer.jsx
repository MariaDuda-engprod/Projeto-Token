import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 - Meu Site. Todos os direitos reservados.</p>

      <div className="footer-links">
        <a href="#">Início</a>
        <a href="#">Contato</a>
        <a href="#">Sobre</a>
      </div>

      <p className="creditos">
        Desenvolvido por Maria Eduarda
      </p>
    </footer>
  );
}