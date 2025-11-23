import React, { FC } from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import ConfigProviderAntd from "@/src/shared/antd/config.provider";
import { Providers } from "@/src/shared/providers/Providers";
import TLayout from "@/src/shared/types/layout";
import { Inter } from "next/font/google";
import { MainLayout } from "../../mainLayout";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const CommonLayout: FC<Readonly<TLayout>> = ({ children }) => {
  return (
    <html lang="ru" className={inter.className}>
      <Providers>
        <AntdRegistry>
          <ConfigProviderAntd>
            <MainLayout>{children}</MainLayout>
          </ConfigProviderAntd>
        </AntdRegistry>
      </Providers>
    </html>
  );
};

export default CommonLayout;
