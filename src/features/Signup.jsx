import React, { useState, useRef } from "react";
import { useTheme } from "../context/theme-context";
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import AuthService from "../services/AuthService";

/* ── Eye Icon ── */
const EyeIcon = ({ open }) =>
  open ? (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

/* ── Message Component ── */
const Message = ({ message, type }) => {
  if (!message) return null;

  const isSuccess = type === "success";
  return (
    <div
      className={`flex items-start gap-2.5 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300
        ${isSuccess
          ? "bg-green-500/10 border border-green-500/30 text-green-500"
          : "bg-red-500/10 border border-red-500/30 text-red-500"
        }`}
    >
      <span className="mt-0.5 shrink-0">
        {isSuccess ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        )}
      </span>
      {message}
    </div>
  );
};

/* ── Validation Schema ── */
const validationSchema = Yup.object({
  name: Yup.string().trim().required("Full name is required"),
  email: Yup.string().email("Invalid email address").required("Email is required"),
  company: Yup.string().trim().required("Company name is required"),
  companyCode: Yup.string().trim().required("Company code is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),
});

/* ── Signup Component ── */
const Signup = () => {
  const { theme, styles } = useTheme();
  const isDark = theme === "dark";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [feedback, setFeedback] = useState({ message: "", type: "" });
  const [cooldown, setCooldown] = useState(false);
  const cooldownTimer = useRef(null);

  /* Input styling helpers */
  const inputBase = [
    "w-full rounded-lg border px-3 py-2.5 text-sm transition-all duration-200 outline-none",
    isDark
      ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500"
      : "bg-slate-100 border-gray-300 text-gray-700 placeholder-gray-400",
  ].join(" ");

  const inputClass = (fieldName, extra = "") => {
    const touched = formik.touched[fieldName];
    const error = formik.errors[fieldName];
    return [
      inputBase,
      extra,
      touched && error
        ? "ring-2 ring-red-400 border-red-400"
        : touched && !error
        ? "ring-2 ring-green-400 border-green-400"
        : "focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
    ].join(" ");
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(URL.createObjectURL(file));
      setPhotoFile(file);
    }
  };

  /* Formik setup */
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      company: "",
      companyCode: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      if (cooldown) return;

      // Build payload — omit confirmPassword, include photo if present
      const payload = {
        name: values.name,
        email: values.email,
        company: values.company,
        companyCode: values.companyCode,
        password: values.password,
        ...(photoFile && { photo: photoFile }),
      };

      try {
        await AuthService.signup(payload);

        setFeedback({ message: "Account created successfully! Redirecting…", type: "success" });
        resetForm();
        setPhoto(null);
        setPhotoFile(null);
      } catch (err) {
  let msg = "Something went wrong. Please try again.";

  if (typeof err?.response?.data === "string") {
    msg = err.response.data; // 👈 backend message
  } else if (err?.response?.data?.message) {
    msg = err.response.data.message;
  } else if (err?.response?.data?.error) {
    msg = err.response.data.error;
  }

  setFeedback({ message: msg, type: "error" });
} finally {
        // 5-second cooldown before allowing resubmit
        setCooldown(true);
        cooldownTimer.current = setTimeout(() => {
          setCooldown(false);
          setFeedback({ message: "", type: "" });
        }, 5000);
      }
    },
  });

  /* Field error helper */
  const fieldError = (name) =>
    formik.touched[name] && formik.errors[name] ? (
      <p className="mt-1 text-xs text-red-400">{formik.errors[name]}</p>
    ) : null;

  return (
    <div
      className={`min-h-screen flex items-center justify-center py-10 ${isDark ? "bg-gray-950" : "bg-gray-100"}`}
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div
        className={`w-full max-w-sm rounded-2xl border p-7 mx-4 shadow-xl
          ${isDark ? "bg-gray-900 border-gray-800 shadow-black/40" : "bg-gray-50 border-gray-200 shadow-gray-200/80"}`}
        style={{ animation: "fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) both" }}
      >
        {/* Title */}
        <h1 className={`mb-6 text-center text-2xl font-semibold ${isDark ? "text-white" : "text-gray-800"}`}>
          Create your account
        </h1>

        <form onSubmit={formik.handleSubmit} className="space-y-4" noValidate>

          {/* Profile Photo */}
          <div className="flex flex-col items-center gap-1">
            <label className="relative cursor-pointer group">
              <div className={`size-20 rounded-full flex items-center justify-center border-2 border-dashed overflow-hidden
                transition-colors duration-200 group-hover:border-indigo-400
                ${isDark ? "border-gray-600" : "border-gray-300"}`}>
                {photo ? (
                  <img src={photo} alt="profile" className="size-20 rounded-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-gray-400 text-[10px]">Upload</span>
                  </div>
                )}
              </div>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
            <span className={`text-[11px] ${isDark ? "text-gray-500" : "text-gray-400"}`}>
              Profile photo
            </span>
          </div>

          {/* Full Name */}
          <div>
            <input
              type="text"
              placeholder="Full name"
              {...formik.getFieldProps("name")}
              className={inputClass("name")}
            />
            {fieldError("name")}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email address"
              {...formik.getFieldProps("email")}
              className={inputClass("email")}
            />
            {fieldError("email")}
          </div>

          {/* Company */}
          <div>
            <input
              type="text"
              placeholder="Company name"
              {...formik.getFieldProps("company")}
              className={inputClass("company")}
            />
            {fieldError("company")}
          </div>

          {/* Company Code */}
          <div>
            <input
              type="text"
              placeholder="Company code"
              {...formik.getFieldProps("companyCode")}
              className={inputClass("companyCode")}
            />
            {fieldError("companyCode")}
          </div>

          {/* Password */}
          <div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                {...formik.getFieldProps("password")}
                className={inputClass("password", "pr-10")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-200
                  ${isDark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-600"}`}
                aria-label="Toggle password visibility"
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
            {fieldError("password")}
          </div>

          {/* Confirm Password */}
          <div>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                {...formik.getFieldProps("confirmPassword")}
                className={inputClass("confirmPassword", "pr-10")}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className={`absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-200
                  ${isDark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-600"}`}
                aria-label="Toggle confirm password visibility"
              >
                <EyeIcon open={showConfirmPassword} />
              </button>
            </div>
            {fieldError("confirmPassword")}
          </div>

          {/* Feedback message */}
          {feedback.message && (
            <Message message={feedback.message} type={feedback.type} />
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={formik.isSubmitting || cooldown}
            className={`w-full rounded-lg py-2.5 font-semibold text-sm text-white
              transition-all duration-200
              ${formik.isSubmitting || cooldown
                ? "opacity-60 cursor-not-allowed"
                : "active:scale-[0.98] hover:shadow-lg hover:shadow-indigo-500/30"}
              bg-indigo-500 hover:bg-indigo-600`}
          >
            {formik.isSubmitting
              ? "Creating account…"
              : cooldown
              ? "Please wait…"
              : "Create account"}
          </button>
        </form>

        {/* Sign in link */}
        <p className={`mt-5 text-center text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-500 hover:text-indigo-600 font-medium underline underline-offset-2 transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Signup;

