import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

export default function AuthModal({ isOpen, onClose }) {
  const { login, register, sendOtp, verifyOtp } = useAuth();
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  const startTimer = () => {
    setTimer(30);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) { clearInterval(interval); return 0; }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSendOtp = async () => {
    if (phone.length !== 10) return toast.error("Enter a valid 10-digit phone number");
    setLoading(true);
    try {
      const data = await sendOtp(phone);
      toast.success(`OTP sent! (Dev: ${data.development_otp})`);
      setStep("otp");
      startTimer();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send OTP");
    }
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 4) return toast.error("Enter a valid 4-digit OTP");
    setLoading(true);
    try {
      await verifyOtp(phone, otp);
      toast.success("Welcome to AllUNeed!");
      onClose();
      resetForm();
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP");
    }
    setLoading(false);
  };

  const handleRegister = async () => {
    if (!name.trim()) return toast.error("Name is required");
    if (phone.length !== 10) return toast.error("Enter a valid phone number");
    setLoading(true);
    try {
      await register(name, phone, email, password);
      toast.success("Account created successfully!");
      onClose();
      resetForm();
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
    setLoading(false);
  };

  const handleLogin = async () => {
    if (phone.length !== 10) return toast.error("Enter a valid phone number");
    setLoading(true);
    try {
      await login(phone, password);
      toast.success("Welcome back!");
      onClose();
      resetForm();
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
    setLoading(false);
  };

  const resetForm = () => {
    setStep("phone");
    setPhone("");
    setOtp("");
    setName("");
    setEmail("");
    setPassword("");
    setIsRegister(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <button onClick={handleClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors z-10">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="bg-gradient-to-br from-brand-500 to-brand-700 p-8 text-center">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">A</span>
          </div>
          <h2 className="text-2xl font-bold text-white">Welcome to AllUNeed</h2>
          <p className="text-brand-100 mt-1">Professional home services at your doorstep</p>
        </div>

        <div className="p-8">
          {step === "phone" && !isRegister && (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-gray-900">Login with Phone</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                <div className="flex">
                  <span className="flex items-center px-3 bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl text-sm text-gray-600">+91</span>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Enter 10-digit number" className="input-field !rounded-l-none flex-1" maxLength={10} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password (optional)</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="input-field" />
              </div>
              <button onClick={handleLogin} disabled={loading} className="btn-primary w-full disabled:opacity-50">
                {loading ? "Logging in..." : "Login"}
              </button>
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
                <div className="relative flex justify-center text-sm"><span className="px-4 bg-white text-gray-500">or</span></div>
              </div>
              <button onClick={() => { setIsRegister(true); }} className="btn-secondary w-full">Create New Account</button>
            </div>
          )}

          {step === "phone" && isRegister && (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-gray-900">Create Account</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                <div className="flex">
                  <span className="flex items-center px-3 bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl text-sm text-gray-600">+91</span>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Enter 10-digit number" className="input-field !rounded-l-none flex-1" maxLength={10} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email (optional)</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create password" className="input-field" />
              </div>
              <button onClick={handleRegister} disabled={loading} className="btn-primary w-full disabled:opacity-50">
                {loading ? "Creating account..." : "Sign Up"}
              </button>
              <button onClick={() => setIsRegister(false)} className="btn-ghost w-full text-sm">Already have an account? Login</button>
            </div>
          )}

          {step === "otp" && (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-gray-900">Verify OTP</h3>
              <p className="text-sm text-gray-500">We've sent a 4-digit code to +91 {phone}</p>
              <div className="flex gap-3 justify-center">
                {[0, 1, 2, 3].map((i) => (
                  <input
                    key={i}
                    type="tel"
                    maxLength={1}
                    value={otp[i] || ""}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      setOtp(otp.substring(0, i) + val + otp.substring(i + 1));
                      if (val && e.target.nextElementSibling) e.target.nextElementSibling.focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !otp[i] && e.target.previousElementSibling) {
                        e.target.previousElementSibling.focus();
                      }
                    }}
                    className="w-14 h-14 text-center text-xl font-bold input-field !rounded-xl"
                  />
                ))}
              </div>
              <button onClick={handleVerifyOtp} disabled={loading || otp.length !== 4} className="btn-primary w-full disabled:opacity-50">
                {loading ? "Verifying..." : "Verify & Continue"}
              </button>
              <div className="text-center">
                {timer > 0 ? (
                  <span className="text-sm text-gray-500">Resend OTP in {timer}s</span>
                ) : (
                  <button onClick={handleSendOtp} className="text-sm text-brand-600 font-medium hover:underline">Resend OTP</button>
                )}
              </div>
              <button onClick={() => { setStep("phone"); setOtp(""); }} className="btn-ghost w-full text-sm">Change Number</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
