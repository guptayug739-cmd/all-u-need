import React from "react";
import { FiSmartphone, FiCheckCircle } from "react-icons/fi";

export default function DownloadApp() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-600 to-indigo-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get the AllUNeed App</h2>
            <p className="text-white/80 text-lg mb-8">Book services on the go. Fast, easy, and convenient.</p>
            <div className="space-y-3 mb-8">
              {["Instant booking confirmation", "Real-time professional tracking", "Secure online payments", "24/7 customer support"].map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <FiCheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-white/90">{f}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
                <FiSmartphone className="w-6 h-6" />
                <div className="text-left">
                  <p className="text-[10px] text-gray-400">Download on the</p>
                  <p className="text-sm font-semibold -mt-0.5">App Store</p>
                </div>
              </button>
              <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
                <FiSmartphone className="w-6 h-6" />
                <div className="text-left">
                  <p className="text-[10px] text-gray-400">Get it on</p>
                  <p className="text-sm font-semibold -mt-0.5">Google Play</p>
                </div>
              </button>
            </div>
          </div>

          <div className="flex-shrink-0">
            <div className="w-72 h-[400px] bg-white/10 backdrop-blur-sm rounded-[2.5rem] border-4 border-white/20 flex items-center justify-center p-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-400 to-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">A</span>
                </div>
                <p className="text-white/80 text-sm font-medium">AllUNeed</p>
                <p className="text-white/50 text-xs mt-1">Coming Soon</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
