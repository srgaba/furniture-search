export interface SearchConfig {
    hybridWeights: {
        text: number;
        vector: number;
    };
    similarity: number;
    limits: number;
}

export class SearchConfigurationService {
    private config: SearchConfig = {
        hybridWeights: {
            text: 0.5,
            vector: 0.5,
        },
        similarity: 0.5,
        limits: 5,
    };

    getSearchConfig(): SearchConfig {
        return { ...this.config };
    }

    updateSearchConfig(newConfig: Partial<SearchConfig>): void {
        const updatedConfig = { ...this.config, ...newConfig };

        if (newConfig.hybridWeights) {
            const sum = newConfig.hybridWeights.text + newConfig.hybridWeights.vector;
            if (Math.abs(sum - 1.0) > 0.001) {
                throw new Error('Hybrid weights must sum to 1.0');
            }
        }
        if (updatedConfig.similarity < 0 || updatedConfig.similarity > 1) {
            throw new Error('Similarity must be between 0 and 1');
        }
        if (updatedConfig.limits <= 0) {
            throw new Error('Limits must be a positive number');
        }

        this.config = updatedConfig;
    }
}
