import apiClient from '../lib/api-client';
import type { Dataset } from '../types';

export const apiService = {
  async getDatasets(): Promise<Dataset[]> {
    const response = await apiClient.get<Dataset[]>('/api/datasets');
    return response.data;
  },

  async saveFile(file: File): Promise<{ dataset_id: number; message: string }> {
    const formData = new FormData();
    formData.append('file', file);

    // POST to /api/datasets creates the file and dataset in one go
    // Backend: create_dataset_from_file -> saves to disk -> creates DB entry
    const response = await apiClient.post<{ dataset_id: number; message: string; }>('/api/datasets', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  },
};
