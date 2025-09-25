"use client";
import React, { useEffect, useRef, useState } from "react";
import Divider from "../divider/page";
import Alts from "../alts/page";
import Footer from "../footer/page";
import NoAccount from "../../components/noAccount/page";
import Successful from "../successfull/page"; // adjust path if your file lives elsewhere

function Login() {
  const [signUp, setSignUp] = useState(false);
  const [forgotStep, setForgotStep] = useState<
    "none" | "reset" | "confirmEmail"
  >("none");
  const [signUpStep, setSignUpStep] = useState<"form" | "otp" | "verified">(
    "form"
  );
  const [otp, setOtp] = useState<string[]>(["", "", "", "", ""]);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  // reset/password/confirm-email states (controlled)
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");

  // sign-in controlled inputs
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [remindMe, setRemindMe] = useState(false);

  // sign-up controlled inputs
  const [signupEmail, setSignupEmail] = useState("");
  const [signupUsername, setSignupUsername] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleToggle = () => {
    setSignUp(!signUp);
    setForgotStep("none");
    setSignUpStep("form");
    clearFields();
  };

  function clearFields() {
    setNewPassword("");
    setConfirmPassword("");
    setConfirmEmail("");
    setError("");
    setInfo("");
    setOtp(["", "", "", "", ""]);
    otpRefs.current = [];

    // login/sign-up/reset UI fields
    setLoginEmail("");
    setLoginPassword("");
    setRemindMe(false);

    setSignupEmail("");
    setSignupUsername("");
    setSignupPassword("");
  }

  // Reset password handlers
  const handleResetSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!newPassword || !confirmPassword) {
      setError("Please fill both password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setForgotStep("confirmEmail");
  };

  const handleConfirmEmailSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!confirmEmail) {
      setError("Please enter your email.");
      return;
    }
    // TODO: call API to finalize reset
    setInfo("Password reset successful. You can now sign in.");
    setForgotStep("none");
    clearFields();
  };

  // Sign up handlers
  const handleSignUpSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // you might validate signupEmail/signupUsername/signupPassword here
    setSignUpStep("otp");
    setError("");
  };

  const handleOtpSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!otp.every((d) => d !== "")) {
      setError("Please enter the full 5-digit OTP.");
      return;
    }
    setSignUpStep("verified");
    setError("");
  };

  useEffect(() => {
    if (signUpStep === "otp") {
      // focus first OTP input
      const firstInput = otpRefs.current[0];
      firstInput?.focus();
    }
  }, [signUpStep]);

  const handleOtpChange = (value: string, idx: number) => {
    const digit = value.replace(/[^0-9]/g, "").slice(0, 1);
    const newOtp = [...otp];
    newOtp[idx] = digit;
    setOtp(newOtp);
    if (digit && idx < otp.length - 1) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    idx: number
  ) => {
    if (e.key === "Backspace") {
      if (otp[idx] === "" && idx > 0) {
        otpRefs.current[idx - 1]?.focus();
      } else {
        const newOtp = [...otp];
        newOtp[idx] = "";
        setOtp(newOtp);
      }
    } else if (e.key === "ArrowLeft" && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowRight" && idx < otp.length - 1) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const paste = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 5);
    if (!paste) return;
    const newOtp = ["", "", "", "", ""];
    for (let i = 0; i < paste.length; i++) {
      newOtp[i] = paste[i];
    }
    setOtp(newOtp);
    const nextIndex = Math.min(paste.length, 4);
    setTimeout(() => otpRefs.current[nextIndex]?.focus(), 0);
  };

  return (
    <div className="flex flex-col gap-4 items-center h-screen">
      {forgotStep === "reset" ? (
        <>
          <div className="font-bold mt-12">Choose a New Password</div>
          <div className="text-gray-300 text-sm">
            Please choose a new password
          </div>
          <form onSubmit={handleResetSubmit} className="w-full max-w-sm">
            <input
              placeholder="New Password"
              className="w-85 h-10 border border-gray-300 m-1 rounded-lg pl-2"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <input
              placeholder="Confirm New Password"
              className="w-85 h-10 border border-gray-300 m-1 rounded-lg pl-2"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            {error && <p className="text-red-500 text-sm ml-2">{error}</p>}
            <button
              type="submit"
              className="h-10 w-85 text-white text-sm rounded-lg px-4 mt-3 bg-[linear-gradient(90deg,#1D2588_0%,#474BE0_67.3%,#474BE0_67.31%,#7788E2_97.16%)] cursor-pointer"
            >
              Reset
            </button>
            <div
              className="text-sm mt-10 text-gray-500 text-center m-2 w-85 cursor-pointer"
              onClick={() => {
                setForgotStep("none");
                clearFields();
              }}
            >
              <div className="justify-center items-center">
                Dont want to continue?{" "}
                <span className="text-indigo-500">Sign in</span>
              </div>
            </div>
          </form>
        </>
      ) : forgotStep === "confirmEmail" ? (
        <>
          <div className="font-bold mt-12">Enter your Email</div>
          <div className="text-gray-300 text-sm">
            We will send you a confirmation code
          </div>
          <form onSubmit={handleConfirmEmailSubmit} className="w-full max-w-sm">
            <input
              placeholder="Email"
              className="w-85 h-10 border border-gray-300 m-1 rounded-lg pl-2"
              type="email"
              value={confirmEmail}
              onChange={(e) => setConfirmEmail(e.target.value)}
              required
            />
            {error && <p className="text-red-500 text-sm ml-2">{error}</p>}
            {info && <p className="text-green-600 text-sm ml-2">{info}</p>}
            <button
              type="submit"
              className="h-10 w-85 mt-6 text-sm text-white rounded-lg px-4 bg-[linear-gradient(90deg,#1D2588_0%,#474BE0_67.3%,#474BE0_67.31%,#7788E2_97.16%)] cursor-pointer"
            >
              Verify
            </button>
            <div
              className="text-sm mt-10 text-gray-500 text-center m-2 w-85 cursor-pointer"
              onClick={() => {
                setForgotStep("none");
                clearFields();
              }}
            >
              <div className="justify-center items-center">
                Dont want to continue?{" "}
                <span className="text-indigo-500">Sign in</span>
              </div>
            </div>
          </form>
        </>
      ) : signUp ? (
        signUpStep === "form" ? (
          <>
            <div className="font-bold mt-12">Sign Up</div>
            <div className="text-gray-300 text-sm">
              Create an account to get started
            </div>
            <form onSubmit={handleSignUpSubmit} className="w-full max-w-sm">
              <input
                placeholder="Email or Phone number"
                className="w-85 h-10 border border-gray-300 m-1 rounded-lg pl-2"
                type="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required
              />
              <input
                placeholder="Username"
                className="w-85 h-10 border border-gray-300 m-1 rounded-lg pl-2"
                type="text"
                value={signupUsername}
                onChange={(e) => setSignupUsername(e.target.value)}
                required
              />
              <input
                placeholder="Password"
                className="w-85 h-10 border border-gray-300 m-1 rounded-lg pl-2"
                type="password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                required
              />
              <button
                type="submit"
                className="w-85 ml-2 h-10 mt-3 text-white rounded-lg bg-[linear-gradient(90deg,#1D2588_0%,#474BE0_67.3%,#474BE0_67.31%,#7788E2_97.16%)] cursor-pointer"
              >
                Sign up
              </button>
            </form>
            <NoAccount
              handleToggle={handleToggle}
              text="Already have an account?"
              linkText="Sign in"
            />
          </>
        ) : signUpStep === "otp" ? (
          <>
            <div className="font-bold mt-12">Enter verification code</div>
            <div className="text-gray-300 text-sm">
              Please enter the 5-digit OTP sent to your email
            </div>
            <form onSubmit={handleOtpSubmit} className="w-full max-w-sm">
              <div className="mt-5 text-xs ml-1 text-gray-300">
                <span>Enter verification code here</span>
              </div>
              <div className="flex justify-between mt-4">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className="w-12 h-12 border border-gray-300 m-1 rounded-lg text-center text-lg"
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, idx)}
                    onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                    onPaste={handleOtpPaste}
                    required
                  />
                ))}
              </div>
              {error && (
                <p className="text-red-500 text-sm ml-2 mt-2">{error}</p>
              )}
              <button
                type="submit"
                className="h-10 w-94 mt-20 text-sm text-white rounded-lg px-4 bg-[linear-gradient(90deg,#1D2588_0%,#474BE0_67.3%,#474BE0_67.31%,#7788E2_97.16%)] cursor-pointer"
              >
                Verify
              </button>
              <div className="justify-center items-center">
                <div className="text-sm mt-10 text-gray-500 text-center m-2 w-85 cursor-pointer">
                  Didnt receive the code?{" "}
                  <span className="text-indigo-500">Resend</span>
                </div>
              </div>
            </form>
          </>
        ) : (
          <>
            <Successful />
            <div className="flex flex-col items-center justify-center">
              <div className="font-bold mt-1 text-gray-500 text-2xl">
                Verified
              </div>
            </div>
            <div className="text-gray-300 text-sm mt-2">
              Your account has been verified successfully{" "}
            </div>
            <button
              onClick={() => {
                setSignUp(false);
                setSignUpStep("form");
                clearFields();
              }}
              className="h-10 w-85 mt-6 text-sm text-white rounded-lg px-4 bg-[linear-gradient(90deg,#1D2588_0%,#474BE0_67.3%,#474BE0_67.31%,#7788E2_97.16%)] cursor-pointer"
            >
              Back to Login
            </button>
          </>
        )
      ) : (
        <>
          <div className="font-bold mt-12">Sign In</div>
          <div className="text-gray-300 text-sm">
            Welcome back, please login your credentials
          </div>
          <form
            className="w-full max-w-sm"
            onSubmit={(e) => {
              e.preventDefault(); /* handle actual sign-in here */
            }}
          >
            <input
              placeholder="Email"
              className="w-85 h-10 border border-gray-300 m-1 rounded-lg pl-2"
              type="text"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
            />
            <input
              placeholder="Password"
              className="w-85 h-10 border border-gray-300 m-1 rounded-lg pl-2"
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
            />
            <div className="flex w-85 mt-1 mb-4">
              <input
                className="ml-1"
                type="checkbox"
                checked={remindMe}
                onChange={(e) => setRemindMe(e.target.checked)}
              />
              <span className="text-gray-500 text-sm mt-1">Remind me</span>
              <span
                className="text-indigo-500 text-sm m-1 cursor-pointer ml-auto"
                onClick={() => {
                  setForgotStep("reset");
                  clearFields();
                }}
              >
                Forgotten password
              </span>
            </div>
            <button className="w-85 ml-2 h-10 text-white rounded-lg bg-[linear-gradient(90deg,#1D2588_0%,#474BE0_67.3%,#474BE0_67.31%,#7788E2_97.16%)]">
              Sign in
            </button>
          </form>
          <NoAccount
            handleToggle={handleToggle}
            text="Don't have an account?"
            linkText="Sign up"
          />
        </>
      )}

      {forgotStep === "none" && signUpStep === "form" && (
        <>
          <Divider />
          <Alts />
          <Footer />
        </>
      )}
    </div>
  );
}

export default Login;
