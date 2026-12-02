import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Myorder from "./pages/account/Myorder";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/admin/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import Orders from "./pages/admin/Orders";
import RequireAdmin from "./common/RequirAdmin";
import AdminGuest from "./common/AdminGuest";
import RequirUser from "./common/RequirUser"; // Naya User Protection Wrapper
import UserGuest from "./common/UserGuest";       // Naya User Guest Wrapper
import ShowCategory from "./pages/admin/category/ShowCategory";
import CreataCategory from "./pages/admin/category/CreataCategory";
import UpdateCategory from "./pages/admin/category/UpdateCategory";
import ShowDishes from "./pages/admin/dishes/ShowDishes";
import CreataDishes from "./pages/admin/dishes/CreataDishes";
import UpdateDishes from "./pages/admin/dishes/UpdateDishes";
import CategoryDishes from "./common/CategoryDishes";

function App() {
  return (
   <>
   <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      
      {/* User Guest Routes: Agar user pehle se logged in hai toh login/register page access nahi kar sakega */}
      <Route path="/login" element={
        <UserGuest>
          <Login />
        </UserGuest>
      } />
      <Route path="/register" element={
        <UserGuest>
          <Register />
        </UserGuest>
      } />

      <Route path="/cart" element={<Cart />} />
      
      {/* RequireUser Routes: In pages ko dekhne ke liye user ka logged-in hona zaroori hai */}
      <Route path="/checkout" element={
        <RequirUser>
          <Checkout />
        </RequirUser>
      } />
      <Route path="/account/myorder" element={
        <RequirUser>
          <Myorder />
        </RequirUser>
      } />

      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* Admin Login Route */}
      <Route path="/admin/login" element={
       <AdminGuest>
         <AdminLogin />
       </AdminGuest>
      } />

      {/* Admin Dashboard Routes */}
      <Route path="/admin/dashboard" element={
       <RequireAdmin>
         <Dashboard />
       </RequireAdmin>
      } />
      <Route path="/admin/orders" element={
       <RequireAdmin>
         <Orders />
       </RequireAdmin>
      } />
      <Route path="/admin/category" element={
       <RequireAdmin>
         <ShowCategory />
       </RequireAdmin>
      } />
      <Route path="/admin/category/create" element={
       <RequireAdmin>
         <CreataCategory />
       </RequireAdmin>
      } />
      <Route path="/admin/category/:id/edit" element={
       <RequireAdmin>
         <UpdateCategory />
       </RequireAdmin>
      } />
      <Route path="/admin/dishes" element={
       <RequireAdmin>
         <ShowDishes />
       </RequireAdmin>
      } />
      <Route path="/admin/dishes/create" element={
       <RequireAdmin>
         <CreataDishes />
       </RequireAdmin>
      } />
      <Route path="/admin/dishes/:id/edit" element={
       <RequireAdmin>
         <UpdateDishes />
       </RequireAdmin>
      } />
      <Route path="/category/:id" element={<CategoryDishes />} />
   </Routes>
   </>
  );
}

export default App;