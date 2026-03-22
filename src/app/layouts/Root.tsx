import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import MobileNav from "../components/MobileNav";
import ChatBot from "../components/ChatBot";
import { Toaster } from "../components/ui/sonner";

export default function Root() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pb-16 md:pb-0">
        <Outlet />
      </main>
      <MobileNav />
      <ChatBot />
      <Toaster />
    </div>
  );
}
