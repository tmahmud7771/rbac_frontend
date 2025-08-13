"use client";

import { useEffect, useState } from "react";
import { Navbar as FBNavbar, Button } from "flowbite-react";
import { authStorage } from "@/lib/auth-storage";

export default function NavbarWithDrawer({ onLogout }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    const u = authStorage.getUser();
    setEmail(u?.email || "");
    setHasToken(!!authStorage.getToken());
  }, []);

  const handleLogout = () => {
    authStorage.clearAll();
    onLogout?.();
  };

  return <div className="bg-gray-200 p-6 "> Navbar</div>;
}
