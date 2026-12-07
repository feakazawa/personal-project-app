import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Outlet } from "react-router";

const Layout = () => {
  return (
    <div className="min-h-dvh flex flex-col bg-[#f5f5f5]">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
