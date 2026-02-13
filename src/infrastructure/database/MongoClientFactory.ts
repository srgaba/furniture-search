import { MongoClient, ServerApiVersion, Db } from 'mongodb';

export class MongoClientFactory {
    private static client: MongoClient;
    private static db: Db;
    private static readonly URI = "mongodb+srv://catalog-readonly:vcRvxWHQSKUEwd7V@catalog.sontifs.mongodb.net/catalog";
    private static readonly DB_NAME = "catalog";

    private constructor() { }

    public static async getDb(): Promise<Db> {
        if (!this.client) {
            this.client = new MongoClient(this.URI, {
                serverApi: {
                    version: ServerApiVersion.v1,
                    strict: true,
                    deprecationErrors: true,
                },
                serverSelectionTimeoutMS: 5000,
                connectTimeoutMS: 5000
            });
            await this.client.connect();
            this.db = this.client.db(this.DB_NAME);
            console.log("✅ Connected to MongoDB");
        }
        return this.db;
    }

    public static async close(): Promise<void> {
        if (this.client) {
            await this.client.close();
            console.log("👋 MongoDB Connection closed");
        }
    }
}
