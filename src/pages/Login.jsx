import { useState, useEffect, useRef } from "react";
import { Eye, EyeOff, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/Mickey's_PrimaryLogo.svg";
import useAuth, { useLoginOtp, useSendOtp } from "../hooks/useAuth";
import toast from "react-hot-toast";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [loginMethod, setLoginMethod] = useState("phone");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [verifying, setVerifying] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [cleanPhone, setCleanPhone] = useState("");

  const otpRefs = useRef([]);

  const sendOtpMutation = useSendOtp();
  const loginOtpMutation = useLoginOtp();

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
    if (error) setError("");
  };

  // -------- Step 1: send OTP --------
  const handleSubmitphone = async (e) => {
    e.preventDefault();

    const phone = formData.phone.trim();
    const cleaned = phone.replace(/\D/g, "");

    const isValidPhone = /^[2-9]\d{2}[2-9]\d{6}$/.test(cleaned);
    if (!isValidPhone) {
      setError("Please enter a valid 10-digit mobile number.");
      toast.warning("Please enter a valid mobile number.");
      return;
    }

    try {
      setError("");
      const response = await sendOtpMutation.mutateAsync({ phone: cleaned });
      setCleanPhone(cleaned);
      setOtpSent(true);
      setResendTimer(60);
      setOtp(["", "", "", "", "", ""]);
      toast.success("OTP sent successfully");
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (err) {
      const message =
        err?.response?.data?.message || "Unable to send OTP. Please try again.";
      setError(message);
      toast.error(message);
    }
  };

  // -------- OTP input handlers --------
  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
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
    const code = otp.join("");

    if (code.length !== 6) {
      setError("Please enter the 6-digit OTP.");
      return;
    }

    try {
      setError("");
      setVerifying(true);

      const response = await loginOtpMutation.mutateAsync({
        phone: cleanPhone,   // use the cleaned phone, not raw formData.phone
        otp: code,
      });

      if (response.success) {
        toast.success("Login successful");
        navigate("/my-mickeys");
      }
    } catch (err) {
      const message =
        err?.response?.data?.message || "Invalid OTP. Please try again.";
      setError(message);
      toast.error(message);
      setOtp(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
    } finally {
      setVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    try {
      setError("");
      await sendOtpMutation.mutateAsync({ phone: cleanPhone });
      toast.success("A new code has been sent.");
      setResendTimer(60);
      setOtp(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not resend OTP.");
    }
  };

  return (
    <main className="min-h-[100svh] bg-cream-50 text-roast overflow-x-hidden">
      <div className="grid min-h-[100svh] lg:grid-cols-2">
        {/* LEFT - BRAND PANEL (unchanged) */}
        <div className="relative hidden overflow-hidden bg-mellow-yellow lg:flex">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full border border-terracotta/30" />
          <div className="absolute -bottom-40 -right-32 h-[28rem] w-[28rem] rounded-full border border-terracotta/20" />
          <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">
            <Link to="/" className="font-serif text-3xl text-cream-50">
              <img className="w-[110px]" src={logo} alt="logo" />
            </Link>
            <div className="max-w-md">
              <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.3em] text-dusty-plumb">
                Welcome back
              </p>
              <h1 className="font-serif text-5xl leading-[1.05] text-cream-50 xl:text-6xl">
                Good to see
                <br />
                <span className="text-dusty-plumb">you again.</span>
              </h1>
              <p className="mt-6 font-sans text-sm leading-7 text-dusty-plumb/70">
                Sign in to keep track of your favourites, reservations, rewards
                and everything happening at Mickey's.
              </p>
            </div>
            <p className="font-sans text-xs text-dusty-plumb/90">
              © {new Date().getFullYear()} Mickey's Café & Lounge
            </p>
          </div>
        </div>

        {/* RIGHT - LOGIN */}
        <div className="flex min-h-[100svh] items-center justify-center bg-theme-cream px-5 py-6 sm:px-10 lg:px-16 lg:py-12">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="mb-6 sm:mb-10 lg:hidden">
              <Link to="/" className="font-serif text-3xl text-roast">
                <img className="w-[110px]" src={logo} alt="logo" />
              </Link>
            </div>

            {/* ============ STEP 1: PHONE ============ */}
            {!otpSent && (
              <>
                <div className="mb-6 sm:mb-9">
                  <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.25em] text-terracotta">
                    Welcome back
                  </p>
                  <h2 className="font-serif text-4xl md:text-5xl">Sign in</h2>
                  <p className="mt-3 font-sans text-sm text-roast/55">
                    We'll send a 6-digit code to your phone.
                  </p>
                </div>

                <form onSubmit={handleSubmitphone} className="space-y-5">
                  <div>
                    <label className="mb-2 block font-sans text-xs font-bold uppercase tracking-wider text-roast/70">
                      Mobile Number
                    </label>
                    <div className="flex h-14 w-full overflow-hidden rounded-xl border border-roast/15 bg-white focus-within:border-terracotta focus-within:ring-2 focus-within:ring-terracotta/10">
                      <span className="flex items-center border-r border-roast/15 px-5 font-sans text-sm font-semibold text-roast/70">
                        +1
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter your mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={sendOtpMutation.isPending}
                        maxLength={12}
                        className="h-full w-full bg-transparent px-5 font-sans text-sm outline-none placeholder:text-roast/30"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="font-sans text-sm text-red-600">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={sendOtpMutation.isPending}
                    className="group flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-terracotta font-sans text-sm font-bold text-white transition hover:bg-terracotta-dark disabled:opacity-70"
                  >
                    {sendOtpMutation.isPending
                      ? "Sending OTP..."
                      : "Continue with Phone"}
                    {!sendOtpMutation.isPending && <ArrowRight size={17} />}
                  </button>
                </form>
              </>
            )}

            {/* ============ STEP 2: OTP ============ */}
            {otpSent && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setOtp(["", "", "", "", "", ""]);
                    setError("");
                  }}
                  className="mb-6 inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-roast/60 hover:text-terracotta"
                >
                  <ArrowLeft size={15} /> Back
                </button>

                <div className="mb-8">
                  <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.25em] text-terracotta">
                    Verify your number
                  </p>
                  <h2 className="font-serif text-4xl md:text-5xl">
                    Enter the code
                  </h2>
                  <p className="mt-3 font-sans text-sm text-roast/55">
                    We sent a 6-digit code to{" "}
                    <span className="font-semibold text-roast">
                      +1 {cleanPhone}
                    </span>
                    . It expires in 10 minutes.
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div
                    className="flex justify-between gap-2"
                    onPaste={handleOtpPaste}
                  >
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
                        disabled={verifying}
                        className="h-14 w-12 rounded-xl border border-roast/15 bg-white text-center font-serif text-2xl outline-none transition focus:border-terracotta focus:ring-2 focus:ring-terracotta/10 sm:w-14"
                      />
                    ))}
                  </div>

                  {error && (
                    <p className="font-sans text-sm text-red-600">{error}</p>
                  )}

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
                        Verify & Login
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-6 text-center font-sans text-sm text-roast/55">
                  Didn't receive it?{" "}
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resendTimer > 0 || sendOtpMutation.isPending}
                    className="font-bold text-terracotta hover:text-terracotta-dark disabled:opacity-50"
                  >
                    {resendTimer > 0
                      ? `Resend in ${resendTimer}s`
                      : "Resend code"}
                  </button>
                </p>
              </>
            )}

            {/* Register link */}
            <p className="mt-8 text-center font-sans text-sm text-roast/55">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-terracotta hover:text-terracotta-dark"
              >
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;