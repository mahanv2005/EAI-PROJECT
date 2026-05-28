import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Activity, Heart, Droplets, ShieldAlert } from 'lucide-react';
import PatientForm from './components/PatientForm';
import PredictionResults from './components/PredictionResults';

function App() {
  return (
    <Router>
      <div className="container">
        <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <Activity size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
          <h1 className="text-gradient" style={{ fontSize: '2.5rem' }}>EAI Healthcare Support System</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Transparent, Explainable, and Ethical AI for early disease detection and prevention.
          </p>
        </header>

        <nav className="glass-panel" style={{ display: 'flex', justifyContent: 'center', gap: '2rem', padding: '1.5rem', marginBottom: '3rem' }}>
          <Link to="/predict/heart" style={{ textDecoration: 'none' }}>
            <div className="glass-card" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
              <Heart color="var(--danger-color)" /> Heart Disease
            </div>
          </Link>
          <Link to="/predict/diabetes" style={{ textDecoration: 'none' }}>
            <div className="glass-card" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
              <Droplets color="var(--primary-color)" /> Diabetes Risk
            </div>
          </Link>
          <Link to="/predict/autoimmune" style={{ textDecoration: 'none' }}>
            <div className="glass-card" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
              <ShieldAlert color="var(--warning-color)" /> Autoimmune
            </div>
          </Link>
        </nav>

        <main className="animate-fade-in">
          <Routes>
            <Route path="/" element={<div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}><h3>Select a disease module above to begin risk assessment.</h3></div>} />
            <Route path="/predict/:diseaseType" element={<PatientForm />} />
            <Route path="/results/:diseaseType" element={<PredictionResults />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
