import { useParams } from "react-router-dom";
import {
  Customer,
  CustomerService,
  CustomerServiceImpl,
} from "../services/customer.service";
import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import CustomerForm from "../components/customers/CustomerForm";

function useEditCustomer() {
  const { customerId } = useParams();
  const customerService: CustomerService = new CustomerServiceImpl();
  const [customer, setCustomer] = useState<Customer>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    customerService
      .findById(+customerId)
      .then((data) => setCustomer(data))
      .finally(() => setLoading(false));
  }, []);

  return { customer, loading };
}

export default function EditCustomerPage() {
  const { customer, loading } = useEditCustomer();

  return (
    <div>
      <header className="pb-4 mb-8 border-b border-neutral-200 flex justify-between">
        <h1 className="text-3xl font-extrabold text-neutral-900 mb-2">
          Editar cliente
        </h1>
      </header>
      <h2 className="text-2xl font-bold text-neutral-900 mb-4">
        Formulario de edición
      </h2>
      {loading ? <Spinner /> : <CustomerForm customer={customer} />}
    </div>
  );
}
