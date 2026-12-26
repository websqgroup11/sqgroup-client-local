
"use client";

import React, { useState } from "react";
import {
  Mail,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const ForgotPassword = () => {
  // Steps: 1 = Email, 2 = OTP, 3 = New Password

  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Form States
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetToken, setResetToken] = useState("");

  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Router
  const router = useRouter();

  // API Configuration
  const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

  // Reusable API Function
  const postApi = async (
    endpoint: string,
    payload: object
  ) => {
    if (!API_URL) {
      throw new Error("API URL is not configured.");
    }

    const response = await fetch(
      `${API_URL}/api/v1/auth/${endpoint}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    // Handle invalid JSON response safely
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message || "Request failed."
      );
    }

    return data;
  };

  // ============================================
  // STEP 1: SEND OTP
  // ============================================

  const handleSendOtp = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setIsLoading(true);
    setError("");

    try {
      await postApi("forgot-password", {
        email: email.trim().toLowerCase(),
      });

      setOtp("");
      setResetToken("");
      setStep(2);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send OTP."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================
  // STEP 2: VERIFY OTP
  // ============================================

  const handleVerifyOtp = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setIsLoading(true);
    setError("");

    try {
      const data = await postApi(
        "verify-reset-otp",
        {
          email: email.trim().toLowerCase(),
          otp: otp.trim(),
        }
      );

      if (!data.resetToken) {
        throw new Error(
          "Reset token was not received from server."
        );
      }

      setResetToken(data.resetToken);
      setStep(3);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Invalid or expired OTP."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================
  // STEP 3: RESET PASSWORD
  // ============================================

  const handleResetPassword = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");

    // Confirm Password Validation
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Password Validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,20}$/;

    if (!passwordRegex.test(password)) {
      setError(
        "Password must be 6–20 characters and include uppercase, lowercase, number and special character."
      );
      return;
    }

    // Reset Token Validation
    if (!resetToken) {
      setError("Please verify your OTP first.");
      return;
    }

    setIsLoading(true);

    try {
      await postApi("reset-password", {
        resetToken,
        newPassword: password,
      });

      // Clear sensitive states
      setResetToken("");
      setOtp("");
      setPassword("");
      setConfirmPassword("");
      setEmail("");

      // Redirect to Sign In
      router.replace("/signin");

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reset password."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================
  // UI
  // ============================================

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-200/60 overflow-hidden transition-all duration-300">

        {/* Top Decorative Bar */}

        <div className="h-2 w-full bg-gradient-to-r from-green-600 to-green-800" />

        <div className="p-8 sm:p-10">

          {/* Header Section */}

          <div className="text-center mb-8">

            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-50 text-green-600 mb-4 transition-all duration-300">

              {step === 1 && <ShieldCheck size={24} />}
              {step === 2 && <KeyRound size={24} />}
              {step === 3 && <Lock size={24} />}

            </div>

            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">

              {step === 1 && "Forgot Password?"}
              {step === 2 && "Check your email"}
              {step === 3 && "Set new password"}

            </h1>

            <p className="text-sm text-slate-500 mt-2 leading-relaxed">

              {step === 1 &&
                "No worries, we'll send you reset instructions."}

              {step === 2 &&
                `We sent a code to ${email}`}

              {step === 3 &&
                "Your new password must be 6–20 characters."}

            </p>

          </div>

          {/* Error Message */}

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm font-medium text-center border border-red-100">
              {error}
            </div>
          )}

          {/* ====================================== */}
          {/* STEP 1: EMAIL */}
          {/* ====================================== */}

          {step === 1 && (

            <form
              onSubmit={handleSendOtp}
              className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300"
            >

              <div>

                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Email Address
                </label>

                <div className="relative">

                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail size={18} />
                  </div>

                  <input
                    type="email"
                    id="email"
                    required
                    autoComplete="email"
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-colors"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                  />

                </div>

              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-green-800 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 group cursor-pointer"
              >

                {isLoading ? (
                  <span>Sending OTP...</span>
                ) : (
                  <>
                    Send Reset Code
                    <ArrowRight
                      size={16}
                      className="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}

              </Button>

            </form>

          )}

          {/* ====================================== */}
          {/* STEP 2: OTP */}
          {/* ====================================== */}

          {step === 2 && (

            <form
              onSubmit={handleVerifyOtp}
              className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300"
            >

              <div>

                <label
                  htmlFor="otp"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  One-Time Password (OTP)
                </label>

                <div className="relative">

                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <KeyRound size={18} />
                  </div>

                  <input
                    type="text"
                    id="otp"
                    required
                    maxLength={6}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]{6}"
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-colors tracking-[0.5em] font-mono text-center text-lg"
                    placeholder="••••••"
                    value={otp}
                    onChange={(e) => {
                      setOtp(
                        e.target.value.replace(/\D/g, "").slice(0, 6)
                      );
                      setError("");
                    }}
                  />

                </div>

              </div>

              <Button
                type="submit"
                disabled={isLoading || otp.length !== 6}
                className="w-full flex justify-center items-center py-5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-green-800 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 group cursor-pointer"
              >

                {isLoading ? (
                  <span>Verifying...</span>
                ) : (
                  <>
                    Verify OTP
                    <ArrowRight
                      size={16}
                      className="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}

              </Button>

              <div className="text-center mt-4">

                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setOtp("");
                    setError("");
                  }}
                  className="text-sm text-slate-500 hover:text-green-600 transition-colors cursor-pointer"
                >
                  Didn't receive code? Try again
                </button>

              </div>

            </form>

          )}

          {/* ====================================== */}
          {/* STEP 3: NEW PASSWORD */}
          {/* ====================================== */}

          {step === 3 && (

            <form
              onSubmit={handleResetPassword}
              className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300"
            >

              {/* New Password */}

              <div>

                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  New Password
                </label>

                <div className="relative">

                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock size={18} />
                  </div>

                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    required
                    minLength={6}
                    maxLength={20}
                    autoComplete="new-password"
                    className="block w-full pl-10 pr-10 py-2.5 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-colors"
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* Confirm Password */}

              <div>

                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Confirm Password
                </label>

                <div className="relative">

                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <CheckCircle2 size={18} />
                  </div>

                  <input
                    type={showPassword ? "text" : "password"}
                    id="confirmPassword"
                    required
                    minLength={6}
                    maxLength={20}
                    autoComplete="new-password"
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-colors"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setError("");
                    }}
                  />

                </div>

              </div>

              {/* Password Requirements */}

              <div className="text-xs text-slate-500 space-y-1">
                <p>Password must contain:</p>
                <p>• 6–20 characters</p>
                <p>• At least one uppercase and lowercase letter</p>
                <p>• At least one number and special character</p>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-green-800 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 group cursor-pointer"
              >

                {isLoading ? (
                  <span>Resetting...</span>
                ) : (
                  <>
                    Reset Password
                    <ArrowRight
                      size={16}
                      className="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}

              </Button>

            </form>

          )}

          {/* ====================================== */}
          {/* FOOTER LINKS */}
          {/* ====================================== */}

          {step === 1 && (

            <div className="mt-8 text-center text-sm animate-in fade-in duration-300">

              <p className="text-slate-600">
                Remember your password?{" "}
                <Link
                  href="/signin"
                  className="font-semibold text-green-600 hover:text-green-500 hover:underline transition-all"
                >
                  Sign In
                </Link>
              </p>

              <p className="text-slate-600 mt-2">
                Don't have an account?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-slate-800 hover:text-slate-900 hover:underline transition-all"
                >
                  Sign Up
                </Link>
              </p>

            </div>

          )}

          {/* ====================================== */}
          {/* SUPPORT */}
          {/* ====================================== */}

          <div className="relative mt-8">

            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>

            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-slate-400">
                Support
              </span>
            </div>

          </div>

          <div className="mt-6 text-center">

            <p className="text-xs text-slate-500">
              Still having trouble?{" "}
              <Link
                href="/contact"
                className="font-medium text-slate-700 hover:text-green-600 underline decoration-slate-300 underline-offset-4 transition-colors"
              >
                Contact Customer Service
              </Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ForgotPassword;
