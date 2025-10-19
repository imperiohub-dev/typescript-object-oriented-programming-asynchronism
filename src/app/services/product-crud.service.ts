import type { UpdateProductDto } from "../dtos/product.dto.js";
import type { Product } from "../models/product.model.js";
import { BaseHttpService } from "./base-http.service.js";
import { ProductHttpService } from "./product-http2.service.js";

export class ProductCRUDService {
  private url = "https://api.escuelajs.co/api/v1/products";
  private http = new ProductHttpService(this.url);

  async update(id: Product["id"], dto: UpdateProductDto) {
    // permisos
    // logica
    return this.http.update(id, dto);
  }
}
