import { GeminiGenerativeService } from '../infrastructure/services/GeminiGenerativeService';
import { OramaIndexingService } from '../infrastructure/services/OramaIndexingService';

export class SearchProductsByImage {
    constructor(
        private readonly geminiService: GeminiGenerativeService,
        private readonly oramaService: OramaIndexingService
    ) { }

    async execute(imageBase64: string): Promise<any> {
        const query = await this.geminiService.generateSearchQuery(imageBase64);
        const results = await this.oramaService.search(query);
        return {
            generatedQuery: query,
            results: results
        };
    }
}
