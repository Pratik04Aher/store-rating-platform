import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import StoreList from "./pages/StoreList";
import UsersList from "./pages/UsersList";
import AddStore from "./pages/AddStore";
function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/owner"
          element={<OwnerDashboard />}
        />

        <Route
          path="/stores"
          element={<StoreList />}
        />

    <Route
  path="/users"
  element={<UsersList />}
/>
<Route
  path="/add-store"
  element={<AddStore />}
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;