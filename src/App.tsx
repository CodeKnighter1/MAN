import Chats from "./components/shared/Chats/Chats";
import Navbar from "./components/shared/Navbar/Navbar";
import { SidebarProvider } from "./components/ui/sidebar";
import AppRoutes from "./routes";

export default function App() {
  return (
    <>
      <SidebarProvider>
        <div className="flex flex-col w-full">
          <div className="lg:w-full lg:sticky lg:top-0 lg:z-10">
            <Navbar />
          </div>
          <AppRoutes />
        </div>
        <Chats />
      </SidebarProvider>
    </>
  )
}
