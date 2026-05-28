import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Activity } from 'lucide-react';

const formConfigurations = {
    heart: {
        title: "Heart Disease Risk Assessment",
        fields: [
            { name: 'age', label: 'Age', type: 'number', default: 50 },
            { name: 'sex', label: 'Sex (0=Female, 1=Male)', type: 'number', default: 1 },
            { name: 'cp', label: 'Chest Pain Type (0-3)', type: 'number', default: 1 },
            { name: 'trestbps', label: 'Resting Blood Pressure (mm Hg)', type: 'number', default: 120 },
            { name: 'chol', label: 'Cholesterol (mg/dl)', type: 'number', default: 200 },
            { name: 'fbs', label: 'Fasting Blood Sugar > 120 (0/1)', type: 'number', default: 0 },
            { name: 'restecg', label: 'Resting ECG (0-2)', type: 'number', default: 0 },
            { name: 'thalach', label: 'Max Heart Rate', type: 'number', default: 150 },
            { name: 'exang', label: 'Exercise Induced Angina (0/1)', type: 'number', default: 0 },
            { name: 'oldpeak', label: 'ST Depression (float)', type: 'number', default: 1.0, step: "0.1" },
            { name: 'slope', label: 'Slope ST Segment (0-2)', type: 'number', default: 1 },
            { name: 'ca', label: 'Major Vessels Colored (0-4)', type: 'number', default: 0 },
            { name: 'thal', label: 'Thal (0-3)', type: 'number', default: 2 }
        ]
    },
    diabetes: {
        title: "Diabetes Prediction Evaluation",
        fields: [
            { name: 'Pregnancies', label: 'Number of Pregnancies', type: 'number', default: 0 },
            { name: 'Glucose', label: 'Glucose Level', type: 'number', default: 100 },
            { name: 'BloodPressure', label: 'Blood Pressure', type: 'number', default: 70 },
            { name: 'SkinThickness', label: 'Skin Thickness', type: 'number', default: 20 },
            { name: 'Insulin', label: 'Insulin Level', type: 'number', default: 80 },
            { name: 'BMI', label: 'BMI', type: 'number', default: 25.0, step: "0.1" },
            { name: 'DiabetesPedigreeFunction', label: 'Pedigree Function', type: 'number', default: 0.5, step: "0.01" },
            { name: 'Age', label: 'Age', type: 'number', default: 45 }
        ]
    },
    autoimmune: {
        title: "Autoimmune Disorder Risk Screening",
        fields: [
            { name: 'Age', label: 'Age', type: 'number', default: 40 },
            { name: 'Gender', label: 'Gender (0=Male, 1=Female)', type: 'number', default: 1 },
            { name: 'Fatigue', label: 'Fatigue Present (0/1)', type: 'number', default: 0 },
            { name: 'JointPain', label: 'Joint Pain Present (0/1)', type: 'number', default: 0 },
            { name: 'SkinRash', label: 'Skin Rash (0/1)', type: 'number', default: 0 },
            { name: 'Fever', label: 'Unexplained Fever (0/1)', type: 'number', default: 0 },
            { name: 'WeightLoss', label: 'Unexplained Weight Loss (0/1)', type: 'number', default: 0 },
            { name: 'FamilyHistory', label: 'Family History (0/1)', type: 'number', default: 0 },
            { name: 'ANA_Antibody', label: 'ANA Antibody Positive (0/1)', type: 'number', default: 0 },
            { name: 'CRP_Level', label: 'CRP Level (mg/L)', type: 'number', default: 1.0, step: "0.1" }
        ]
    }
};

const PatientForm = () => {
    const { diseaseType } = useParams();
    const navigate = useNavigate();
    const config = formConfigurations[diseaseType];
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (config) {
            const initialData = {};
            config.fields.forEach(f => initialData[f.name] = f.default);
            setFormData(initialData);
        }
    }, [diseaseType]);

    if (!config) return <div>Invalid Disease Type</div>;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: parseFloat(e.target.value) || 0 });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const response = await axios.post(`http://localhost:5000/api/predict/${diseaseType}`, formData);
            localStorage.setItem('prediction_data', JSON.stringify({ ...response.data, diseaseType }));
            navigate(`/results/${diseaseType}`);
        } catch (err) {
            setError(err.response?.data?.error || "Failed to communicate with API server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity /> {config.title}
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Please enter the patient's medical parameters below. All predictions are generated securely and are entirely explainable via SHAP insights. No data is permanently stored.
            </p>

            {error && <div className="glass-card" style={{ padding: '1rem', color: 'var(--danger-color)', marginBottom: '1rem' }}>{error}</div>}

            <form onSubmit={handleSubmit} className="grid grid-2">
                {config.fields.map((field) => (
                    <div key={field.name} className="form-group">
                        <label className="form-label">{field.label}</label>
                        <input
                            type={field.type}
                            name={field.name}
                            value={formData[field.name] ?? ''}
                            onChange={handleChange}
                            className="form-control"
                            step={field.step || "1"}
                            required
                        />
                    </div>
                ))}

                <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? "Analyzing Models & Explanations..." : "Generate AI Prediction & SHAP Report"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PatientForm;
