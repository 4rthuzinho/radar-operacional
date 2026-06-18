import { InsightCard } from '../components/InsightCard';
import { useInsights } from '../hooks/useInsights';

export function InsightsPage() {
  const {
    insights,
    hasLoaded,
    isLoading,
    isDeleting,
    isCreatingTicket,
    loadInsights,
    deleteInsight,
    createTicket,
    error,
  } = useInsights();

  async function handleDelete(id: string) {
    const confirmed = window.confirm('Deseja excluir este insight?');

    if (!confirmed) {
      return;
    }

    try {
      await deleteInsight(id);
      window.alert('Insight excluido com sucesso.');
    } catch {
      window.alert('Nao foi possivel excluir o insight.');
    }
  }

  async function handleCreateTicket(insight: (typeof insights)[number]) {
    try {
      await createTicket(insight);
      window.alert('Ticket criado com sucesso.');
    } catch {
      window.alert('Nao foi possivel criar o ticket.');
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-8 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-5 border-b border-slate-200 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
              Radar Operacional
            </h1>
            <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">
              Central de insights gerados pelas regras operacionais.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className="text-sm font-medium text-slate-600">
              Total de insights carregados: {insights.length}
            </span>
            <button
              type="button"
              onClick={() => loadInsights()}
              disabled={isLoading}
              className="inline-flex h-11 items-center justify-center rounded-md bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {isLoading ? 'Carregando insights...' : 'Carregar Insights'}
            </button>
          </div>
        </header>

        {error ? (
          <div className="rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            Nao foi possivel carregar os insights. Tente novamente.
          </div>
        ) : null}

        {!hasLoaded && !isLoading ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-slate-600">
            Nenhum insight carregado.
          </div>
        ) : null}

        {hasLoaded && insights.length === 0 && !isLoading ? (
          <div className="rounded-lg border border-slate-200 bg-white px-6 py-12 text-center text-slate-600">
            Nenhum insight encontrado.
          </div>
        ) : null}

        {insights.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {insights.map((insight) => (
              <InsightCard
                key={insight.id}
                insight={insight}
                isDeleting={isDeleting}
                isCreatingTicket={isCreatingTicket}
                onCreateTicket={handleCreateTicket}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}
