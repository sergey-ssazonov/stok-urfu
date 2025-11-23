"use client";

import Header from "@/src/modules/header/header.component";
import TLayout from "@/src/shared/types/layout";
import { FC } from "react";

const MainLayout: FC<Readonly<TLayout>> = ({ children }) => {
  return (
    <body className="pt-14 h-dvh overflow-y-auto">
      <Header />
      <main>{children}</main>
      {/* {!isAdminRoute && <Footer />} */}
    </body>
  );
};

export default MainLayout;
