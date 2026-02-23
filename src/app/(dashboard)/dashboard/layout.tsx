import { ClerkProvider } from "@clerk/nextjs";
import { Navbar } from "./_components/navbar";
import { Sidebar } from "./_components/sidebar";
import "../../globals.css";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-white text-black">

          <div className="h-full">
            {/* Navbar */}
            <div className="h-[80px] md:pl-56 fixed inset-y-0 w-full z-50">
              <Navbar />
            </div>
 
            {/* Sidebar */}
            <div className="min-[0rem]:hidden md:flex h-full w-56 flex-col fixed inset-y-0 z-50">
              <Sidebar />
            </div>

            {/* Main Content */}
            <main className="md:pl-56 pt-[80px] h-full">
              {children}
            </main>
          </div>

        </body>
      </html>
    </ClerkProvider>
  );
};

export default DashboardLayout;
