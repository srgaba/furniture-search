import { Request, Response } from 'express';
import { SearchConfigurationService } from '../../../application/SearchConfigurationService';

export class AdminController {
    constructor(private readonly searchConfigService: SearchConfigurationService) { }

    updateSearchConfig(req: Request, res: Response): void {
        try {
            const configUpdates = req.body;
            this.searchConfigService.updateSearchConfig(configUpdates);

            res.status(200).json({
                message: 'Search configuration updated successfully',
                currentConfig: this.searchConfigService.getSearchConfig()
            });

        } catch (error) {
            res.status(400).json({
                error: 'Failed to update search configuration',
                details: (error as Error).message
            });
        }
    }

    getSearchConfig(req: Request, res: Response): void {
        const config = this.searchConfigService.getSearchConfig();
        res.status(200).json(config);
    }
}
