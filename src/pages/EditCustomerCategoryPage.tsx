import { useParams } from "react-router-dom";
import {
  CustomerCategory,
  CustomerCategoryService,
  CustomerCategoryServiceImpl,
} from "../services/customerCategory.service";
import { useEffect, useState } from "react";
import CustomerCategoryForm from "../components/customer-categories/CustomerCategoryForm";
import Spinner from "../components/Spinner";

function useEditCategory() {
  const { categoryId } = useParams();
  const categoryService: CustomerCategoryService =
    new CustomerCategoryServiceImpl();
  const [category, setCategory] = useState<CustomerCategory>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    categoryService
      .findById(+categoryId)
      .then((data) => setCategory(data))
      .finally(() => setLoading(false));
  }, []);

  return { category, loading };
}

export default function EditCustomerCategoryPage() {
  const { category, loading } = useEditCategory();

  return (
    <div>
      <header className="pb-4 mb-8 border-b border-neutral-200 flex justify-between">
        <h1 className="text-3xl font-extrabold text-neutral-900 mb-2">
          Editar categoría
        </h1>
      </header>
      <h2 className="text-2xl font-bold text-neutral-900 mb-4">
        Formulario de edición
      </h2>
      {loading ? <Spinner /> : <CustomerCategoryForm category={category} />}
    </div>
  );
}
