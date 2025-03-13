import { UUID } from "crypto";
import { api, ApiResponse, Pagination } from ".";

export interface CustomerCategoryResponseDto {
  id: number;
  description: string;
  initials: string;
  uuid: string;
}

export interface CreateCustomerCategoryDto
  extends Pick<CustomerCategoryResponseDto, "description" | "initials"> {}
export interface UpdateCustomerCategoryDto
  extends Partial<CreateCustomerCategoryDto> {}

export interface CustomerCategory
  extends Pick<CustomerCategoryResponseDto, "id" | "description"> {
  initials?: string;
  uuid?: UUID;
}

export interface CustomerCategoryService {
  findById(id: number): Promise<CustomerCategory>;
  findAll(pagination?: Pagination, full?: boolean): Promise<CustomerCategory[]>;
  create(dto: CreateCustomerCategoryDto): Promise<CustomerCategory>;
  edit(id: number, dto: UpdateCustomerCategoryDto): Promise<CustomerCategory>;
  deleteById(id: number): Promise<void>;
}

export class CustomerCategoryServiceImpl implements CustomerCategoryService {
  private mapper: CustomerCategoryMapper;

  constructor() {
    this.mapper = new CustomerCategoryMapper();
  }

  async findById(id: number) {
    const response = await api
      .get<CustomerCategoryResponseDto>(`/customer-categories/${id}`)
      .then(({ data }) => data);
    return this.mapper.customerCategoryResponseDtoToCustomerCategory(
      response,
      true
    );
  }

  async findAll(_pagination: Pagination, full: boolean = false) {
    const response = await api
      .get<ApiResponse<{ categories: CustomerCategoryResponseDto[] }>>(
        "/customer-categories"
      )
      .then(({ data: { data } }) => data.categories);
    return response.map((dto) =>
      this.mapper.customerCategoryResponseDtoToCustomerCategory(dto, full)
    );
  }

  async create(dto: CreateCustomerCategoryDto) {
    return await api
      .post<ApiResponse<CustomerCategory>>("/customer-categories", dto)
      .then(({ data }) => data.data);
  }

  async edit(id: number, dto: UpdateCustomerCategoryDto) {
    return await api
      .put<CustomerCategory>(`/customer-categories/${id}`, dto)
      .then(({ data }) => data);
  }

  async deleteById(id: number) {
    await api.delete(`/customer-categories/${id}`);
  }
}

class CustomerCategoryMapper {
  customerCategoryResponseDtoToCustomerCategory(
    dto: CustomerCategoryResponseDto,
    full = false
  ): CustomerCategory {
    const { id, description, initials, uuid } = dto;
    if (!full) {
      return { id, description };
    }
    return { id, description, initials, uuid: uuid as UUID };
  }
}
