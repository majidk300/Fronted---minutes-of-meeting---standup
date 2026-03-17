import React, { useState } from "react";
import { useTheme } from "../context/theme-context";
import { Link } from "react-router-dom";

const EyeIcon = ({ open }) =>
  open ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

const Signin = () => {
  const { theme, styles } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(null);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const isDark = theme === "dark";

  const inputBase = `w-full rounded-lg border px-3 py-2.5 text-sm transition-all duration-200 outline-none
    ${
      isDark
        ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500"
        : "bg-slate-100 border-gray-300 text-gray-700 placeholder-gray-400"
    }`;

  const inputFocused = `ring-2 ring-indigo-500 border-indigo-500`;

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${
        isDark ? "bg-gray-950" : "bg-gray-100"
      }`}
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Card */}
      <div
        className={`w-full max-w-sm rounded-2xl border p-7 mx-4
          shadow-xl transition-all duration-300
          ${
            isDark
              ? "bg-gray-900 border-gray-800 shadow-black/40"
              : "bg-gray-50 border-gray-200 shadow-gray-200/80"
          }`}
        style={{
          animation: "fadeSlideUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        }}
      >
        {/* Logo */}
        {/* <div
          className="flex justify-center py-3 mb-2"
          style={{
            animation:
              "fadeSlideUp 0.45s 0.05s cubic-bezier(0.22,1,0.36,1) both",
            opacity: 0,
          }}
        >
            <img
              src="/images/signup.gif"
              alt="icon"
              width="42"
              height="42"
              loading="lazy"
              className="hover:scale-110 transition-transform duration-200"
            />
          </div> */}

        {/* Title */}
        <h1
          className={`mb-6 text-center text-2xl font-semibold tracking-tight ${
            isDark ? "text-white" : "text-gray-800"
          }`}
          style={{
            animation:
              "fadeSlideUp 0.45s 0.1s cubic-bezier(0.22,1,0.36,1) both",
            opacity: 0,
          }}
        >
          Login your account
        </h1>

        {/* Form */}
        <form
          style={{
            animation:
              "fadeSlideUp 0.45s 0.15s cubic-bezier(0.22,1,0.36,1) both",
            opacity: 0,
          }}
        >
          {/* Email */}
          <div className="mb-4">
            <label
              htmlFor="email"
              className={`mb-1.5 block text-xs font-medium tracking-wide ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="name@example.com"
              autoComplete="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
              className={`${inputBase} ${
                focused === "email" ? inputFocused : ""
              }`}
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              htmlFor="password"
              className={`mb-1.5 block text-xs font-medium tracking-wide ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Password"
                autoComplete="new-password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                onFocus={() => setFocused("password")}
                onBlur={() => setFocused(null)}
                className={`${inputBase} pr-10 ${
                  focused === "password" ? inputFocused : ""
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-200
                  ${
                    isDark
                      ? "text-gray-500 hover:text-gray-300"
                      : "text-gray-400 hover:text-gray-600"
                  }
                  ${showPassword ? "scale-110" : "scale-100"}`}
                aria-label="Toggle password visibility"
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="mb-4 text-right">
            <a
              href="#"
              className="text-xs text-indigo-500 hover:text-indigo-600 transition-colors duration-150"
            >
              Forgot Password?
            </a>
          </div>

          {/* CTA Button */}
          <button
            type="submit"
            className={`w-full rounded-lg py-2.5 font-semibold text-sm text-white
    transition-all duration-200 active:scale-[0.98]
    hover:shadow-lg hover:shadow-indigo-500/25
    ${styles.brandBg}`}
          >
            Signin
          </button>
        </form>

        {/* Signup */}
        <div className="mb-4 text-center mt-5">
          <Link to="/signup"
            className="text-xs text-indigo-500 hover:text-indigo-600 transition-colors duration-150"
          >
            create an account
          </Link>
        </div>
        {/* Divider */}
        <div
          className="relative my-7 text-center"
          style={{
            animation:
              "fadeSlideUp 0.45s 0.2s cubic-bezier(0.22,1,0.36,1) both",
            opacity: 0,
          }}
        >
          <span
            className={`relative z-10 px-3 text-xs ${
              isDark ? "bg-gray-900 text-gray-500" : "bg-gray-50 text-gray-400"
            }`}
          >
            Or continue with
          </span>
          <div
            className={`absolute top-1/2 left-0 h-px w-full -translate-y-1/2 ${
              isDark ? "bg-gray-800" : "bg-gray-200"
            }`}
          />
        </div>

        {/* Social Buttons */}
        <div
          className="flex flex-col gap-2"
          style={{
            animation:
              "fadeSlideUp 0.45s 0.25s cubic-bezier(0.22,1,0.36,1) both",
            opacity: 0,
          }}
        >
          {/* GitHub */}
          <button
            type="button"
            className={`flex w-full items-center justify-center gap-2.5 rounded-lg py-2.5 text-sm font-medium
              transition-all duration-200 active:scale-[0.98]
              ${
                isDark
                  ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-900"
              }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="18"
              height="18"
            >
              <path
                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                fill="#fff"
              />
            </svg>
            GitHub
          </button>

          {/* Google */}
          <button
            type="button"
            className={`flex w-full items-center justify-center gap-2.5 rounded-lg py-2.5 text-sm font-medium
              transition-all duration-200 active:scale-[0.98]
              ${
                isDark
                  ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-900"
              }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              width="18"
              height="18"
            >
              <path
                fill="#FFC107"
                d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917"
              />
              <path
                fill="#FF3D00"
                d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.9 11.9 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44"
              />
              <path
                fill="#1976D2"
                d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917"
              />
            </svg>
            Google
          </button>
        </div>

        {/* Terms */}
        <p
          className={`mt-6 text-center text-xs leading-relaxed ${
            isDark ? "text-gray-500" : "text-gray-400"
          }`}
          style={{
            animation:
              "fadeSlideUp 0.45s 0.3s cubic-bezier(0.22,1,0.36,1) both",
            opacity: 0,
          }}
        >
          By clicking on sign in, you agree to our{" "}
          <a
            href="#"
            className="underline underline-offset-2 hover:text-indigo-500 transition-colors"
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="underline underline-offset-2 hover:text-indigo-500 transition-colors"
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>

      {/* Keyframe animations */}
      <style>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Signin;
