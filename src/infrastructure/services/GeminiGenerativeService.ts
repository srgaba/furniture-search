import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage } from "@langchain/core/messages";

export class GeminiGenerativeService {
    private model: ChatGoogleGenerativeAI;

    constructor() {
        this.model = new ChatGoogleGenerativeAI({
            apiKey: process.env.GOOGLE_API_KEY,
            model: "gemini-3-pro-preview",
        });
    }

    async generateSearchQuery(imageBase64: string): Promise<string> {
        const imageUrl = imageBase64.startsWith('data:')
            ? imageBase64
            : `data:image/jpeg;base64,${imageBase64}`;

        const message = new HumanMessage({
            content: [
                {
                    type: "text",
                    text: "Analyze this image and generate a concise search query that describes the main furniture item in it. The query should be suitable for searching a product database. Return only the query string.",
                },
                {
                    type: "image_url",
                    image_url: imageUrl,
                },
            ],
        });

        const response = await this.model.invoke([message]);
        return response.content.toString();
    }
}
