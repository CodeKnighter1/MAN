import Chats from "./components/shared/Chats/Chats";
import Navbar from "./components/shared/Navbar/Navbar";
import AppRoutes from "./routes";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function App() {
  return (
    <>
      <SidebarProvider>
        <div className="flex flex-col w-full">
          <div className="lg:w-full lg:sticky lg:top-0 lg:z-10 bg-background text-primary">
            <Navbar />
          </div>

          <AppRoutes />
        </div>
        <Chats />

      </SidebarProvider>
    </>
  )
}
