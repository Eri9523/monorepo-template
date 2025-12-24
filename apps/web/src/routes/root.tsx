import { Outlet } from "react-router-dom";

export const Component = () => {
  return (
    <div className="min-h-screen bg-gray-900 grid grid-rows-[auto_1fr_auto]">
      <nav className="bg-gray-800 p-4">
        <h1 className="text-white text-xl font-bold text-center">Navbar</h1>
      </nav>
      <main className="p-8 overflow-auto border border-white">
        <Outlet />
      </main>
      <footer className="bg-gray-800 p-4">
        <p className="text-white text-center">Footer</p>
      </footer>
    </div>
  );
};

export default Component;
