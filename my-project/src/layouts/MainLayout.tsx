// layouts/MainLayout.tsx
import type { ReactNode } from "react";
import Sidebar from "../components/SideBar";
import Topbar from "../components/TopBar";


interface Props {
  children: ReactNode;
}

export default function MainLayout({ children }: Props) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100 min-h-screen">
        <Topbar />
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}