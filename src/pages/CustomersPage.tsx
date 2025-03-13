import { NavLink, useSearchParams } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import { useEffect, useState } from "react";
import {
  Customer,
  CustomerService,
  CustomerServiceImpl,
} from "../services/customer.service";
import Spinner from "../components/Spinner";
import CustomersTable from "../components/customers/CustomersTable";

function useCustomer() {
  const [searchParams] = useSearchParams();
  const page = searchParams.get("page") ?? 1;
  const limit = searchParams.get("limit") ?? 10;

  const customerService: CustomerService = new CustomerServiceImpl();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    customerService
      .findAll({ page: +page, limit: +limit })
      .then((data) => {
        setCustomers(data);
      })
      .finally(() => setLoading(false));
  }, []);

  return { customers, loading, page, limit };
}

export default function CustomersPage() {
  const { customers, loading } = useCustomer();

  return (
    <div>
      <header className="pb-4 mb-8 border-b border-neutral-200 flex justify-between items-start">
        <h1 className="text-3xl font-extrabold text-neutral-900 mb-2">
          Clientes
        </h1>
        {customers.length !== 0 && (
          <NavLink
            to="/customers/new"
            className="block focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5"
          >
            Crear cliente
          </NavLink>
        )}
      </header>
      {loading ? (
        <div className="flex justify-center">
          <Spinner />
        </div>
      ) : (
        <>
          {customers.length === 0 ? (
            <section className="flex flex-col items-center gap-3">
              <FaUserPlus className="text-neutral-300 size-32" />
              <p className="text-lg font-medium text-neutral-900">
                No existen clientes creados
              </p>
              <p className="text-neutral-500">Crea un nuevo cliente</p>
              <NavLink
                to="/customers/new"
                className="block focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5"
              >
                Crear cliente
              </NavLink>
            </section>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                Clientes creados
              </h2>
              <CustomersTable customers={customers} />
            </>
          )}
        </>
      )}
    </div>
  );
}
