import { create, insert, search, Orama, Results } from '@orama/orama';
import { Product } from '../../domain/entities/Product';
import { ListProducts } from '../../application/ListProducts';
import { GeminiEmbeddingService } from './GeminiEmbeddingService';
import { SearchConfigurationService } from '../../application/SearchConfigurationService';

export class OramaIndexingService {
    private db: Orama<any> | null = null;

    constructor(
        private readonly listProducts: ListProducts,
        private readonly embeddingService: GeminiEmbeddingService,
        private readonly searchConfigService: SearchConfigurationService
    ) { }

    async indexProducts(): Promise<void> {
        this.db = await create({
            schema: {
                title: 'string',
                description: 'string',
                category: 'string',
                type: 'string',
                price: 'number',
                embedding: 'vector[3072]',
            },
        });

        const products = await this.listProducts.execute();

        if (products.length === 0) {
            return;
        }

        const textsToEmbed = products.map(p => `${p.title} ${p.description}`);
        const embeddings = await this.embeddingService.generateEmbeddings(textsToEmbed);

        let validCount = 0;
        let skippedCount = 0;
        for (let i = 0; i < products.length; i++) {
            const product = products[i];
            const embedding = embeddings[i];

            if (!embedding || embedding.length !== 3072) {
                console.warn(`Skipping product ${product._id}: Invalid embedding dimension ${embedding?.length}`);
                skippedCount++;
                continue;
            }

            await insert(this.db, {
                title: product.title,
                description: product.description,
                category: product.category,
                type: product.type,
                price: product.price,
                embedding: embedding,
                originalId: product._id, // Store original ID for reference
            });
            validCount++;
        }

        if (skippedCount > 0) {
            console.warn(`Skipped ${skippedCount} products due to invalid embedding dimensions.`);
        }
        console.log(`Orama indexing completed successfully. Indexed ${validCount} products.`);
    }

    async search(query: string): Promise<any> {
        if (!this.db) {
            throw new Error('Orama index not initialized.');
        }

        const queryEmbedding = await this.embeddingService.generateEmbeddings([query]);

        if (!queryEmbedding || queryEmbedding.length === 0 || queryEmbedding[0].length === 0) {
            throw new Error('Failed to generate embedding for query.');
        }

        const config = this.searchConfigService.getSearchConfig();

        const results = await search(this.db, {
            term: query,
            vector: {
                value: queryEmbedding[0],
                property: 'embedding'
            },
            properties: ['title', 'description', 'category', 'type'],
            limit: config.limits,
            similarity: config.similarity,
            hybridWeights: config.hybridWeights,
        });

        return results;
    }

    getDb(): Orama<any> | null {
        return this.db;
    }
}
