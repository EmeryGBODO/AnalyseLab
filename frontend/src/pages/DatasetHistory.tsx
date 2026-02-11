import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataTable } from '../components/ui/DataTable';
import { Modal } from '../components/ui/Modal';
import { Loader } from '../components/ui/Loader';
import { useStore } from '../store/useStore';
import { api } from '../services/api';
import { formatBytes, formatRelativeTime } from '../utils/helpers';
import type { Dataset } from '../types';
import { Eye, Trash2 } from 'lucide-react';

export function DatasetHistory() {
  const navigate = useNavigate();
  const addToast = useStore((state) => state.addToast);

  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadDatasets();
    const interval = setInterval(loadDatasets, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadDatasets = async () => {
    try {
      const data = await api.getDatasets();
      setDatasets(data);
    } catch (error) {
      console.error('Failed to load datasets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleView = (dataset: Dataset) => {
    if (dataset.status === 'analyzed') {
      navigate(`/analysis?id=${dataset.id}`);
    } else {
      addToast({
        type: 'info',
        message: 'Dataset is still being processed. Please wait.',
      });
    }
  };

  const handleDelete = (dataset: Dataset) => {
    setSelectedDataset(dataset);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedDataset) return;

    try {
      setDeleting(true);
      await api.deleteDataset(selectedDataset.id);
      addToast({
        type: 'success',
        message: 'Dataset deleted successfully',
      });
      setDeleteModalOpen(false);
      loadDatasets();
    } catch (error) {
      addToast({
        type: 'error',
        message: 'Failed to delete dataset: ' + (error as Error).message,
      });
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    {
      key: 'file_type',
      label: 'Type',
      sortable: true,
      render: (value: unknown) => (
        <span className="uppercase text-xs font-medium text-gray-600 dark:text-gray-400">
          {String(value)}
        </span>
      ),
    },
    {
      key: 'row_count',
      label: 'Rows',
      sortable: true,
      render: (value: unknown) => (
        <span className="font-mono text-sm">{Number(value).toLocaleString()}</span>
      ),
    },
    {
      key: 'file_size',
      label: 'Size',
      sortable: true,
      render: (value: unknown) => formatBytes(Number(value)),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: unknown) => {
        const status = String(value);
        const colors = {
          uploaded: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
          processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
          analyzed: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
          error: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
        };
        return (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status as keyof typeof colors]}`}>
            {status}
          </span>
        );
      },
    },
    {
      key: 'uploaded_at',
      label: 'Uploaded',
      sortable: true,
      render: (value: unknown) => formatRelativeTime(String(value)),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: unknown, row: unknown) => {
        const dataset = row as Dataset;
        return (
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleView(dataset)}
              disabled={dataset.status !== 'analyzed'}
              className="p-2 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="View Analysis"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleDelete(dataset)}
              className="p-2 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded transition-colors"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        );
      },
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Dataset History
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            View and manage your uploaded datasets
          </p>
        </div>
        <button
          onClick={() => navigate('/upload')}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          Upload New Dataset
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <DataTable
          columns={columns}
          data={datasets}
          emptyMessage="No datasets uploaded yet. Start by uploading your first dataset."
        />
      </div>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Dataset"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300">
            Are you sure you want to delete <strong>{selectedDataset?.name}</strong>?
            This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setDeleteModalOpen(false)}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              disabled={deleting}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              {deleting && <Loader size="sm" />}
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
