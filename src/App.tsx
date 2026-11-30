import { Routes, Route } from "react-router";

// pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import ProfilePage from "./pages/ProfilePage";
import UserListPage from "./pages/UserListPage";

// components
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />

      <br />
      <hr />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/users" element={<UserListPage />} />

        {/* error FE routes here... */}
        
      </Routes>
    </div>
  );
}

export default App;
