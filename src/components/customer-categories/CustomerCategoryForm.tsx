import { ChangeEvent, FC, FormEvent, useState } from "react";
import {
  CustomerCategory,
  CustomerCategoryService,
  CustomerCategoryServiceImpl,
} from "../../services/customerCategory.service";
import { useNavigate } from "react-router-dom";

interface CustomerCategoryFormProps {
  category?: CustomerCategory;
}

function useCreateCustomerCategory({
  category,
}: Pick<CustomerCategoryFormProps, "category">) {
  const navigate = useNavigate();
  const categoryService: CustomerCategoryService =
    new CustomerCategoryServiceImpl();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    description: category?.description ?? "",
    initials: category?.initials ?? "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const fn = category?.id
      ? categoryService.edit(category.id, formData)
      : categoryService.create(formData);
    fn.then(() => {
      setLoading(false);
      navigate("/customer-categories");
    });
  };

  return {
    loading,
    formData,
    handleChange,
    handleSubmit,
  };
}

const CustomerCategoryForm: FC<CustomerCategoryFormProps> = ({ category }) => {
  const { loading, formData, handleChange, handleSubmit } =
    useCreateCustomerCategory({ category });

  return (
    <div className="relative px-5 py-3 overflow-x-auto shadow-md sm:rounded-lg">
      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 mb-6 md:grid-cols-3">
          <div>
            <label
              htmlFor="description"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Descripción de Categoría *
            </label>
            <input
              type="text"
              id="description"
              name="description"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              minLength={3}
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label
              htmlFor="initials"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Iniciales *
            </label>
            <input
              type="text"
              id="initials"
              name="initials"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              minLength={3}
              maxLength={3}
              value={formData.initials}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          disabled={loading}
        >
          {category?.id ? "Editar" : "Crear"} categoría
        </button>
      </form>
    </div>
  );
};

export default CustomerCategoryForm;
