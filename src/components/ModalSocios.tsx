"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { X, Mail, Lock, ShieldCheck, Eye, EyeOff, ArrowRight } from "lucide-react";

interface ModalSociosProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ModalSocios({ isOpen, onClose }: ModalSociosProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Por favor, completa todos los campos de acceso.");
      return;
    }
    
    setIsLoading(true);
    setError("");

    // Simulate login request
    setTimeout(() => {
      if (email === "vmmtz.03@gmail.com" && password.length >= 7) {
        setIsLoading(false);
        onClose();
        router.push("/socios/dashboard");
      } else {
        setIsLoading(false);
        if (email !== "vmmtz.03@gmail.com") {
          setError("El correo electrónico no está registrado en el sistema de reservas.");
        } else {
          setError("Contraseña o código de reserva incorrecto. Debe contener al menos 7 caracteres.");
        }
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      
      {/* Backdrop Backdrop blur filter and fade transition */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm cursor-pointer"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 15 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="bg-white border border-slate-200 rounded-2xl p-10 max-w-md w-full relative z-10 shadow-lg"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg border border-slate-200 hover:border-slate-350 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-all cursor-pointer active:scale-95"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header content */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-500 text-[9px] font-semibold tracking-wider uppercase mb-3.5">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-650" />
            Portal de Clientes
          </div>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">Mis Reservas</h3>
          <p className="text-xs text-slate-550 leading-relaxed mt-2">
            Consulta tus vuelos comprados, el estado de tus reservaciones y descarga tus pases de abordar.
          </p>
        </div>

        {/* Form elements */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-start gap-2.5 animate-fadeIn">
              <span className="w-1.5 h-1.5 mt-1.5 bg-red-500 rounded-full shrink-0" />
              <span className="leading-relaxed">{error}</span>
            </div>
          )}

          {/* Email input field */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-[10px] font-semibold text-slate-700 uppercase tracking-wider">
              Correo Electrónico
            </label>
            <div className="relative group">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                disabled={isLoading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cliente@aerovuelos.com"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 text-xs focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          {/* Password input field */}
          <div className="flex flex-col space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-semibold text-slate-700 uppercase tracking-wider">
                Código de Reserva o Contraseña
              </label>
              <a href="#" className="text-[10px] text-slate-400 hover:text-indigo-650 transition-colors">
                ¿Lo olvidaste?
              </a>
            </div>
            <div className="relative group">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                required
                disabled={isLoading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="RES-XXXX o contraseña"
                className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 text-xs focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <button
                type="button"
                disabled={isLoading}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-750 transition-colors cursor-pointer disabled:opacity-50"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Keep logged in checkbox */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember"
              disabled={isLoading}
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 accent-indigo-600 rounded border-slate-200 bg-slate-50 text-slate-900 focus:ring-0 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <label htmlFor="remember" className="ml-2 text-xs text-slate-505 select-none cursor-pointer">
              Mantener mi sesión activa en este dispositivo
            </label>
          </div>

          {/* Login Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs tracking-wider uppercase rounded-lg transition-all duration-200 cursor-pointer active:scale-95 flex items-center justify-center gap-2 group disabled:opacity-75 disabled:pointer-events-none shadow-sm shadow-indigo-600/10"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Ingresar al Portal
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer info text */}
        <div className="mt-8 pt-5 border-t border-slate-100 text-center">
          <p className="text-[10px] text-slate-400 leading-relaxed">
            Para consultas rápidas, también puedes ingresar usando el código de reserva de 6 dígitos impreso en tu comprobante de pago.
          </p>
        </div>

      </motion.div>
    </div>
  );
}
