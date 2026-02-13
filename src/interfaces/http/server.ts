import { createApp } from './app';
import dotenv from 'dotenv';
import { MongoProductRepository } from '../../infrastructure/repositories/MongoProductRepository';
import { ListProducts } from '../../application/ListProducts';
import { GeminiEmbeddingService } from '../../infrastructure/services/GeminiEmbeddingService';
import { OramaIndexingService } from '../../infrastructure/services/OramaIndexingService';
import { SearchConfigurationService } from '../../application/SearchConfigurationService';

dotenv.config();

const PORT = 3000;

async function startServer() {
    try {
        // Initialize dependencies
        const productRepository = new MongoProductRepository();
        const listProducts = new ListProducts(productRepository);
        const geminiEmbeddingService = new GeminiEmbeddingService();
        const searchConfigService = new SearchConfigurationService();
        const oramaIndexingService = new OramaIndexingService(listProducts, geminiEmbeddingService, searchConfigService);

        // Perform indexing - this might take a while, but it's essential
        console.log("Initializing Orama indexing...");
        await oramaIndexingService.indexProducts();

        const app = createApp(oramaIndexingService, searchConfigService);

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

startServer();
