"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();
  const isActive = (p) => (pathname === p ? "active" : "");
  return (
    <nav className="nav">
      <Link className={isActive("/")} href="/">Home</Link>
      <Link className={isActive("/tasks")} href="/tasks">Tasks</Link>
      <Link className={isActive("/contact")} href="/contact">Contact</Link>
      <span style={{ marginLeft: "auto" }} className="badge">Week 1–4 Demo</span>
    </nav>
  );
}
