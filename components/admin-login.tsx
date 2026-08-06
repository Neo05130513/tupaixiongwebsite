"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LoaderCircle, LockKeyhole } from "lucide-react";
import { FormEvent, useState } from "react";

export function AdminLogin({ configured }: { configured: boolean }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "登录失败");
      window.location.assign("/admin");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "登录失败");
    }
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <div className="admin-login-brand">
          <span>
            <Image
              src="/brand/tupaixiong-logo.png"
              alt="途派熊"
              width={58}
              height={58}
              priority
            />
          </span>
          <div>
            <strong>途派熊</strong>
            <small>合作申请管理后台</small>
          </div>
        </div>

        <div className="admin-login-heading">
          <LockKeyhole size={22} />
          <h1>内部人员登录</h1>
          <p>查看官网合作申请并记录跟进进度。</p>
        </div>

        {!configured && (
          <p className="admin-alert">
            管理员账号尚未配置，请先设置 ADMIN_USERNAME、ADMIN_PASSWORD 和
            ADMIN_SESSION_SECRET。
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label>
            <span>管理员账号</span>
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              placeholder="请输入管理员账号"
              required
            />
          </label>
          <label>
            <span>登录密码</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              placeholder="请输入登录密码"
              required
            />
          </label>

          {status === "error" && (
            <p className="admin-form-error" role="alert">
              {message}
            </p>
          )}

          <button type="submit" disabled={!configured || status === "loading"}>
            {status === "loading" ? (
              <>
                <LoaderCircle className="is-spinning" size={17} /> 正在登录
              </>
            ) : (
              <>
                登录管理后台 <ArrowRight size={17} />
              </>
            )}
          </button>
        </form>
        <Link href="/">返回途派熊官网</Link>
      </section>
    </main>
  );
}
