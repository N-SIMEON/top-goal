import { Logo } from "./logo";
import { SidebarRoutes } from "./sidebar-routes";

export const Sidebar = () => {
  return (
    <div className="h-full flex flex-col overflow-y-auto bg-white shadow-lg border-r border-gray-200 rounded-r-xl">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <Logo />
      </div>

      {/* Routes */}
      <div className="flex flex-col w-full px-2 py-4 space-y-2">
        <SidebarRoutes />
      </div>
    </div>
  );
};
