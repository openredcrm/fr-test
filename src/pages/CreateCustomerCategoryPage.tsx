import CustomerCategoryForm from "../components/customer-categories/CustomerCategoryForm";

export default function CreateCustomerCategoryPage() {
  return (
    <div>
      <header className="pb-4 mb-8 border-b border-neutral-200 flex justify-between">
        <h1 className="text-3xl font-extrabold text-neutral-900 mb-2">
          Crear categoría
        </h1>
      </header>
      <h2 className="text-2xl font-bold text-neutral-900 mb-4">
        Formulario de creación
      </h2>
      <CustomerCategoryForm />
    </div>
  );
}
