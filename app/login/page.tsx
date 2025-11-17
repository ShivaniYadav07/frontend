"use client";

import { useState } from "react";
import api from "../../components/lib/api";
import { saveTokens } from "../../components/lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async () => {
    const res = await api.post("/api/users/login", form);
    localStorage.setItem("isLoggedIn", "true");

    // saveTokens(res.data.accessToken, res.data.refreshToken);
    router.push("/tasks");
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
  <div className="bg-white shadow-lg rounded-2xl p-8 max-w-sm w-full">
    <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Welcome Back</h2>

    <div className="space-y-4">
      <input
        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button
        onClick={submit}
        className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-semibold shadow hover:bg-blue-700 transition"
      >
        Login
      </button>
    </div>

    <p className="text-center text-gray-500 text-sm mt-4">
  Don't have an account?{" "}
  <span
    onClick={() => router.push("/register")}
    className="text-blue-600 font-medium cursor-pointer hover:underline"
  >
    Sign Up
  </span>
</p>

  </div>
</div>

  );
}
