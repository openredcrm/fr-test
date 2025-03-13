import { UUID } from "crypto";
import { CustomerCategoryResponseDto } from "./customerCategory.service";
import { api, ApiResponse, Pagination } from ".";

type CustomerId = number;
type CategoryId = number;

export type CustomerPriority = "ALTA" | "MEDIA" | "BAJA";

interface CustomerResponseDto {
  id: number;
  customerCategoryId: number;
  name: string;
  taxId: string;
  activity?: string;
  contact?: string;
  cellphone?: string;
  email?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  birthDate?: string;
  creditLimit: string;
  status: number;
  uuid: string;
  createdAt: string;
  updatedAt: string;
  priority: string;
  customerCategory: CustomerCategoryResponseDto;
}

export interface CreateCustomerDto {
  customerCategoryId: number;
  name: string;
  taxId: string;
  activity?: string;
  contact?: string;
  cellphone?: string;
  email?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  birthDate?: Date;
  creditLimit?: number;
  status?: boolean;
  priority?: CustomerPriority;
}

export interface UpdateCustomerDto extends CreateCustomerDto {}

export interface Customer
  extends Omit<
    CustomerResponseDto,
    | "id"
    | "customerCategoryId"
    | "birthDate"
    | "status"
    | "uuid"
    | "createdAt"
    | "updatedAt"
    | "priority"
  > {
  id: CustomerId;
  customerCategoryId: CategoryId;
  birthDate?: Date;
  status: boolean;
  uuid: UUID;
  createdAt: Date;
  updatedAt: Date;
  priority: CustomerPriority;
}

export interface CustomerService {
  findById(id: number): Promise<Customer>;
  findAll(pagination: Pagination): Promise<Customer[]>;
  create(dto: CreateCustomerDto): Promise<Pick<Customer, "id" | "name">>;
  edit(id: number, dto: UpdateCustomerDto): Promise<Customer>;
  deleteById(id: number): Promise<void>;
}

export class CustomerServiceImpl implements CustomerService {
  private mapper: CustomerMapper;

  constructor() {
    this.mapper = new CustomerMapper();
  }

  async findById(id: number) {
    const response = await api
      .get<CustomerResponseDto>(`/customers/${id}`)
      .then(({ data }) => data);
    return this.mapper.customerResponseDtoToCustomer(response);
  }

  async findAll() {
    const response = await api
      .get<ApiResponse<{ customers: { customer: CustomerResponseDto }[] }>>(
        "/customers"
      )
      .then(({ data }) => data.data.customers);
    return response.map(({ customer }) =>
      this.mapper.customerResponseDtoToCustomer(customer)
    );
  }

  async create<T = Pick<Customer, "id" | "name">>(dto: CreateCustomerDto) {
    return await api
      .post<ApiResponse<T>>("/customers", dto)
      .then(({ data }) => data.data);
  }

  async edit(id: number, dto: UpdateCustomerDto) {
    const response = await api
      .put<CustomerResponseDto>(`/customers/${id}`, dto)
      .then(({ data }) => data);
    return this.mapper.customerResponseDtoToCustomer(response);
  }

  async deleteById(id: number) {
    await api.delete(`/customers/${id}`);
  }
}

class CustomerMapper {
  customerResponseDtoToCustomer(dto: CustomerResponseDto): Customer {
    const {
      id,
      customerCategoryId,
      birthDate,
      status,
      uuid,
      createdAt,
      updatedAt,
      priority,
      ...rest
    } = dto;
    return {
      ...rest,
      id: id as CategoryId,
      customerCategoryId: customerCategoryId as CategoryId,
      birthDate: birthDate ? new Date(birthDate) : undefined,
      status: !!status,
      uuid: uuid as UUID,
      createdAt: new Date(createdAt),
      updatedAt: new Date(updatedAt),
      priority: priority as CustomerPriority,
    };
  }
}
