import { FC } from "react";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import Table, { TableCell, TableRow } from "../Table";
import { NavLink, useNavigate } from "react-router-dom";
import { useModalStore } from "../../stores/modal.store";
import { FaExclamationTriangle } from "react-icons/fa";
import {
  CustomerCategory,
  CustomerCategoryService,
  CustomerCategoryServiceImpl,
} from "../../services/customerCategory.service";

const TABLE_HEADER = ["Descripción", "Iniciales", "UUID", "Acciones"];

interface CustomersCategoryTableProps {
  categories: CustomerCategory[];
}

const CustomerCategoriesTable: FC<CustomersCategoryTableProps> = ({
  categories,
}) => {
  const categoryService: CustomerCategoryService =
    new CustomerCategoryServiceImpl();
  const navigate = useNavigate();
  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);

  const deleteCategory = (id: number) => async () => {
    categoryService.deleteById(id).then(() => {
      closeModal();
      navigate(0);
    });
  };

  return (
    <Table header={TABLE_HEADER}>
      {categories.map(({ id, description, initials, uuid }) => (
        <TableRow key={id}>
          <TableCell className="font-medium text-neutral-900 whitespace-nowrap">
            {description}
          </TableCell>
          <TableCell className={`${!initials && "text-neutral-300"}`}>
            {initials ?? "No registrado"}
          </TableCell>
          <TableCell className={`${!uuid && "text-neutral-300"}`}>
            {uuid ?? "No especificado"}
          </TableCell>
          <TableCell>
            <NavLink
              to={`/customer-categories/${id}/edit`}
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
                  title: "Eliminar categoría",
                  body: (
                    <div className="flex gap-6">
                      <FaExclamationTriangle className="text-amber-400 size-16" />
                      <div>
                        <p className="text-lg leading-relaxed text-gray-500 dark:text-gray-400">
                          ¿Seguro que quiere eliminar la categoría{" "}
                          <strong>{description}</strong>?
                        </p>
                        <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                          Una vez eliminado la categoría, la misma no podrá ser
                          restaurada.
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
                        onClick={deleteCategory(id)}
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
      ))}
    </Table>
  );
};

export default CustomerCategoriesTable;
