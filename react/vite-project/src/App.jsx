import "./App.css";
import Dashboard from "./component/Dashboard";
import Login from "./component/login";
import { Outlet,Link,Routes,Route } from "react-router-dom";
function Home() {
  return <h1>home</h1>;
}

function ProductPage() {
  return <div>product</div>;
}

function Aboutus() {
  return <div>about us</div>;
}

function PageNotFound() {
  return <div>Page Not Found</div>;
}

function Navbar() {
  return (
    <>
      <ul>
        <li><Link to="/">home</Link></li>
        <li><Link to="/productpage">productpage</Link></li>
        <li><Link to="/aboutus">aboutus</Link></li>
        <li><Link to="/dashboard">dashboard</Link></li>
        <li><Link to="/login">login</Link></li>
      </ul>
      <Outlet />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navbar />}>
        <Route index element={<Home />} />
        <Route path="productpage" element={<ProductPage />} />
        <Route path="aboutus" element={<Aboutus />} />
        <Route path="dashboard" element={<Dashboard />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/contact" element={<h1>Contact me</h1>} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}
