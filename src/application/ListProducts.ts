import { Product } from "../domain/entities/Product";
import { ProductRepository } from "../domain/repositories/ProductRepository";

export class ListProducts {
    constructor(private productRepository: ProductRepository) { }

    async execute(): Promise<Product[]> {
        return this.productRepository.findAll();
    }
}
