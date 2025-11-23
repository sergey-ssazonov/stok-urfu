"use client";

import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Input } from "antd";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";

const AuthPage: FC = () => {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      return;
    }

    router.push("/specialization");
  };

  return (
    <section className="flex h-dvh w-full items-center justify-center">
      <div className="flex w-80 flex-col gap-4">
        <Input
          placeholder="Имя пользователя"
          size="large"
          prefix={<UserOutlined />}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <Input.Password
          placeholder="Пароль"
          size="large"
          prefix={<LockOutlined className="site-form-item-icon" />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="flex flex-col gap-2">
          <Button
            // loading={isLoading}
            type="primary"
            style={{ width: "100%" }}
            size="large"
            htmlType="button"
            onClick={handleLogin}
          >
            Войти
          </Button>
          <Button style={{ width: "100%" }} size="large" htmlType="button">
            Войти через УрФУ
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AuthPage;

