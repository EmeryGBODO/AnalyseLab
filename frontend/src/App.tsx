import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { DataUpload } from './pages/DataUpload';
import { AnalysisResults } from './pages/AnalysisResults';
import { DatasetHistory } from './pages/DatasetHistory';
import { Settings } from './pages/Settings';

import { ToastProvider } from './contexts/ToastContext';

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="upload" element={<DataUpload />} />
            <Route path="analysis" element={<AnalysisResults />} />
            <Route path="history" element={<DatasetHistory />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
