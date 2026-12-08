import { notFound } from "next/navigation";

import Confetti from "./confetti";

const TABNEWS_URL = "https://www.tabnews.com.br";

// O total de conteúdos não precisa ser exato a cada segundo: revalidar
// periodicamente permite servir a página pré-renderizada (ISR) em vez de
// esperar a API do TabNews a cada requisição.
const STATS_REVALIDATE_SECONDS = 60;
const STATS_TIMEOUT_MS = 5000;

async function getTotalContents() {
  try {
    const response = await fetch(`${TABNEWS_URL}/api/v1/contents?strategy=new&page=1&per_page=1`, {
      next: { revalidate: STATS_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(STATS_TIMEOUT_MS),
    });

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  // Quebra proposital para verificar que o CI barra o PR. NÃO FAZER MERGE.
  notFound();

  const totalContents = await getTotalContents();

  return (
    <main className="construction">
      <Confetti />

      <span className="badge">🚧 Em Construção</span>

      <h1>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na internet para quem trabalha
        com tecnologia e precisa consumir conteúdos com valor concreto
      </h1>

      <p className="stats">
        {totalContents === null ? (
          "Não foi possível carregar o total de conteúdos publicados no momento."
        ) : (
          <>
            <strong>{totalContents.toLocaleString("pt-BR")}</strong> conteúdos publicados no TabNews
          </>
        )}
      </p>

      <a className="button" href={TABNEWS_URL}>
        Acessar o TabNews oficial
      </a>
    </main>
  );
}
