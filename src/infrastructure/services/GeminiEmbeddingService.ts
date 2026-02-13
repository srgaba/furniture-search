import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

const BATCH_SIZE = 100;

export class GeminiEmbeddingService {
    private embeddings: GoogleGenerativeAIEmbeddings;

    constructor() {
        this.embeddings = new GoogleGenerativeAIEmbeddings({
            apiKey: process.env.GOOGLE_API_KEY,
            model: "gemini-embedding-001",
        });
    }

    async generateEmbeddings(texts: string[]): Promise<number[][]> {
        const allEmbeddings: number[][] = [];

        for (let i = 0; i < texts.length; i += BATCH_SIZE) {
            console.log(`Processing batch ${i} to ${i + BATCH_SIZE}`)
            const batch = texts.slice(i, i + BATCH_SIZE);
            const batchEmbeddings = await this.embeddings.embedDocuments(batch);
            allEmbeddings.push(...batchEmbeddings);
            await new Promise(resolve => setTimeout(resolve, 4000));
        }

        return allEmbeddings;
    }
}
