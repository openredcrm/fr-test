import type { FC, ReactElement, ReactNode } from "react";

interface TableProps {
  header: string[];
  children?: ReactNode;
}
const Table: FC<TableProps> = ({ header, children }) => {
  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-neutral-500">
        <thead className="text-xs text-neutral-700 uppercase bg-gray-50">
          <tr>
            {header.map((column, i) => (
              <th key={i} scope="col" className="px-6 py-3">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
      <nav
        className="flex items-center flex-column flex-wrap md:flex-row justify-between py-4 px-5"
        aria-label="Table navigation"
      >
        <span className="text-sm font-normal text-neutral-500 mb-4 md:mb-0 block w-full md:inline md:w-auto">
          Mostrando <span className="font-semibold text-neutral-900">1-10</span>{" "}
          de <span className="font-semibold text-neutral-900">1000</span>
        </span>
        <ul className="inline-flex -space-x-px rtl:space-x-reverse text-sm h-8">
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 ms-0 leading-tight text-neutral-500 bg-white border border-neutral-300 rounded-s-lg hover:bg-neutral-100 hover:text-neutral-700"
            >
              Anterior
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 leading-tight text-neutral-500 bg-white border border-neutral-300 hover:bg-neutral-100 hover:text-neutral-700"
            >
              1
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 leading-tight text-neutral-500 bg-white border border-neutral-300 hover:bg-neutral-100 hover:text-neutral-700"
            >
              2
            </a>
          </li>
          <li>
            <a
              href="#"
              aria-current="page"
              className="flex items-center justify-center px-3 h-8 text-blue-600 border border-neutral-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700"
            >
              3
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 leading-tight text-neutral-500 bg-white border border-neutral-300 hover:bg-neutral-100 hover:text-neutral-700"
            >
              4
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 leading-tight text-neutral-500 bg-white border border-neutral-300 hover:bg-neutral-100 hover:text-neutral-700"
            >
              5
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center justify-center px-3 h-8 leading-tight text-neutral-500 bg-white border border-neutral-300 rounded-e-lg hover:bg-neutral-100 hover:text-neutral-700"
            >
              Siguiente
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

interface TableRowProps {
  children?: ReactElement<TableCellProps[]>[];
}
const TableRow: FC<TableRowProps> = ({ children }) => {
  return (
    <tr className="bg-white border-b border-neutral-200 hover:bg-gray-50">
      {children}
    </tr>
  );
};

interface TableCellProps {
  className?: string;
  children?: ReactNode;
}
const TableCell: FC<TableCellProps> = ({ className, children }) => {
  return <td className={`px-6 py-4 ${className}`}>{children}</td>;
};

export { TableRow, TableCell };

export default Table;
