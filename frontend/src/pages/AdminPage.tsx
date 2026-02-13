import { useState, useEffect } from 'react';
import '../App.css';

interface Config {
    hybridWeights: {
        text: number;
        vector: number;
    };
    similarity: number;
    limits: number;
}

export function AdminPage() {
    const [config, setConfig] = useState<Config | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    useEffect(() => {
        fetchConfig();
    }, []);

    const fetchConfig = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:3000/api/admin/search-config');
            if (!response.ok) throw new Error('Failed to fetch config');
            const data = await response.json();
            setConfig(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error fetching config');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!config) return;

        // Validate weights
        const weightSum = config.hybridWeights.text + config.hybridWeights.vector;
        if (Math.abs(weightSum - 1.0) > 0.001) {
            setError('Hybrid weights must sum to 1.0');
            return;
        }

        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const response = await fetch('http://localhost:3000/api/admin/search-config', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(config),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.details || 'Failed to update config');
            }

            setSuccess('Configuration updated successfully!');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error updating config');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field: string, value: any) => {
        if (!config) return;

        if (field.startsWith('weights.')) {
            const type = field.split('.')[1] as 'text' | 'vector';
            setConfig({
                ...config,
                hybridWeights: {
                    ...config.hybridWeights,
                    [type]: parseFloat(value)
                }
            });
        } else {
            setConfig({
                ...config,
                [field]: parseFloat(value)
            });
        }
    };

    if (loading && !config) return <div>Loading config...</div>;

    return (
        <div className="container">
            <h1>Admin Configuration</h1>

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message" style={{ color: 'green', marginBottom: '1rem' }}>{success}</div>}

            {config && (
                <form onSubmit={handleUpdate} className="admin-form">
                    <div className="form-group">
                        <h3>Hybrid Search Weights (Must sum to 1.0)</h3>
                        <label>
                            Text Weight:
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="1"
                                value={config.hybridWeights.text}
                                onChange={(e) => handleChange('weights.text', e.target.value)}
                            />
                        </label>
                        <label>
                            Vector Weight:
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="1"
                                value={config.hybridWeights.vector}
                                onChange={(e) => handleChange('weights.vector', e.target.value)}
                            />
                        </label>
                        <p>Sum: {(config.hybridWeights.text + config.hybridWeights.vector).toFixed(1)}</p>
                    </div>

                    <div className="form-group">
                        <label>
                            Similarity Threshold (0-1):
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="1"
                                value={config.similarity}
                                onChange={(e) => handleChange('similarity', e.target.value)}
                            />
                        </label>
                    </div>

                    <div className="form-group">
                        <label>
                            Result Limit:
                            <input
                                type="number"
                                min="1"
                                value={config.limits}
                                onChange={(e) => handleChange('limits', e.target.value)}
                            />
                        </label>
                    </div>

                    <button type="submit" disabled={loading} className="search-button">
                        {loading ? 'Saving...' : 'Save Configuration'}
                    </button>
                </form>
            )}
        </div>
    );
}
