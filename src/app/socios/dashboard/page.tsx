"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Plane, 
  LogOut, 
  Award, 
  Activity, 
  ArrowLeft,
  ChevronRight,
  RefreshCw,
  Calendar,
  MapPin,
  Clock,
  ShieldCheck
} from "lucide-react";
import { vuelosMock } from "../../../data/vuelosMock";

export default function SociosDashboard() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/");
  };

  // Mock list of flights purchased by the current customer
  const bookingsMock = [
    { id: "RES-4820", destino: "Kyoto, Japón", fecha: "2026-06-15", aerolinea: "Nippon Air 🇯🇵", precio: "$850.00", estado: "Confirmado" },
    { id: "RES-4819", destino: "Cancún, México", fecha: "2026-06-12", aerolinea: "Aeroméxico 🇲🇽", precio: "$190.00", estado: "Confirmado" },
    { id: "RES-4818", destino: "Alpes Suizos, Suiza", fecha: "2026-06-22", aerolinea: "Swiss Flyer 🇨🇭", precio: "$750.00", estado: "Confirmado" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans relative overflow-hidden">
      
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => router.push("/")}>
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Plane className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight text-slate-900">
              Aero<span className="text-indigo-650">Vuelos</span>
            </span>
            <span className="ml-2.5 px-2 py-0.5 rounded bg-slate-100 text-[10px] text-slate-600 font-semibold tracking-wider uppercase border border-slate-200">
              Cliente
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs font-bold text-slate-800">vmmtz.03@gmail.com</span>
              <span className="text-[10px] text-indigo-600 font-semibold">Cliente Premium</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2.5 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-350 rounded-xl text-slate-550 hover:text-slate-800 transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-2 group"
              title="Cerrar Sesión"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-xs font-semibold hidden sm:inline">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        
        {/* Title Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1.5">
              <Activity className="w-4 h-4 text-indigo-600" />
              Portal de Reservaciones
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Bienvenido, Víctor Mendoza</h2>
          </div>
          <button 
            onClick={() => router.push("/")}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-900 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver al Buscador
          </button>
        </div>

        {/* Passenger Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {/* KPI 1: Flights purchased */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm relative overflow-hidden group"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-indigo-600">
                <Plane className="w-5 h-5" />
              </span>
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                Próximo viaje en 1 día
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Vuelos Comprados</p>
            <h4 className="text-3xl font-bold text-slate-900 mt-1">3 Vuelos</h4>
          </motion.div>

          {/* KPI 2: Club Miles */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm relative overflow-hidden group"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-indigo-600">
                <Award className="w-5 h-5" />
              </span>
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                Socio Gold
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Millas Club AeroVuelos</p>
            <h4 className="text-3xl font-bold text-slate-900 mt-1">12,450</h4>
          </motion.div>

          {/* KPI 3: Check-in status */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm relative overflow-hidden group"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-indigo-600">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Listos
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Pases de Abordar</p>
            <h4 className="text-3xl font-bold text-slate-900 mt-1">Abiertos</h4>
          </motion.div>

          {/* KPI 4: Siguiente Destino */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm relative overflow-hidden group"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-indigo-600">
                <Calendar className="w-5 h-5" />
              </span>
              <span className="relative flex h-2 w-2 mt-2 mr-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-650"></span>
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Siguiente Destino</p>
            <h4 className="text-2xl font-bold text-slate-900 mt-1 flex items-center gap-1.5">
              Kyoto <span className="text-xs font-semibold text-indigo-600 tracking-wide uppercase">Confirmado</span>
            </h4>
          </motion.div>
        </section>

        {/* Main Passenger Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          
          {/* Purchased Flights Table */}
          <section className="lg:col-span-2 bg-white border border-slate-200/80 p-6 sm:p-8 rounded-2xl shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-650" />
                Historial de Vuelos Comprados
              </h3>
              <button className="p-2 hover:bg-slate-50 border border-transparent hover:border-slate-200 rounded-lg text-slate-400 hover:text-slate-700 transition-all cursor-pointer">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 uppercase font-semibold">
                    <th className="pb-3.5 pl-2">Código Vuelo</th>
                    <th className="pb-3.5">Destino</th>
                    <th className="pb-3.5">Aerolínea</th>
                    <th className="pb-3.5">Fecha Salida</th>
                    <th className="pb-3.5 text-right">Precio Pagado</th>
                    <th className="pb-3.5 pr-2 text-right">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookingsMock.map((booking) => (
                    <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="py-3.5 pl-2 font-mono font-bold text-slate-600 group-hover:text-indigo-600 transition-colors">
                        {booking.id}
                      </td>
                      <td className="py-3.5 text-slate-900 font-semibold">{booking.destino}</td>
                      <td className="py-3.5 text-slate-600">{booking.aerolinea}</td>
                      <td className="py-3.5 text-slate-500">{booking.fecha}</td>
                      <td className="py-3.5 text-right text-slate-900 font-bold">{booking.precio}</td>
                      <td className="py-3.5 pr-2 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {booking.estado}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Quick flight list references */}
          <section className="bg-white border border-slate-200/80 p-6 sm:p-8 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6">
              Recomendados para Ti
            </h3>
            
            <div className="space-y-4">
              {vuelosMock.slice(1, 5).map((vuelo) => (
                <div 
                  key={vuelo.id} 
                  className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-100 rounded-xl hover:border-slate-200 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl shrink-0">{vuelo.aerolineaLogo}</span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 truncate leading-none mb-1">{vuelo.destino.split(",")[0]}</p>
                      <p className="text-[10px] text-slate-500 truncate leading-none">{vuelo.aerolinea} • {vuelo.duracion}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[8px] text-slate-400 uppercase font-semibold">Tarifa Desde</p>
                    <p className="text-xs font-bold text-indigo-600">${vuelo.precio} USD</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => router.push("/")}
              className="w-full mt-6 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 rounded-xl transition-all flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
            >
              Comprar Más Vuelos
              <ChevronRight className="w-4 h-4" />
            </button>
          </section>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 bg-slate-100 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; 2026 AeroVuelos S.A. Portal de Reservaciones de Clientes Registrados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-800 transition-colors">Soporte al Pasajero</a>
            <a href="#" className="hover:text-slate-800 transition-colors">Preguntas Frecuentes</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
