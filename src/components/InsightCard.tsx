import type { Insight } from '../types/insight';

interface InsightCardProps {
  insight: Insight;
  isDeleting: boolean;
  isCreatingTicket: boolean;
  onCreateTicket: (insight: Insight) => void;
  onDelete: (id: string) => void;
}

const titleStyles: Record<string, string> = {
  'Cliente Recorrente': 'bg-blue-100 text-blue-700 ring-blue-200',
  'Cliente Esquecido': 'bg-red-100 text-red-700 ring-red-200',
  'Risco de Churn': 'bg-orange-100 text-orange-700 ring-orange-200',
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function InsightCard({
  insight,
  isDeleting,
  isCreatingTicket,
  onCreateTicket,
  onDelete,
}: InsightCardProps) {
  const badgeClass =
    titleStyles[insight.titulo] ?? 'bg-slate-100 text-slate-700 ring-slate-200';

  return (
    <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <span
          className={`inline-flex max-w-full rounded-full px-3 py-1 text-sm font-semibold ring-1 ${badgeClass}`}
        >
          {insight.titulo}
        </span>
      </div>

      <p className="min-h-16 flex-1 text-sm leading-6 text-slate-700">
        {insight.descricao}
      </p>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="font-medium text-slate-500">Contato:</dt>
          <dd className="font-semibold text-slate-800">{insight.contatoId}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="font-medium text-slate-500">Status:</dt>
          <dd className="font-semibold text-slate-800">{insight.status}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="font-medium text-slate-500">Criado em:</dt>
          <dd className="text-right font-semibold text-slate-800">
            {formatDate(insight.criadoEm)}
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => onCreateTicket(insight)}
          disabled={isCreatingTicket}
          className="inline-flex h-10 flex-1 items-center justify-center rounded-md bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isCreatingTicket ? 'Criando...' : 'Criar Ticket'}
        </button>
        <button
          type="button"
          onClick={() => onDelete(insight.id)}
          disabled={isDeleting}
          className="inline-flex h-10 flex-1 items-center justify-center rounded-md border border-red-200 bg-white px-4 text-sm font-semibold text-red-700 transition hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Excluir
        </button>
      </div>
    </article>
  );
}
