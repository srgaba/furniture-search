import { useState } from 'react'
import '../App.css'

interface SearchResult {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    image?: string;
}

export function SearchPage() {
    const [image, setImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<SearchResult[]>([]);
    const [error, setError] = useState<string | null>(null);

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
                setError(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSearch = async () => {
        if (!image) return;

        setLoading(true);
        setError(null);
        setResults([]);

        try {
            // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
            const base64Image = image.split(',')[1];

            const response = await fetch('http://localhost:3000/api/search/image', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ image: base64Image }),
            });

            if (!response.ok) {
                throw new Error(`Search failed: ${response.statusText}`);
            }

            const data = await response.json();
            console.log('Search results:', data);

            if (data.results && data.results.hits) {
                // Orama returns results in a 'hits' array within the results object
                setResults(data.results.hits.map((hit: any) => hit.document));
            } else if (Array.isArray(data)) {
                setResults(data);
            } else {
                setResults([]);
            }

        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'An error occurred during search');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <h1>Furniture Search</h1>

            <div className="upload-section">
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="file-input"
                />

                {image && (
                    <div className="preview-container">
                        <img src={image} alt="Preview" className="image-preview" />
                    </div>
                )}

                <button
                    onClick={handleSearch}
                    disabled={!image || loading}
                    className="search-button"
                >
                    {loading ? 'Searching...' : 'Search Function'}
                </button>

                {error && <p className="error-message">{error}</p>}
            </div>

            <div className="results-section">
                {results.length > 0 ? (
                    <div className="results-grid">
                        {results.map((item, index) => (
                            <div key={item.id || index} className="result-card">
                                {/* Placeholder for product image if available, else generic icon */}
                                <div className="result-image-placeholder">🪑</div>
                                <h3>{item.name}</h3>
                                <p className="price">${item.price}</p>
                                <p className="description">{item.description}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    !loading && <p>No results found</p>
                )}
            </div>
        </div>
    );
}
