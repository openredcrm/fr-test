import { useNavigate, useLocation, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

function Sidebar() {
  const location = useLocation();
  const currentPath = location.pathname;
  const isActive = (path: string) => currentPath === path;
  const navigate = useNavigate();

  const [isConfigOpen, setIsConfigOpen] = useState(() => {
    const savedState = localStorage.getItem("sidebarConfigOpen");
    return savedState ? JSON.parse(savedState) : false;
  });

  const [isCustomerOpen, setIsCustomerOpen] = useState(() => {
    const savedState = localStorage.getItem("sidebarCustomerOpen");
    return savedState ? JSON.parse(savedState) : false;
  });

  const [isCrmOpen, setIsCrmOpen] = useState(() => {
    const savedState = localStorage.getItem("sidebarCrmOpen");
    return savedState ? JSON.parse(savedState) : false;
  });

  useEffect(() => {
    const shouldConfigOpen =
      currentPath.startsWith("/users") ||
      currentPath.startsWith("/roles") ||
      currentPath.startsWith("/companies") ||
      currentPath.startsWith("/branches") ||
      currentPath.startsWith("/statistical-data");

    const shouldCrmOpen =
      currentPath.startsWith("/boards") ||
      currentPath.startsWith("/customers") ||
      currentPath.startsWith("/calendar");

    setIsConfigOpen(shouldConfigOpen);
    setIsCrmOpen(shouldCrmOpen);

    localStorage.setItem("sidebarConfigOpen", JSON.stringify(shouldConfigOpen));
    localStorage.setItem("sidebarCrmOpen", JSON.stringify(shouldCrmOpen));
  }, [currentPath]);

  const handleConfigToggle = () => {
    const newState = !isConfigOpen;
    setIsConfigOpen(newState);
    localStorage.setItem("sidebarConfigOpen", JSON.stringify(newState));
  };

  const handleCrmToggle = () => {
    const newState = !isCrmOpen;
    setIsCrmOpen(newState);
    localStorage.setItem("sidebarCrmOpen", JSON.stringify(newState));
  };
  return (
    <div
      className="sidebar dark:bg-coal-600 bg-[#2b5ea8] border-r border-r-gray-200 dark:border-r-coal-100 fixed top-0 bottom-0 z-20 hidden lg:flex flex-col items-stretch shrink-0"
      data-drawer="true"
      data-drawer-class="drawer drawer-start top-0 bottom-0"
      data-drawer-enable="true|lg:false"
      id="sidebar"
    >
      <div
        className="sidebar-header hidden lg:flex items-center relative justify-between px-3 lg:px-6 shrink-0"
        id="sidebar_header"
      >
        <a className="dark:hidden" href="/home">
          <img
            className="default-logo min-h-[30px] max-w-[180px] mt-7"
            src="/vite.svg"
          />
        </a>

        <button
          className="btn btn-icon btn-icon-md size-[30px] rounded-lg border border-gray-200 dark:border-gray-300 bg-light text-blue-800 hover:text-gray-700 toggle absolute left-full top-2/4 -translate-x-2/4 -translate-y-2/4"
          data-toggle="body"
          data-toggle-class="sidebar-collapse"
          id="sidebar_toggle"
        >
          <i className="ki-filled ki-black-left-line toggle-active:rotate-180 transition-all duration-300"></i>
        </button>
      </div>
      <div
        className="sidebar-content flex grow shrink-0 py-5 pr-2"
        id="sidebar_content"
      >
        <div
          className="scrollable-y-hover grow shrink-0 flex pl-2 lg:pl-5 pr-1 lg:pr-3"
          data-scrollable="true"
          data-scrollable-dependencies="#sidebar_header"
          data-scrollable-height="auto"
          data-scrollable-offset="0px"
          data-scrollable-wrappers="#sidebar_content"
          id="sidebar_scrollable"
        >
          <div
            className="menu flex flex-col grow gap-0.5"
            data-menu="true"
            data-menu-accordion-expand-all="false"
            id="sidebar_menu"
          >
            <div className="menu-item pt-2.25 pb-px">
              <span className="menu-heading uppercase pl-[10px] pr-[10px] text-2sm font-semibold text-blue-50">
                Adminstración
              </span>
            </div>

            <div
              className={`menu-item ${isConfigOpen ? "menu-item-show" : ""}`}
              data-menu-item-toggle="accordion"
              data-menu-item-trigger="click"
            >
              <div
                className="menu-link flex items-center grow cursor-pointer border border-transparent gap-[10px] pl-[10px] pr-[10px] py-[6px]"
                onClick={handleConfigToggle}
                tabIndex={0}
              >
                <span className="menu-icon items-start text-blue-50 dark:text-gray-400 w-[20px]">
                  <i className="ki-filled ki-abstract-12 text-lg"></i>
                </span>
                <span className="menu-title text-sm font-semibold text-blue-50 menu-item-active:text-primary menu-link-hover:text-blue-50 relative group">
                  Configuraciones
                  <span className="absolute bottom-0 left-0 block w-0 h-[2px] bg-emerald-50 transition-all duration-300 group-hover:w-full"></span>
                </span>

                <span className="menu-arrow text-gray-400 w-[20px] shrink-0 justify-end ml-1 mr-[-10px]">
                  <i className="ki-filled ki-plus text-2xs menu-item-show:hidden"></i>
                  <i className="ki-filled ki-minus text-2xs hidden menu-item-show:inline-flex"></i>
                </span>
              </div>
              <div
                className="menu-accordion gap-0.5 pl-[10px] relative before:absolute before:left-[20px] before:top-0 before:bottom-0 before:border-l before:border-gray-200"
                style={{ display: isConfigOpen ? "block" : "none" }}
              >
                <div className="menu-item">
                  <NavLink
                    to="/users"
                    end={false}
                    className={({ isActive }) =>
                      `menu-link gap-[14px] pl-[10px] pr-[10px] py-[8px] border ${
                        isActive
                          ? "rounded-lg bg-secondary-active dark:bg-gray-800 dark:border-gray-700 text-blue-800 dark:text-gray-200 font-semibold"
                          : "border-transparent text-blue-50 hover:bg-[#4c7fbd] dark:hover:bg-coal-300 dark:hover:text-blue-50 hover:rounded-lg dark:hover:border-gray-100"
                      }`
                    }
                    tabIndex={0}
                  >
                    <span className="menu-bullet flex w-[6px] relative before:absolute before:top-0 before:size-[6px] before:rounded-full before:-translate-x-1/2 before:-translate-y-1/2 menu-item-active:before:bg-emerald-50 menu-item-hover:before:bg-emerald-50"></span>
                    <span className="menu-title text-sm font-semibold menu-item-active:text-blue-50 menu-item-active:font-semibold">
                      Usuarios
                    </span>
                  </NavLink>
                </div>

                <div className="menu-item">
                  <NavLink
                    to="/roles"
                    end={false}
                    className={({ isActive }) =>
                      `menu-link gap-[14px] pl-[10px] pr-[10px] py-[8px] border ${
                        isActive
                          ? "rounded-lg bg-secondary-active dark:bg-gray-800 dark:border-gray-700 text-blue-800 dark:text-gray-200 font-semibold"
                          : "border-transparent text-blue-50 hover:bg-[#4c7fbd] dark:hover:bg-coal-300 dark:hover:text-blue-50 hover:rounded-lg dark:hover:border-gray-100"
                      }`
                    }
                    tabIndex={0}
                  >
                    <span className="menu-bullet flex w-[6px] relative before:absolute before:top-0 before:size-[6px] before:rounded-full before:-translate-x-1/2 before:-translate-y-1/2 menu-item-active:before:bg-emerald-50 menu-item-hover:before:bg-emerald-50"></span>
                    <span className="menu-title text-sm font-semibold menu-item-active:text-blue-50 menu-item-active:font-semibold">
                      Roles
                    </span>
                  </NavLink>
                </div>

                <div className="menu-item">
                  <NavLink
                    to="/companies"
                    end={false}
                    className={({ isActive }) =>
                      `menu-link gap-[14px] pl-[10px] pr-[10px] py-[8px] border ${
                        isActive
                          ? "rounded-lg bg-secondary-active dark:bg-gray-800 dark:border-gray-700 text-blue-800 dark:text-gray-200 font-semibold"
                          : "border-transparent text-blue-50 hover:bg-[#4c7fbd] dark:hover:bg-coal-300 dark:hover:text-blue-50 hover:rounded-lg dark:hover:border-gray-100"
                      }`
                    }
                    tabIndex={0}
                  >
                    <span className="menu-bullet flex w-[6px] relative before:absolute before:top-0 before:size-[6px] before:rounded-full before:-translate-x-1/2 before:-translate-y-1/2 menu-item-active:before:bg-emerald-50 menu-item-hover:before:bg-emerald-50"></span>
                    <span className="menu-title text-sm font-semibold menu-item-active:text-blue-50 menu-item-active:font-semibold">
                      Empresas
                    </span>
                  </NavLink>
                </div>

                <div className="menu-item">
                  <NavLink
                    to="/branches"
                    end={false}
                    className={({ isActive }) =>
                      `menu-link gap-[14px] pl-[10px] pr-[10px] py-[8px] border ${
                        isActive
                          ? "rounded-lg bg-secondary-active dark:bg-gray-800 dark:border-gray-700 text-blue-800 dark:text-gray-200 font-semibold"
                          : "border-transparent text-blue-50 hover:bg-[#4c7fbd] dark:hover:bg-coal-300 dark:hover:text-blue-50 hover:rounded-lg dark:hover:border-gray-100"
                      }`
                    }
                    tabIndex={0}
                  >
                    <span className="menu-bullet flex w-[6px] relative before:absolute before:top-0 before:size-[6px] before:rounded-full before:-translate-x-1/2 before:-translate-y-1/2 menu-item-active:before:bg-emerald-50 menu-item-hover:before:bg-emerald-50"></span>
                    <span className="menu-title text-sm font-semibold menu-item-active:text-blue-50 menu-item-active:font-semibold">
                      Sucursales
                    </span>
                  </NavLink>
                </div>

                <div className="menu-item">
                  <NavLink
                    to="/statistical-data"
                    end={false}
                    className={({ isActive }) =>
                      `menu-link gap-[14px] pl-[10px] pr-[10px] py-[8px] border ${
                        isActive
                          ? "rounded-lg bg-secondary-active dark:bg-gray-800 dark:border-gray-700 text-blue-800 dark:text-gray-200 font-semibold"
                          : "border-transparent text-blue-50 hover:bg-[#4c7fbd] dark:hover:bg-coal-300 dark:hover:text-blue-50 hover:rounded-lg dark:hover:border-gray-100"
                      }`
                    }
                    tabIndex={0}
                  >
                    <span className="menu-bullet flex w-[6px] relative before:absolute before:top-0 before:size-[6px] before:rounded-full before:-translate-x-1/2 before:-translate-y-1/2 menu-item-active:before:bg-emerald-50 menu-item-hover:before:bg-emerald-50"></span>
                    <span className="menu-title text-sm font-semibold menu-item-active:text-blue-50 menu-item-active:font-semibold">
                      Datos estadisticos
                    </span>
                  </NavLink>
                </div>
              </div>
            </div>

            <div className="menu-item pt-2.25 pb-px">
              <span className="menu-heading uppercase pl-[10px] pr-[10px] text-2sm font-semibold text-blue-50">
                Clientes
              </span>
            </div>

            <div className="menu-item">
              <div
                className="menu-link flex items-center grow cursor-pointer border border-transparent gap-[10px] pl-[10px] pr-[10px] py-[6px]"
                tabIndex={0}
              >
                <span className="menu-icon items-start text-blue-50 dark:text-gray-400 w-[20px]">
                  <i className="ki-filled ki-abstract-12 text-lg"></i>
                </span>
                <span className="menu-title text-sm font-semibold text-blue-50 menu-item-active:text-primary menu-link-hover:text-blue-50 relative group">
                  <NavLink
                    to="/customers"
                    end={true}
                    className={({ isActive }) =>
                      `menu-link ${
                        isActive
                          ? "bg-secondary-active text-gray-200 font-semibold [&>span:first-child]:w-full"
                          : "border-transparent text-blue-50 [&>span:first-child]:w-0"
                      }`
                    }
                    tabIndex={0}
                  >
                    <span className="absolute bottom-0 left-0 block h-[2px] bg-emerald-50 transition-all duration-300 group-hover:w-full" />
                    <span className="menu-title text-sm font-semibold menu-item-active:text-blue-50 menu-item-active:font-semibold">
                      Listado de Clientes
                    </span>
                  </NavLink>
                </span>
              </div>
            </div>
            <div className="menu-item">
              <div
                className="menu-link flex items-center grow cursor-pointer border border-transparent gap-[10px] pl-[10px] pr-[10px] py-[6px]"
                tabIndex={0}
              >
                <span className="menu-icon items-start text-blue-50 dark:text-gray-400 w-[20px]">
                  <i className="ki-filled ki-abstract-12 text-lg"></i>
                </span>
                <span className="menu-title text-sm font-semibold text-blue-50 menu-item-active:text-primary menu-link-hover:text-blue-50 relative group">
                  <NavLink
                    to="/customers/new"
                    end={false}
                    className={({ isActive }) =>
                      `menu-link ${
                        isActive
                          ? "bg-secondary-active text-gray-200 font-semibold [&>span:first-child]:w-full"
                          : "border-transparent text-blue-50 [&>span:first-child]:w-0"
                      }`
                    }
                    tabIndex={0}
                  >
                    <span className="absolute bottom-0 left-0 block h-[2px] bg-emerald-50 transition-all duration-300 group-hover:w-full" />
                    <span className="menu-title text-sm font-semibold menu-item-active:text-blue-50 menu-item-active:font-semibold">
                      Crear cliente
                    </span>
                  </NavLink>
                </span>
              </div>
            </div>
            <div className="menu-item">
              <div
                className="menu-link flex items-center grow cursor-pointer border border-transparent gap-[10px] pl-[10px] pr-[10px] py-[6px]"
                tabIndex={0}
              >
                <span className="menu-icon items-start text-blue-50 dark:text-gray-400 w-[20px]">
                  <i className="ki-filled ki-abstract-12 text-lg"></i>
                </span>
                <span className="menu-title text-sm font-semibold text-blue-50 menu-item-active:text-primary menu-link-hover:text-blue-50 relative group">
                  <NavLink
                    to="/customer-categories"
                    end={true}
                    className={({ isActive }) =>
                      `menu-link ${
                        isActive
                          ? "bg-secondary-active text-gray-200 font-semibold [&>span:first-child]:w-full"
                          : "border-transparent text-blue-50 [&>span:first-child]:w-0"
                      }`
                    }
                    tabIndex={0}
                  >
                    <span className="absolute bottom-0 left-0 block h-[2px] bg-emerald-50 transition-all duration-300 group-hover:w-full" />
                    <span className="menu-title text-sm font-semibold menu-item-active:text-blue-50 menu-item-active:font-semibold">
                      Listado de Categorías
                    </span>
                  </NavLink>
                </span>
              </div>
            </div>
            <div className="menu-item">
              <div
                className="menu-link flex items-center grow cursor-pointer border border-transparent gap-[10px] pl-[10px] pr-[10px] py-[6px]"
                tabIndex={0}
              >
                <span className="menu-icon items-start text-blue-50 dark:text-gray-400 w-[20px]">
                  <i className="ki-filled ki-abstract-12 text-lg"></i>
                </span>
                <span className="menu-title text-sm font-semibold text-blue-50 menu-item-active:text-primary menu-link-hover:text-blue-50 relative group">
                  <NavLink
                    to="/customer-categories/new"
                    end={false}
                    className={({ isActive }) =>
                      `menu-link ${
                        isActive
                          ? "bg-secondary-active text-gray-200 font-semibold [&>span:first-child]:w-full"
                          : "border-transparent text-blue-50 [&>span:first-child]:w-0"
                      }`
                    }
                    tabIndex={0}
                  >
                    <span className="absolute bottom-0 left-0 block h-[2px] bg-emerald-50 transition-all duration-300 group-hover:w-full" />
                    <span className="menu-title text-sm font-semibold menu-item-active:text-blue-50 menu-item-active:font-semibold">
                      Crear Categoría
                    </span>
                  </NavLink>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
