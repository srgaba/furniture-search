import { Router } from 'express';
import { SearchController } from '../controllers/SearchController';
import { AdminController } from '../controllers/AdminController';
import { SearchProductsByImage } from '../../../application/SearchProductsByImage';
import { GeminiGenerativeService } from '../../../infrastructure/services/GeminiGenerativeService';
import { OramaIndexingService } from '../../../infrastructure/services/OramaIndexingService';
import { SearchConfigurationService } from '../../../application/SearchConfigurationService';

export const createRoutes = (oramaIndexingService: OramaIndexingService, searchConfigService: SearchConfigurationService) => {
    const router = Router();

    // Dependencies
    // Dependencies
    const geminiGenerativeService = new GeminiGenerativeService();
    const searchProductsByImage = new SearchProductsByImage(geminiGenerativeService, oramaIndexingService);
    const searchController = new SearchController(searchProductsByImage);
    const adminController = new AdminController(searchConfigService);

    // Routes
    router.post('/search/image', (req, res) => searchController.searchByImage(req, res));
    router.post('/admin/search-config', (req, res) => adminController.updateSearchConfig(req, res));
    router.get('/admin/search-config', (req, res) => adminController.getSearchConfig(req, res));

    router.get('/', (req, res) => {
        res.json({ message: 'Welcome to Furniture Search API' });
    });

    return router;
};
