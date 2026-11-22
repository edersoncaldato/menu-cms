import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/app-layout";
import { CategoryPage } from "./pages/categories/category-page";
import { ProductAdminPage } from "./pages/products/product-admin-page";
import { SpotPage } from "./pages/spots/spot-page";
import { GuestCheckPage } from "./pages/guest-checks/guest-check-page";
import { GuestCheckDetailPage } from "./pages/guest-checks/guest-check-detail-page";
import { KanbanPage } from "./pages/kanban/kanban-page";

function App() {

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/comandas" replace />} />
        <Route path="/categorias" element={<CategoryPage />} />
        <Route path="/produtos" element={<ProductAdminPage />} />
        <Route path="/mesas" element={<SpotPage />} />
        <Route path="/comandas" element={<GuestCheckPage />} />
        <Route path="/comandas/:id" element={<GuestCheckDetailPage />} />
        <Route path="/kanban" element={<KanbanPage />} />
        <Route path="*" element={<Navigate to="/comandas" replace />} />
      </Route>
    </Routes>
  )
}

export default App
