import { FC } from "react";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import {
  Customer,
  CustomerService,
  CustomerServiceImpl,
} from "../../services/customer.service";
import Table, { TableCell, TableRow } from "../Table";
import Badge, { BadgeColor } from "../Badge";
import { NavLink, useNavigate } from "react-router-dom";
import { useModalStore } from "../../stores/modal.store";
import { FaExclamationTriangle } from "react-icons/fa";

const TABLE_HEADER = [
  "Nombre",
  "Categoría",
  "Actividad",
  "Contacto",
  "Celular",
  "Correo electrónico",
  "Crédito",
  "Estado",
  "Prioridad",
  "Acciones",
];

const PRIORITY: Record<string, BadgeColor> = {
  ALTA: "red",
  MEDIA: "yellow",
  BAJA: "green",
};

interface CustomersTableProps {
  customers: Customer[];
}

const CustomersTable: FC<CustomersTableProps> = ({ customers }) => {
  const customerService: CustomerService = new CustomerServiceImpl();
  const navigate = useNavigate();
  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);

  const deleteCustomer = (id: number) => async () => {
    customerService.deleteById(id).then(() => {
      closeModal();
      navigate(0);
    });
  };

  return (
    <Table header={TABLE_HEADER}>
      {customers.map(
        ({
          id,
          name,
          customerCategory,
          activity,
          contact,
          cellphone,
          email,
          creditLimit,
          status,
          priority,
        }) => (
          <TableRow key={id}>
            <TableCell className="font-medium text-neutral-900 whitespace-nowrap">
              {name}
            </TableCell>
            <TableCell>{customerCategory?.description}</TableCell>
            <TableCell className={`${!activity && "text-neutral-300"}`}>
              {activity ?? "No especificado"}
            </TableCell>
            <TableCell className={`${!contact && "text-neutral-300"}`}>
              {contact ?? "N/A"}
            </TableCell>
            <TableCell>
              {cellphone ? (
                <a
                  className="text-blue-500 hover:underline"
                  href={`tel:${cellphone}`}
                >
                  {cellphone}
                </a>
              ) : (
                <span className="text-neutral-300">Sin número</span>
              )}
            </TableCell>
            <TableCell>
              {email ? (
                <a
                  className="text-blue-500 hover:underline"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>
              ) : (
                <span className="text-neutral-300">No registrado</span>
              )}
            </TableCell>
            <TableCell>
              {new Intl.NumberFormat("es-BO", {
                style: "currency",
                currency: "BOB",
              }).format(+creditLimit)}
            </TableCell>
            <TableCell
              className={`font-medium uppercase ${
                status ? "text-green-500" : "text-red-500"
              }`}
            >
              {status ? "Activo" : "Inactivo"}
            </TableCell>
            <TableCell>
              <Badge color={PRIORITY[priority]}>{priority}</Badge>
            </TableCell>
            <TableCell>
              <NavLink
                to={`/customers/${id}/edit`}
                className="text-sky-500 inline-block hover:text-sky-600"
                title="Editar"
              >
                <FaEdit className="size-5" />
              </NavLink>

              <button
                className="ml-4.5 text-rose-500 hover:text-rose-600"
                title="Eliminar"
                onClick={() =>
                  openModal({
                    title: "Eliminar cliente",
                    body: (
                      <div className="flex gap-6">
                        <FaExclamationTriangle className="text-amber-400 size-16" />
                        <div>
                          <p className="text-lg leading-relaxed text-gray-500 dark:text-gray-400">
                            ¿Seguro que quiere eliminar el cliente{" "}
                            <strong>{name}</strong>?
                          </p>
                          <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                            Una vez eliminado el cliente, el mismo no podrá ser
                            restaurado.
                          </p>
                        </div>
                      </div>
                    ),
                    footer: (
                      <>
                        <button
                          data-modal-hide="default-modal"
                          type="button"
                          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                          onClick={deleteCustomer(id)}
                        >
                          Si, eliminar
                        </button>
                        <button
                          data-modal-hide="default-modal"
                          type="button"
                          className="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                          onClick={() => closeModal()}
                        >
                          Cancelar
                        </button>
                      </>
                    ),
                  })
                }
              >
                <FaTrashAlt className="size-5" />
              </button>
            </TableCell>
          </TableRow>
        )
      )}
    </Table>
  );
};

export default CustomersTable;
