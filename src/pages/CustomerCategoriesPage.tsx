import { NavLink, useSearchParams } from "react-router-dom";
import {
  CustomerCategory,
  CustomerCategoryService,
  CustomerCategoryServiceImpl,
} from "../services/customerCategory.service";
import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import { FaPuzzlePiece } from "react-icons/fa";
import CustomerCategoriesTable from "../components/customer-categories/CustomerCategoriesTable";

function useCategory() {
  const [searchParams] = useSearchParams();
  const page = searchParams.get("page") ?? 1;
  const limit = searchParams.get("limit") ?? 10;

  const categoryService: CustomerCategoryService =
    new CustomerCategoryServiceImpl();
  const [categories, setCategories] = useState<CustomerCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    categoryService
      .findAll({ page: +page, limit: +limit }, true)
      .then((data) => {
        setCategories(data);
      })
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading, page, limit };
}

export default function CustomerCategoriesPage() {
  const { categories, loading } = useCategory();

  return (
    <div>
      <header className="pb-4 mb-8 border-b border-neutral-200 flex justify-between items-start">
        <h1 className="text-3xl font-extrabold text-neutral-900 mb-2">
          Categorías
        </h1>
        {categories.length !== 0 && (
          <NavLink
            to="/customer-categories/new"
            className="block focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5"
          >
            Crear categoría
          </NavLink>
        )}
      </header>
      {loading ? (
        <div className="flex justify-center">
          <Spinner />
        </div>
      ) : (
        <>
          {categories.length === 0 ? (
            <section className="flex flex-col items-center gap-3">
              <FaPuzzlePiece className="text-neutral-300 size-32" />
              <p className="text-lg font-medium text-neutral-900">
                No existen categorías creadas
              </p>
              <p className="text-neutral-500">Crea una nueva categoría</p>
              <NavLink
                to="/customer-categories/new"
                className="block focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5"
              >
                Crear categoría
              </NavLink>
            </section>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                Categorías creadas
              </h2>
              <CustomerCategoriesTable categories={categories} />
            </>
          )}
        </>
      )}
    </div>
  );
}
