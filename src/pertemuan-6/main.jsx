import { createRoot } from "react-dom/client";
import "./assets/tailwind.css";
import Sidebar from "./layouts/sidebar";
import Header from "./layouts/header";
import Dashboard from "./pages/Dashboard";

function SignIn() {
  return <h1>Sign In</h1>;
}

function SignUp() {
  return <h1>Sign Up</h1>;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  </BrowserRouter>
);
