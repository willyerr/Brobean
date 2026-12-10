import axios from 'axios';
import { readCache, saveCache } from './db';
import type { Bean, Brew, Preparation, Parameter } from './types';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' }
});
async function cachedGet<T>(path: string, key: string): Promise<T> {
  try {
    const { data } = await api.get<T>(path);
    await saveCache(key, data);
    return data;
  } catch (error) {
    const cached = await readCache<T>(key);
    if (cached !== null) return cached;
    throw error;
  }
}
export const dataApi = {
  beans: () => cachedGet<Bean[]>('/beans', 'beans'),
  brews: () => cachedGet<Brew[]>('/brews', 'brews'),
  preparations: (archived = false) => cachedGet<Preparation[]>(`/preparations${archived ? '?includeArchived=true' : ''}`, archived ? 'preparations-all' : 'preparations'),
  parameters: (id: number) => cachedGet<Parameter[]>(`/preparations/${id}/parameters`, `parameters-${id}`),
  createBean: async (data: Partial<Bean>) => (await api.post<Bean>('/beans', data)).data,
  updateBean: async (id: number, data: Partial<Bean>) => (await api.put<Bean>(`/beans/${id}`, data)).data,
  archiveBean: async (id: number) => (await api.patch<Bean>(`/beans/${id}/archive`)).data,
  createBrew: async (data: Omit<Brew, 'id'>) => (await api.post<Brew>('/brews', data)).data,
  deleteBrew: async (id: number) => { await api.delete(`/brews/${id}`); },
  createPreparation: async (data: {name:string;note?:string}) => (await api.post<Preparation>('/preparations', data)).data,
  updatePreparation: async (id:number, data: {name?:string;note?:string}) => (await api.put<Preparation>(`/preparations/${id}`, data)).data,
  archivePreparation: async (id:number) => (await api.patch<Preparation>(`/preparations/${id}/archive`)).data,
  restorePreparation: async (id:number) => (await api.patch<Preparation>(`/preparations/${id}/restore`)).data,
  updateParameters: async (id:number, parameters: Array<{key:string;enabled:boolean;phase:string;sortOrder:number;required:boolean}>) =>
    (await api.put<Parameter[]>(`/preparations/${id}/parameters`, {parameters})).data
};
