import Chats from "./components/shared/Chats/Chats";
// import Footer from "./components/shared/Footer/Footer";
import Navbar from "./components/shared/Navbar/Navbar";
import AppRoutes from "./routes";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function App() {
  return (
    <>
      <SidebarProvider>
        <div className="flex flex-col w-full">
          <Navbar />
          <AppRoutes />
        </div>
        <Chats />
      
      

      </SidebarProvider>
      {/* <Footer /> */}

    </>
  )
}
