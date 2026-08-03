import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from "./components//ui/MainLayout.jsx";
import UserAccount from './pages/UserAccount.jsx'; // تغییر نام وارد شده به حرف بزرگ
import Shop from './pages/Shop.jsx';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* مسیر صفحه پروفایل */}
         
        </Route>
         <Route path="user" element={<UserAccount />} />
         <Route path="shopping" element={<Shop />} />
         
      </Routes>
    </BrowserRouter>
  );
}

export default App;