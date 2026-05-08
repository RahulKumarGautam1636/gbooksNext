'use client';
import React, { useEffect, useState } from "react";
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from "lucide-react";

type AlertVariant = "success" | "error" | "warning" | "info";

interface AlertProps {
  variant?: AlertVariant;
  title: string;
  message: string;
  onClose?: () => void;
}

const variantStyles = {
  success: {
    container: "bg-green-50 border-green-200",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    Icon: CheckCircle,
  },
  error: {
    container: "bg-red-50 border-red-200",
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
    Icon: AlertCircle,
  },
  warning: {
    container: "bg-yellow-50 border-yellow-200",
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
    Icon: AlertTriangle,
  },
  info: {
    container: "bg-blue-50 border-blue-200",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    Icon: Info,
  },
};

export const Alert: React.FC<AlertProps> = ({ variant = "info", title, message, onClose }) => {
  const styles = variantStyles[variant];
  const Icon = styles.Icon;

  return (
    <div className={`flex items-start gap-4 border rounded-xl p-4 shadow-sm ${styles.container}`}>
      <div className={`flex items-center justify-center w-10 h-10 rounded-full ${styles.iconBg}`}>
        <Icon className={`w-5 h-5 ${styles.iconColor}`} />
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-gray-800">{title}</h4>
        <p className="text-sm text-gray-600 mt-1">{message}</p>
      </div>
      {/* <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
        <X size={18} />
      </button> */}
    </div>
  );
};
  
// <Alert variant="success" title="Payment Successful" message="Your payment has been successfully received." />      // HOW TO USE ALERTS
// <Alert variant="error" title="Payment Connection Failure" message="We're encountering issues payment." />
// <Alert variant="warning" title="Time To Pay Up!" message="You've added admins to your team." />
// <Alert variant="info" title="Update Available" message="New feature and improvements have been added." />


export function AppointmentSuccess({ title, content }: any) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  const reset = () => {
    setAnimate(false);
    setTimeout(() => setAnimate(true), 300);
  };

  return (
    <>
      <div className="w-full bg-white rounded-tl-2xl rounded-tr-2xl rounded-bl-lg rounded-br-lg shadow-2xl shadow-slate-300/60 overflow-visible relative pt-10 pb-8 px-8">
        <div className="mb-12">
          <CheckmarkCircle animate={animate} />
        </div>
        <div className={`text-center mt-4 transition-all duration-500 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`} style={{ transitionDelay: "500ms" }}>
          <p className="text-slate-400 font-medium tracking-wide">{content}</p>
          <h1 className="text-xl font-bold text-slate-800 mt-1">{title}</h1>
        </div>
        <div className={`mt-6 h-1 rounded-full bg-gradient-to-r from-green-300 via-green-400 to-green-300 transition-all duration-700 ${animate ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`} style={{ transitionDelay: "700ms", transformOrigin: "center" }} />
      </div>
    </>
  );
}

function CheckmarkCircle({ animate }: any) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Ripple rings */}
      <div className={`absolute w-28 h-28 rounded-full bg-green-100 transition-all duration-700 ${animate ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} style={{ transitionDelay: "200ms" }} />
      <div className={`absolute w-20 h-20 rounded-full bg-green-200/60 transition-all duration-700 ${animate ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} style={{ transitionDelay: "100ms" }} />
      {/* Main circle */}
      <div className={`relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-500 shadow-lg shadow-green-300 flex items-center justify-center transition-all duration-500 ${animate ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}>
        {/* Checkmark SVG with stroke animation */}
        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M5 13l4 4L19 7"
            style={{
              strokeDasharray: 30,
              strokeDashoffset: animate ? 0 : 30,
              transition: "stroke-dashoffset 0.5s ease 0.4s",
            }}
          />
        </svg>
      </div>
    </div>
  );
}
