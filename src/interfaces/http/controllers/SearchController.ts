import { Request, Response } from 'express';
import { SearchProductsByImage } from '../../../application/SearchProductsByImage';

export class SearchController {
    constructor(private readonly searchProductsByImage: SearchProductsByImage) { }

    async searchByImage(req: Request, res: Response): Promise<void> {
        try {
            const { image } = req.body;

            if (!image) {
                res.status(400).json({ error: 'Image is required (base64 string)' });
                return;
            }

            const result = await this.searchProductsByImage.execute(image);
            res.status(200).json(result);
        } catch (error) {
            console.error('Error searching by image:', error);
            res.status(500).json({ error: 'Internal server error', details: (error as Error).message });
        }
    }
}
