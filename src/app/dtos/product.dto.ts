import type { Product } from "./../models/product.model.js";
import type { Category } from "./../models/category.model.js";
// Omit excluye las propiedades indicadas del tipo
export interface CreateProductDto extends Omit<Product, "id" | "category"> {
  categoryId: Category["id"];
}
// partial hace que todas las propiedades sean opcionales
export interface UpdateProductDto extends Partial<CreateProductDto> {}
