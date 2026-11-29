import { Outlet } from "react-router-dom";
import { Navbar } from "../home/Navbar";

export function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}