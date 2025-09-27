import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import MarketAnalysis from './pages/MarketAnalysis';
import RiskAssessment from './pages/RiskAssessment';
import DataPipelines from './pages/DataPipelines';
import LambdaFunctions from './pages/LambdaFunctions';
import S3Storage from './pages/S3Storage';
import AthenaQueries from './pages/AthenaQueries';
import Transactions from './pages/Transactions';
import Compliance from './pages/Compliance';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/market-analysis" element={<MarketAnalysis />} />
          <Route path="/risk-assessment" element={<RiskAssessment />} />
          <Route path="/data-pipelines" element={<DataPipelines />} />
          <Route path="/lambda-functions" element={<LambdaFunctions />} />
          <Route path="/s3-storage" element={<S3Storage />} />
          <Route path="/athena-queries" element={<AthenaQueries />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/compliance" element={<Compliance />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;