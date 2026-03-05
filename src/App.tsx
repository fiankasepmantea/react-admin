import "./App.css";
import { BrowserRouter, Routes, Route} from "react-router-dom";

import Users from "./pages/Users";
import Login from "./pages/Login";
import Links from "./pages/Links";
import Register from "./pages/Register";
import { RedirectToUsers } from "./components/RedirectToUsers";
import Products from "./pages/products/Products";
import ProductsForm from "./pages/products/ProductForm";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RedirectToUsers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id/links" element={<Links />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/create" element={<ProductsForm />} />
        <Route path="/products/:id/edit" element={<ProductsForm />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
