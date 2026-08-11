import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Cursor from "./Cursor";
import PatternBackground from "./PatternBackground";

export default function Layout() {
  return <>
    <Cursor />
    <Navbar />
    <div className="relative overflow-hidden">
      <PatternBackground variant="mesh" />
      <Outlet />
    </div>
    <Footer />
  </>;
}