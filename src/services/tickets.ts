import axios from 'axios';
import type { Insight } from '../types/insight';

const ticketsApi = axios.create({
  baseURL: import.meta.env.VITE_TICKETS_API_URL,
  headers: {
    'Content-Type': 'application/json',
    api_access_token: import.meta.env.VITE_OMNIDESK_API_ACCESS_TOKEN,
  },
});

function parseContactId(contatoId: string) {
  const numericContactId = Number(contatoId);
  return Number.isNaN(numericContactId) ? contatoId : numericContactId;
}

export async function createTicketFromInsight(insight: Insight) {
  const payload = {
    ticket: {
      user_id: 1,
      contact_id: parseContactId(insight.contatoId),
      company_id: null,
      priority: 'critical',
      urgency_answers: [],
      text: insight.descricao,
      description: insight.descricao,
      kanbanfunnel_id: 110,
      columns_id: '94be79dc-9029-4317-a307-80d6499e0aa1',
      labels_ids: [],
      sale_value: 0,
    },
  };

  const { data } = await ticketsApi.post('/api/v1/accounts/3/tickets', payload);
  return data;
}
