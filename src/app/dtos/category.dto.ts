/**
 * Decorators funciona para validar las clases.
 * Hay que instalar reflect-metadata y activarlo en tsconfig.json
 * Luego importar 'reflect-metadata' al inicio de la app (index.ts)
 * class-validator usa reflect-metadata internamente.
 * y con class-transformer nos aydua a transformar objetos planos en instancias de clases.
 * tambien a validar objetos. con datos entrantes (req.body) como tarjeta de credito, email, etc.
 *
 * los que inician con mayuscula son Decorators.
 * y los que inician con minuscula son funciones.
 * nota: los decoradores no nos aseguran que el objeto sea valido hasta que llamemos a la funcion validate o validateOrReject,
 * puedes leer la doc en: https://github.com/typestack/class-validator
 */
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsUrl,
  Length,
  validate,
  validateOrReject,
} from "class-validator";

import { AccessType, type Category } from "../models/category.model.js";

export interface ICreateCategoryDto extends Omit<Category, "id"> {}
export class CreateCategoryDto implements ICreateCategoryDto {
  @IsNotEmpty()
  @Length(4, 140)
  name!: string;

  @IsUrl()
  @IsNotEmpty()
  image!: string;

  @IsOptional()
  @IsEnum(AccessType)
  access?: AccessType | undefined;
}

(async () => {
  try {
    const dto = new CreateCategoryDto();
    dto.name = "aqwqwqw";
    dto.image = "https://api.escuelajs.co/api/v1/products";
    await validateOrReject(dto);
  } catch (error) {
    console.log(error);
  }
})();
