import axios from 'axios';
import type { Brew, Preparation, PreparationParameter } from '@brobean/shared';
import { isNativeApp } from './localDatabase';
import { localBrewRepository, localPreparationRepository } from './localRepositories';

const api = axios.create({ baseURL: 'http://localhost:3000/api' });

export const brewRepository = {
  async getBrews(): Promise<Brew[]> {
    return isNativeApp() ? localBrewRepository.getBrews() : (await api.get('/brews')).data;
  },
  async getBrewById(id: number): Promise<Brew> {
    return isNativeApp() ? localBrewRepository.getBrewById(id) : (await api.get(`/brews/${id}`)).data;
  },
  async createBrew(data: Omit<Brew, 'id' | 'createdAt' | 'updatedAt'>): Promise<Brew> {
    return isNativeApp() ? localBrewRepository.createBrew(data) : (await api.post('/brews', data)).data;
  },
  async updateBrew(id: number, data: Partial<Brew>): Promise<Brew> {
    return isNativeApp() ? localBrewRepository.updateBrew(id, data) : (await api.put(`/brews/${id}`, data)).data;
  },
  async deleteBrew(id: number): Promise<void> {
    if (isNativeApp()) return localBrewRepository.deleteBrew(id);
    await api.delete(`/brews/${id}`);
  },
  async getPreparations(includeArchived = false): Promise<Preparation[]> {
    return isNativeApp()
      ? localPreparationRepository.getPreparations(includeArchived)
      : (await api.get('/preparations', { params: includeArchived ? { includeArchived: 'true' } : undefined })).data;
  },
  async getPreparationParameters(id: number): Promise<PreparationParameter[]> {
    return isNativeApp()
      ? localPreparationRepository.getPreparationParameters(id)
      : (await api.get(`/preparations/${id}/parameters`)).data;
  },
};

export const preparationRepository = {
  async create(input: { name: string; note?: string }): Promise<Preparation> {
    return isNativeApp() ? localPreparationRepository.createPreparation(input) : (await api.post('/preparations', input)).data;
  },
  async update(id: number, input: { name?: string; note?: string | null }): Promise<Preparation> {
    return isNativeApp() ? localPreparationRepository.updatePreparation(id, input) : (await api.put(`/preparations/${id}`, input)).data;
  },
  async archive(id: number): Promise<Preparation> {
    return isNativeApp() ? localPreparationRepository.archivePreparation(id) : (await api.patch(`/preparations/${id}/archive`)).data;
  },
  async restore(id: number): Promise<Preparation> {
    return isNativeApp() ? localPreparationRepository.restorePreparation(id) : (await api.patch(`/preparations/${id}/restore`)).data;
  },
  async updateParameters(id: number, parameters: Array<{ key: string; enabled: boolean; phase?: string; sortOrder?: number; required?: boolean }>): Promise<PreparationParameter[]> {
    return isNativeApp() ? localPreparationRepository.updatePreparationParameters(id, parameters) : (await api.put(`/preparations/${id}/parameters`, { parameters })).data;
  },
};
