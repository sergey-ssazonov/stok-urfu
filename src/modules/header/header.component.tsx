"use client";

import React, { FC } from "react";
import Link from "next/link";
import { Button } from "antd";
import { useRouter } from "next/navigation";

const Header: FC = () => {
  const router = useRouter();

  const handleClick = () => {
    router.push("/auth");
  };
  return (
    <div className="pointer-events-none fixed top-2 right-0 left-0 z-50 flex justify-center px-4">
      <header className="pointer-events-auto flex h-14 w-full items-center justify-between rounded-full bg-white/95 px-6 py-3 shadow-lg shadow-slate-900/10 backdrop-blur">
        <div className="text-sm font-semibold tracking-tight text-slate-900">STOK</div>
        <nav className="flex items-center gap-4 text-sm text-slate-600">
          <Link href="/" className="transition-colors hover:text-slate-900">
            Главная
          </Link>
          <Link href="/specialization" className="transition-colors hover:text-slate-900">
            Специализация
          </Link>
          <Link href="/courses" className="transition-colors hover:text-slate-900">
            Курсы
          </Link>
          <Link href="/roadmap" className="transition-colors hover:text-slate-900">
            Roadmap
          </Link>
          <Button onClick={handleClick}>Вход</Button>
        </nav>
      </header>
    </div>
  );
};

export default Header;

