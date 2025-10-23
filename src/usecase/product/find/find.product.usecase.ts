import ProductRepositoryInterface from "../../../domain/product/repository/product-repository.interface";
import {
  InputFindProductDto,
  OutputFindProductDto,
} from "./find.product.dto";

export default class FindProductUseCase {
  private procuctRepository: ProductRepositoryInterface;

  constructor(procuctRepository: ProductRepositoryInterface) {
    this.procuctRepository = procuctRepository;
  }

  async execute(input: InputFindProductDto): Promise<OutputFindProductDto> {
    const customer = await this.procuctRepository.find(input.id);

    return {
      id: customer.id,
      name: customer.name,
      price: customer.price,
    };
  }
}
