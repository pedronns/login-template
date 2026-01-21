import { Outlet } from "react-router-dom";
import Footer from "src/components/Footer";
import NavBar from "src/components/NavBar";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main className="flex-grow px-2 py-2.5 sm:px-4 container mx-auto">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
