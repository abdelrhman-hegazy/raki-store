"use client";
import { useEffect, useState } from "react";
import { readCart } from "@/lib/cart";

export default function CartCount() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const update = () => setN(readCart().reduce((s, l) => s + l.qty, 0));
    update();
    window.addEventListener("cart:update", update);
    window.addEventListener("storage", update);
    return () => { window.removeEventListener("cart:update", update); window.removeEventListener("storage", update); };
  }, []);
  return n > 0 ? <span className="badge">{n}</span> : null;
}
