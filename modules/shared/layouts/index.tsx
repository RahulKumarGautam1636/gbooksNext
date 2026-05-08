'use client';
import { Outlet } from "@/lib/router";
import PatientsLayout from "./patients";

export default function Layout() {
  return (
    <>
      <PatientsLayout />
      <main>
        <Outlet />
      </main>
    </>
  );
}