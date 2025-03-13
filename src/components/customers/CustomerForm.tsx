import { ChangeEvent, FC, FormEvent, useEffect, useState } from "react";
import {
  CustomerCategory,
  CustomerCategoryService,
  CustomerCategoryServiceImpl,
} from "../../services/customerCategory.service";
import {
  CreateCustomerDto,
  Customer,
  CustomerPriority,
  CustomerService,
  CustomerServiceImpl,
} from "../../services/customer.service";
import { useNavigate } from "react-router-dom";

interface CustomerFormProps {
  customer?: Customer;
}

function useCreateCustomer({ customer }: Pick<CustomerFormProps, "customer">) {
  const navigate = useNavigate();
  const customerService: CustomerService = new CustomerServiceImpl();
  const categoryService: CustomerCategoryService =
    new CustomerCategoryServiceImpl();
  const [categories, setCategories] = useState<CustomerCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    customerCategoryId: customer?.customerCategoryId.toString() ?? "",
    name: customer?.name ?? "",
    taxId: customer?.taxId ?? "",
    activity: customer?.activity ?? "",
    contact: customer?.contact ?? "",
    cellphone: customer?.cellphone ?? "",
    email: customer?.email ?? "",
    address: customer?.address ?? "",
    latitude: customer?.latitude?.toString() ?? "",
    longitude: customer?.longitude?.toString() ?? "",
    birthDate: customer?.birthDate?.toLocaleDateString("af-AZ") ?? "",
    creditLimit: customer?.creditLimit ?? "",
    priority: customer?.priority ?? "MEDIA",
    status: customer?.status ?? true,
  });

  useEffect(() => {
    setLoading(true);
    categoryService
      .findAll()
      .then((data) => setCategories(data))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? e.target.checked : value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const {
      customerCategoryId,
      latitude,
      longitude,
      birthDate,
      creditLimit,
      priority,
      activity,
      contact,
      cellphone,
      email,
      address,
      ...dto
    } = formData;
    const data: CreateCustomerDto = {
      customerCategoryId: +customerCategoryId,
      latitude: latitude ? +latitude : undefined,
      longitude: longitude ? +longitude : undefined,
      birthDate: birthDate ? new Date(birthDate) : undefined,
      creditLimit: creditLimit ? +creditLimit : undefined,
      activity: activity ? activity : undefined,
      contact: contact ? contact : undefined,
      cellphone: cellphone ? cellphone : undefined,
      email: email ? email : undefined,
      address: address ? address : undefined,
      priority: priority as CustomerPriority,
      ...dto,
    };
    const fn = customer?.id
      ? customerService.edit(customer.id, data)
      : customerService.create(data);
    fn.then(() => {
      setLoading(false);
      navigate("/customers");
    });
  };

  return {
    categories,
    loading,
    priorities: ["ALTA", "MEDIA", "BAJA"],
    formData,
    handleChange,
    handleSubmit,
  };
}

const CustomerForm: FC<CustomerFormProps> = ({ customer }) => {
  const {
    categories,
    loading,
    priorities,
    formData,
    handleChange,
    handleSubmit,
  } = useCreateCustomer({ customer });

  return (
    <div className="relative px-5 py-3 overflow-x-auto shadow-md sm:rounded-lg">
      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 mb-6 md:grid-cols-3">
          <div>
            <label
              htmlFor="customerCategoryId"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Categoría del Cliente *
            </label>
            <select
              id="customerCategoryId"
              name="customerCategoryId"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              value={formData.customerCategoryId}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Seleccione una categoría
              </option>
              {categories.map(({ id, description }) => (
                <option key={id} value={id}>
                  {description}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="name"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Nombre del Cliente *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="John"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label
              htmlFor="taxId"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              TAX Id *
            </label>
            <input
              type="text"
              id="taxId"
              name="taxId"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Doe"
              value={formData.taxId}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label
              htmlFor="activity"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Actividad Económica
            </label>
            <input
              type="text"
              id="activity"
              name="activity"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Flowbite"
              value={formData.activity}
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="contact"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Persona de Contacto
            </label>
            <input
              type="tel"
              id="contact"
              name="contact"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder=""
              value={formData.contact}
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="cellphone"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Celular
            </label>
            <input
              type="tel"
              id="cellphone"
              name="cellphone"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="123-45-678"
              pattern="[0-9]{6,}"
              value={formData.cellphone}
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="prueba@gmail.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="address"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Dirección
            </label>
            <input
              type="text"
              id="address"
              name="address"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Avenida entre calle #456"
              value={formData.address}
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="latitude"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Latitud
            </label>
            <input
              type="number"
              id="latitude"
              name="latitude"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder=""
              value={formData.latitude}
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="longitude"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Longitud
            </label>
            <input
              type="number"
              id="longitude"
              name="longitude"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder=""
              value={formData.longitude}
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="birthDate"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Fecha de nacimiento
            </label>
            <input
              type="date"
              id="birthDate"
              name="birthDate"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder=""
              value={formData.birthDate}
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="creditLimit"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Límite de Crédito (Bs.)
            </label>
            <input
              type="number"
              id="creditLimit"
              name="creditLimit"
              step="0.01"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder=""
              value={formData.creditLimit}
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="priority"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Prioridad del Cliente
            </label>
            <select
              id="priority"
              name="priority"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              value={formData.priority}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Seleccione una prioridad
              </option>
              {priorities.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-6">
            <span className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Estado del Cliente
            </span>
            <div className="flex items-end">
              <div className="flex items-center h-5">
                <input
                  id="status"
                  name="status"
                  type="checkbox"
                  className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                  checked={formData.status}
                  onChange={handleChange}
                />
              </div>
              <label
                htmlFor="status"
                className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
              >
                Activo
              </label>
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          disabled={loading && !categories.length}
        >
          {customer?.id ? "Editar" : "Crear"} cliente
        </button>
      </form>
    </div>
  );
};

export default CustomerForm;
