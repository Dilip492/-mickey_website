import { useState, useEffect, useRef } from "react";
import { Eye, EyeOff, ArrowRight, Coffee, CheckCircle2, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import logoWhite from "../assets/Mickey's_PrimaryLogo.svg";
import logo from "../assets/Mickey's_PrimaryLogo.svg";
import useAuth, { useRegisterSendOtp } from "../hooks/useAuth";
import toast from "react-hot-toast";
// import api from "../services/api"; // adjust to your axios instance

function Register() {
  const [step, setStep] = useState("form"); // "form" | "otp" | "success"
  const [showPassword, setShowPassword] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    terms: false,
  });

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [resendTimer, setResendTimer] = useState(0);
  const [otpToken, setOtpToken] = useState(null);

 const RegisterSendmutation  = useRegisterSendOtp();

  const otpRefs = useRef([]);

  // Resend countdown
  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setInterval(() => setResendTimer((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [resendTimer]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // -------- Step 1: validate + send OTP --------
  const handleSendOtp = async (e) => {
    e?.preventDefault();
    setError("");
    setFieldErrors({});

    const email = formData.email.trim().toLowerCase();

    if (!formData.name.trim()) {
      setFieldErrors({ name: ["Please enter your full name."] });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldErrors({ email: ["Please enter a valid email address."] });
      return;
    }
    if (!formData.phone.trim()) {
      setFieldErrors({ phone: ["Please enter your phone number."] });
      return;
    }
    if (!formData.terms) {
      setFieldErrors({ terms: ["Please accept the Terms & Conditions."] });
      return;
    }

    setLoading(true);
    try {
      const res = await register(formData);


      toast.success(res.data?.message || "OTP sent to your email.");
      setStep("otp");
      setResendTimer(60);
      // focus first OTP box
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) {
        setFieldErrors(data.errors);
        const first = Object.values(data.errors).flat()[0];
        if (first) toast.error(first);
      } else {
        toast.error(data?.message || err.message || "Could not send OTP.");
      }
    } finally {
      setLoading(false);
    }
  };

  // -------- OTP input handling --------
  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return; // digits only
    const next = [...otp];
    next[index] = value;
    setOtp(next);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = pasted.split("");
    while (next.length < 6) next.push("");
    setOtp(next);
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  // -------- Step 2: verify OTP --------
  const handleVerifyOtp = async (e) => {
    e?.preventDefault();
    setError("");

    const code = otp.join("");
    if (code.length !== 6) {
      toast.error("Please enter the 6-digit code.");
      return;
    }

    setVerifying(true);
    try {
      // const res = await api.post("/otp/verify", {
      //   email: formData.email.trim().toLowerCase(),
      //   otp: code,
      //   purpose: "register",
      // });

       const res = await RegisterSendmutation.mutateAsync({
          phone: formData.phone,
          otp:code
        });

        console.log("response register opt", res);


      if (!res.data?.verified && !res.data?.success) {
        throw new Error(res.data?.message || "Invalid or expired OTP.");
      }

      const token = res.data?.token || res.data?.data?.token || null;
      setOtpToken(token);

      // -------- Step 3: complete registration --------
      // Option A: call register() now (no password in this form)
      // Option B: call /user/register with the otp token
      await completeRegistration(token);

    } catch (err) {
      const data = err.response?.data;
      toast.error(
        data?.message || data?.error || err.message || "Invalid OTP. Please try again."
      );
      // clear OTP boxes on failure
      setOtp(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
    } finally {
      setVerifying(false);
    }
  };

  const completeRegistration = async (token) => {
    setLoading(true);
    try {
      // If your backend register endpoint requires the OTP token:
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        otp_token: token, // backend verifies this
      };

      const response = await register(payload);
      toast.success(response?.message || "Account created successfully!");
      setStep("success");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) {
        setFieldErrors(data.errors);
        const first = Object.values(data.errors).flat()[0];
        toast.error(first || "Registration failed.");
      } else {
        toast.error(data?.message || err.message || "Registration failed.");
      }
      // If registration failed after OTP was verified, let user retry step 1
      setStep("form");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setLoading(true);
    try {
      await api.post("/otp/send", {
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        purpose: "register",
      });
      toast.success("A new code has been sent.");
      setResendTimer(60);
      setOtp(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  // -------- Render --------
  return (
    <main className="min-h-screen bg-cream-50 text-roast">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT BRAND PANEL — unchanged */}
        <div className="relative hidden overflow-hidden bg-mellow-yellow lg:flex">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/20" />
          <div className="absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full border border-white/15" />
          <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">
            <Link to="/" className="font-serif text-3xl text-dusty-plumb">
              <img className="w-[110px]" src={logoWhite} alt="" />
            </Link>
            <div className="max-w-md">
              <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.3em] text-dusty-plumb/70">
                Join the family
              </p>
              <h1 className="font-serif text-5xl leading-[1.05] text-dusty-plumb xl:text-6xl">
                More good
                <br />
                <span className="text-cream-100">moments await.</span>
              </h1>
              <p className="mt-6 font-sans text-sm leading-7 text-dusty-plumb/75">
                Create your Mickey's account and make your café experience even more personal.
              </p>
              <div className="mt-8 space-y-3 font-sans text-sm text-dusty-plumb/80">
                <p>✓ Save your favourite menu items</p>
                <p>✓ Stay updated with special events</p>
                <p>✓ Get access to exclusive offers</p>
              </div>
            </div>
            <p className="font-sans text-xs text-dusty-plumb/50">
              © {new Date().getFullYear()} Mickey's Café & Lounge
            </p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex items-center bg-theme-cream justify-center px-6 py-12 sm:px-10 lg:px-16">
          <div className="w-full max-w-md">
            <div className="mb-10 lg:hidden">
              <Link to="/" className="font-serif text-3xl text-roast">
                <img className="w-[110px]" src={logo} alt="logo" />
              </Link>
            </div>

            {step === "form" && (
              <>
                <div className="mb-8">
                  <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.25em] text-terracotta">
                    Welcome to Mickey's
                  </p>
                  <h2 className="font-serif text-4xl md:text-5xl">Create account</h2>
                  <p className="mt-3 font-sans text-sm text-roast/55">
                    We'll send a 6-digit code to verify your email.
                  </p>
                </div>

                <form onSubmit={handleSendOtp} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="mb-2 block font-sans text-xs font-bold uppercase tracking-wider text-roast/70">
                      Full name
                    </label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`h-13 w-full rounded-xl border bg-white px-5 font-sans text-sm outline-none transition placeholder:text-roast/30 focus:border-terracotta focus:ring-2 focus:ring-terracotta/10 ${
                        fieldErrors.name ? "border-red-500" : "border-roast/15"
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1 font-sans text-xs text-red-600">{fieldErrors.name[0]}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-2 block font-sans text-xs font-bold uppercase tracking-wider text-roast/70">
                      Email address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`h-13 w-full rounded-xl border bg-white px-5 font-sans text-sm outline-none transition placeholder:text-roast/30 focus:border-terracotta focus:ring-2 focus:ring-terracotta/10 ${
                        fieldErrors.email ? "border-red-500" : "border-roast/15"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 font-sans text-xs text-red-600">{fieldErrors.email[0]}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="mb-2 block font-sans text-xs font-bold uppercase tracking-wider text-roast/70">
                      Phone number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (519) 000-0000"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`h-13 w-full rounded-xl border bg-white px-5 font-sans text-sm outline-none transition placeholder:text-roast/30 focus:border-terracotta focus:ring-2 focus:ring-terracotta/10 ${
                        fieldErrors.phone ? "border-red-500" : "border-roast/15"
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 font-sans text-xs text-red-600">{fieldErrors.phone[0]}</p>
                    )}
                  </div>

                  {/* Terms */}
                  <label className="flex cursor-pointer items-start gap-3 pt-1">
                    <input
                      type="checkbox"
                      name="terms"
                      checked={formData.terms}
                      onChange={handleChange}
                      required
                      className="mt-1 h-4 w-4 shrink-0 accent-terracotta"
                    />
                    <span className="font-sans text-xs leading-5 text-roast/55">
                      I agree to Mickey's{" "}
                      <Link to="/terms" className="font-semibold text-terracotta">
                        Terms & Conditions
                      </Link>{" "}
                      and{" "}
                      <Link to="/privacy" className="font-semibold text-terracotta">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                  {fieldErrors.terms && (
                    <p className="font-sans text-xs text-red-600">{fieldErrors.terms[0]}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="group mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-terracotta font-sans text-sm font-bold text-white transition hover:bg-terracotta-dark disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Sending code...
                      </>
                    ) : (
                      <>
                        Send verification code
                        <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-7 text-center font-sans text-sm text-roast/55">
                  Already have an account?{" "}
                  <Link to="/login" className="font-bold text-terracotta hover:text-terracotta-dark">
                    Sign in
                  </Link>
                </p>
              </>
            )}

            {step === "otp" && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setStep("form");
                    setOtp(["", "", "", "", "", ""]);
                  }}
                  className="mb-6 inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-roast/60 hover:text-terracotta"
                >
                  <ArrowLeft size={15} /> Back
                </button>

                <div className="mb-8">
                  <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.25em] text-terracotta">
                    Verify your email
                  </p>
                  <h2 className="font-serif text-4xl md:text-5xl">Enter the code</h2>
                  <p className="mt-3 font-sans text-sm text-roast/55">
                    We sent a 6-digit code to{" "}
                    <span className="font-semibold text-roast">{formData.email}</span>.
                    It expires in 10 minutes.
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div className="flex justify-between gap-2" onPaste={handleOtpPaste}>
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        ref={(el) => (otpRefs.current[i] = el)}
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(i, e)}
                        className="h-14 w-12 rounded-xl border border-roast/15 bg-white text-center font-serif text-2xl outline-none transition focus:border-terracotta focus:ring-2 focus:ring-terracotta/10 sm:w-14"
                      />
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={verifying || otp.join("").length !== 6}
                    className="group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-terracotta font-sans text-sm font-bold text-white transition hover:bg-terracotta-dark disabled:opacity-60"
                  >
                    {verifying ? (
                      <>
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        Verify & create account
                        <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-6 text-center font-sans text-sm text-roast/55">
                  Didn't receive it?{" "}
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resendTimer > 0 || loading}
                    className="font-bold text-terracotta hover:text-terracotta-dark disabled:opacity-50"
                  >
                    {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend code"}
                  </button>
                </p>
              </>
            )}

            {step === "success" && (
              <div className="text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle2 size={52} className="text-green-600" />
                </div>
                <h2 className="mt-7 font-serif text-3xl">Welcome to Mickey's!</h2>
                <p className="mt-3 font-sans text-sm text-roast/60">
                  Your account is ready. Redirecting you to sign in...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Register;