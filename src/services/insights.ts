import { api } from './api';
import type { Insight } from '../types/insight';

export async function getInsights() {
  const { data } = await api.get<Insight[]>('/insights');
  return data;
}

export async function deleteInsight(id: string) {
  await api.delete(`/insights/${id}`);
}
