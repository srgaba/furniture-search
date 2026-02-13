import { Product } from "../../domain/entities/Product";
import { ProductRepository } from "../../domain/repositories/ProductRepository";
import { MongoClientFactory } from "../database/MongoClientFactory";

export class MongoProductRepository implements ProductRepository {
    private readonly COLLECTION_NAME = "products";

    async findAll(): Promise<Product[]> {
        const db = await MongoClientFactory.getDb();
        const collection = db.collection(this.COLLECTION_NAME);
        const documents = await collection.find({}).toArray();

        return documents.map(doc => ({
            _id: doc._id.toString(),
            title: doc.title,
            description: doc.description,
            category: doc.category,
            type: doc.type,
            price: doc.price,
            width: doc.width,
            height: doc.height,
            depth: doc.depth
        }));
    }
}
