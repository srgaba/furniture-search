import express from 'express';
import cors from 'cors';
import { createRoutes } from './routes';
import { OramaIndexingService } from '../../infrastructure/services/OramaIndexingService';

import { SearchConfigurationService } from '../../application/SearchConfigurationService';

export const createApp = (oramaIndexingService: OramaIndexingService, searchConfigService: SearchConfigurationService) => {
    const app = express();

    app.use(cors());
    app.use(express.json({ limit: '50mb' }));

    app.use('/api', createRoutes(oramaIndexingService, searchConfigService));

    app.get('/health', (req, res) => {
        res.json({ status: 'ok' });
    });

    return app;
};
