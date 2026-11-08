const cards = [
  ["Simples", "Estrutura limpa em React e CSS, fácil de entender e evoluir."],
  ["Responsiva", "Layout que se adapta a telas de celular, tablet e desktop."],
  ["Pronta para crescer", "Base ideal para adicionar novas páginas, estilos e scripts."],
];

export default function Home() {
  return (
    <>
      <header>
        <strong>Meu Projeto</strong>
        <nav>
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <h1>Bem-vindo ao Meu Projeto</h1>
          <p>Uma página inicial simples para começarmos a construir algo incrível.</p>
          <a className="button" href="#sobre">Saiba mais</a>
        </section>

        <section id="sobre" className="cards">
          {cards.map(([title, text]) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </section>
      </main>

      <footer id="contato">
        <p>&copy; 2026 Meu Projeto. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}
