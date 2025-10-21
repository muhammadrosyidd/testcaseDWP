import { Outlet } from "react-router-dom";
import { Header } from "./header";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-default, #F4F6F8)' }}>
      <Header />
      <main className="flex-1">
        <Outlet /> {/* Render nested route content here */}
      </main>
    </div>
  );
}