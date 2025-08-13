"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { authStorage } from "@/lib/auth-storage";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    const token = authStorage.getToken(); // e.g., localStorage.getItem("token")
    if (token) {
      toast.success("You are already logged in", {
        position: "top-right",
      });

      setTimeout(() => {
        toast.success("Redirecting To Dashboard", {
          position: "top-right",
        });
      }, 1000);

      setTimeout(() => {
        router.replace("/dashboard");
      }, 2000); // skip login
    }
  }, [router]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      await login(email, password); // saves token + user in localStorage

      toast.success("Login successful!", {
        position: "bottom-center",
      });

      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch (e) {
      const message = e?.response?.data?.message || "Login failed";
      setErr(message);

      toast.error(message, {
        position: "top-right",
      });
    }
  };

  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword((v) => !v);

  // Theme Settings

  const heroContent = {
    brandName: "Sentail AI 360",
    title: "AI Surveillance Platform for Multi-Tenant Environments",
    buttonLabel: "Schedule a Demo",

    colors: {
      from: `from-slate-500`,
      to: `to-slate-700`,
      buttonText: `text-slate-700`,
    },
  };

  const signContent = {
    colors: {
      initial: `bg-slate-600`,
      hover: `bg-slate-700`,
      buttonText: `text-white`,
      border: `focus:border-slate-500`,
    },
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-gray-50">
      {/* Left hero */}
      <section
        className={`relative hidden md:flex items-center justify-center overflow-hidden bg-gradient-to-br ${heroContent.colors.from} ${heroContent.colors.to}`}
      >
        <div className="absolute inset-0 opacity-20">
          <div className="w-[900px] h-[900px] rounded-full border-2 border-white/40 absolute -top-40 -left-40" />
          <div className="w-[700px] h-[700px] rounded-full border-2 border-white/30 absolute -bottom-32 -right-20" />
        </div>
        <div className="relative z-10 max-w-md px-8 text-white">
          <div className="flex items-center gap-2 mb-6 font-semibold">
            <div className="w-8 h-8 rounded-full bg-white/90" />
            <span>{heroContent.brandName}</span>
          </div>
          <h1 className="text-3xl font-semibold leading-tight">
            {heroContent.title}
          </h1>
          <button
            className={`mt-6 inline-flex items-center gap-2 bg-white ${heroContent.colors.buttonText} px-5 py-2.5 rounded-lg font-medium hover:bg-white/90`}
          >
            {heroContent.buttonLabel}
            <span className="inline-block">→</span>
          </button>
        </div>
      </section>

      {/* Right sign-in panel (light) */}
      <section className="flex items-center justify-center p-6">
        <form className="w-full max-w-sm p-8" onSubmit={onSubmit}>
          <div className="flex justify-end mb-6 "></div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 text-center">
              Sign in
            </h2>
          </div>

          <div className="mt-6">
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Email Address
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="email"
              type="email"
              placeholder="name@company.com"
              className={`w-full border-0 border-b-2 border-gray-300 bg-transparent text-gray-900 text-sm p-2.5
             ${signContent.colors.border} focus:ring-0 focus:outline-none`}
              required
            />
          </div>

          <div className="mt-5">
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Password
            </label>
            <div className="relative">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                id="password"
                type={showPassword ? "text" : "password"}
                className={`w-full pr-10 border-0 border-b-2 border-gray-300 bg-transparent text-gray-900 text-sm p-2.5
               ${signContent.colors.border} focus:ring-0 focus:outline-none`}
                required
              />
              <button
                type="button"
                onClick={togglePassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-700"
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`mt-6 w-full ${signContent.colors.initial}  text-white font-medium py-2.5 hover:${signContent.colors.hover} focus:outline-none focus:ring-4 focus:ring-slate-200`}
          >
            Sign in
          </button>
        </form>
      </section>
    </div>
  );
}
