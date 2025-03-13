import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import CustomersPage from "../pages/CustomersPage";
import CreateCustomerPage from "../pages/CreateCustomerPage";
import EditCustomerPage from "../pages/EditCustomerPage";
import CustomerCategoriesPage from "../pages/CustomerCategoriesPage";
import CreateCustomerCategoryPage from "../pages/CreateCustomerCategoryPage";
import EditCustomerCategoryPage from "../pages/EditCustomerCategoryPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<Home />} />
      <Route path="/customers" element={<CustomersPage />} />
      <Route path="/customers/new" element={<CreateCustomerPage />} />
      <Route
        path="/customers/:customerId/edit"
        element={<EditCustomerPage />}
      />
      <Route path="/customer-categories" element={<CustomerCategoriesPage />} />
      <Route
        path="/customer-categories/new"
        element={<CreateCustomerCategoryPage />}
      />
      <Route
        path="/customer-categories/:categoryId/edit"
        element={<EditCustomerCategoryPage />}
      />
    </Routes>
  );
};

export default AppRoutes;
