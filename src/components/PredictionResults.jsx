import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, AlertTriangle, FileText, Download } from 'lucide-react';

const PredictionResults = () => {
    const [data, setData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const rawData = localStorage.getItem('prediction_data');
        if (rawData) {
            try {
                setData(JSON.parse(rawData));
            } catch (e) { console.error("Could not parse data"); }
        } else {
            navigate('/');
        }
    }, [navigate]);

    if (!data) return <div className="container" style={{ textAlign: 'center' }}>Loading Results...</div>;

    const downloadReport = () => {
        const jsonStr = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `EAI_Medical_Report_${data.disease}_${new Date().getTime()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const riskColor = data.risk_level === 'High' ? 'var(--danger-color)' : data.risk_level === 'Medium' ? 'var(--warning-color)' : 'var(--secondary-color)';

    return (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '2rem' }}>
                <div>
                    <h2 className="text-gradient" style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FileText /> Diagnostic Report: {data.disease.toUpperCase()}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Generated on: {new Date(data.timestamp).toLocaleString()}</p>
                </div>
                <button className="btn btn-secondary" onClick={downloadReport}>
                    <Download size={18} /> Export JSON
                </button>
            </div>

            <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
                <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <h3 style={{ color: 'var(--text-secondary)' }}>Risk Classification</h3>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: riskColor, margin: '1rem 0' }}>
                        {data.risk_level} Risk
                    </div>
                    <p>Confidence: {(data.confidence * 100).toFixed(1)}%</p>
                </div>

                <div className="glass-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: data.fairness_assessment.fairness_score > 85 ? 'var(--secondary-color)' : 'var(--warning-color)' }}>
                        {data.fairness_assessment.fairness_score > 85 ? <ShieldCheck /> : <AlertTriangle />}
                        Ethical AI & Bias Check
                    </h3>
                    <p style={{ marginTop: '1rem' }}>Fairness Index: {data.fairness_assessment.fairness_score}/100 - {data.fairness_assessment.status}</p>
                    {data.fairness_assessment.bias_flags.length > 0 && (
                        <ul style={{ marginTop: '1rem', color: 'var(--warning-color)', fontSize: '0.9rem', paddingLeft: '1.5rem' }}>
                            {data.fairness_assessment.bias_flags.map((flag, idx) => (
                                <li key={idx}><strong>{flag.attribute} Bias Indicator:</strong> {flag.warning}</li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Explainable AI (SHAP Insights)</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>This prediction was highly influenced by the following factors. We use SHapley Additive exPlanations to ensure every AI output is transparent.</p>

                <div className="grid grid-2" style={{ alignItems: 'center' }}>
                    <div>
                        <ul style={{ paddingLeft: '1.5rem' }}>
                            {data.explanation.top_features.map((feature, idx) => (
                                <li key={idx} style={{ marginBottom: '0.5rem' }}>
                                    <strong>{feature.feature}</strong> (Value: {feature.value})
                                    <span style={{ marginLeft: '10px', color: feature.contribution > 0 ? 'var(--danger-color)' : 'var(--secondary-color)' }}>
                                        {feature.contribution > 0 ? "Increased Risk" : "Decreased Risk"}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderLeft: '4px solid var(--primary-color)', borderRadius: '4px' }}>
                            <strong>Clinical Translation:</strong> <br />
                            {data.explanation.text_explanation}
                        </div>
                    </div>

                    {data.explanation.plot_base64 && (
                        <div style={{ textAlign: 'center' }}>
                            <img
                                src={`data:image/png;base64,${data.explanation.plot_base64}`}
                                alt="SHAP Feature Importance Plot"
                                style={{ maxWidth: '100%', borderRadius: '8px', border: '1px solid var(--glass-border)' }}
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className="glass-card" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Personalized Medical Recommendations</h3>
                <ul style={{ paddingLeft: '1.5rem', fontSize: '1.1rem', lineHeight: '1.8' }}>
                    {data.recommendations.map((rec, idx) => (
                        <li key={idx}>{rec}</li>
                    ))}
                </ul>
                <p style={{ marginTop: '2rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                    * Disclaimer: This Explainable AI System acts strictly as decision support. It does not replace medical professional judgment. Always consult a physician for clinical diagnoses.
                </p>
            </div>

        </div>
    );
};

export default PredictionResults;
