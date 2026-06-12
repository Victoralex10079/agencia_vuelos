"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plane, 
  Clock, 
  ArrowRight, 
  MapPin, 
  Users, 
  Calendar, 
  Star, 
  AlertCircle, 
  ShieldCheck,
  Compass,
  Sparkles
} from "lucide-react";
import { vuelosMock, Vuelo, FiltrosBusqueda } from "../data/vuelosMock";
import BuscadorVuelos from "../components/BuscadorVuelos";
import ModalSocios from "../components/ModalSocios";
import ChatAgent from "../components/ChatAgent";

export default function Home() {
  const [filtros, setFiltros] = useState<FiltrosBusqueda | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSearch = (nuevosFiltros: FiltrosBusqueda) => {
    setFiltros(nuevosFiltros);
  };

  const handleClear = () => {
    setFiltros(null);
  };

  // Filter flights based on search filters, otherwise display destacado = true
  const vuelosFiltrados = filtros 
    ? vuelosMock.filter((vuelo) => {
        // Filter by origin
        if (
          filtros.origen && 
          !vuelo.origen.toLowerCase().includes(filtros.origen.toLowerCase())
        ) {
          return false;
        }

        // Filter by destination
        if (
          filtros.destino && 
          !vuelo.destino.toLowerCase().includes(filtros.destino.toLowerCase())
        ) {
          return false;
        }

        // Filter by departure date
        if (
          filtros.fechaIda && 
          vuelo.fechaIda !== filtros.fechaIda
        ) {
          return false;
        }

        // Filter by passenger capacity
        if (
          filtros.pasajeros && 
          vuelo.pasajerosDisponibles < filtros.pasajeros
        ) {
          return false;
        }

        return true;
      })
    : vuelosMock.filter(v => v.destacado);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">

      {/* Sleek Minimal Navigation Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center transition-transform duration-300">
              <Plane className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight text-slate-900">
              Aero<span className="text-indigo-600">Vuelos</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-medium tracking-wide text-slate-600">
            <a href="#" className="hover:text-slate-900 transition-colors">Vuelos</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Destinos</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Ofertas</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Mi Reserva</a>
          </nav>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 border border-slate-200 hover:border-slate-350 hover:bg-slate-50 rounded-lg text-xs font-medium text-slate-700 tracking-wide transition-all active:scale-95 cursor-pointer"
          >
            Mis Reservas
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        
        {/* HERO SECTION */}
        <section className="text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-500 text-[10px] font-semibold tracking-wider uppercase mb-6 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            Vuelos Comerciales de Lujo y Aventura
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-light tracking-tight leading-tight mb-6 text-slate-900"
          >
            El mundo a un{" "}
            <span className="font-semibold text-indigo-600">
              vuelo de distancia
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed mb-8"
          >
            Viaja a los destinos turísticos más impresionantes del planeta con tarifas premium y rutas optimizadas. Comienza tu próxima gran aventura hoy mismo.
          </motion.p>
        </section>

        {/* SEARCH BAR CONTAINER */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-24"
        >
          <BuscadorVuelos onSearch={handleSearch} onClear={handleClear} />
        </motion.section>

        {/* RESULTS SECTION / RECOMMENDED SECTION */}
        <section className="mb-28">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 mb-1.5">
                <Compass className="w-4 h-4 text-slate-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-550">Explorar</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {filtros ? "Vuelos Encontrados" : "Destinos Turísticos Destacados"}
              </h2>
            </div>
            {filtros && (
              <div className="flex items-center gap-2 bg-white border border-slate-200 px-3.5 py-1.5 rounded-lg text-xs shadow-sm">
                <span className="text-slate-500">Filtro activo:</span>
                <span className="font-semibold text-indigo-650">
                  {filtros.origen ? `${filtros.origen} ` : ""}
                  {filtros.destino ? `✈ ${filtros.destino}` : "Todos los destinos"}
                </span>
                <button 
                  onClick={handleClear}
                  className="ml-2 text-slate-405 hover:text-slate-655 transition-colors underline cursor-pointer text-xs"
                >
                  Limpiar
                </button>
              </div>
            )}
          </div>

          {/* FLIGHTS GRID WITH ANIMATIONS */}
          <AnimatePresence mode="wait">
            {vuelosFiltrados.length > 0 ? (
              <motion.div 
                key="flights-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {vuelosFiltrados.map((vuelo, idx) => (
                  <motion.div
                    key={vuelo.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    whileHover={{ y: -6 }}
                    className="bg-white border border-slate-200/65 rounded-2xl overflow-hidden group hover:border-slate-300 hover:shadow-sm transition-all duration-300"
                  >
                    {/* Card Top: Background Image */}
                    <div className="h-52 w-full relative overflow-hidden bg-slate-100">
                      <img 
                        src={vuelo.imagen} 
                        alt={vuelo.destino} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
                      
                      {/* Badges on Top */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        {vuelo.destacado && (
                          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-white/95 border border-slate-200/80 text-slate-700 font-semibold text-[9px] uppercase tracking-wider rounded-md backdrop-blur-sm shadow-sm">
                            <Star className="w-2.5 h-2.5 fill-indigo-600 text-indigo-600" />
                            Recomendado
                          </span>
                        )}
                        <span className={`px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider rounded-md backdrop-blur-sm ml-auto bg-white/95 border border-slate-200/80 shadow-sm ${
                          vuelo.escalas === 0 
                            ? "text-emerald-600" 
                            : "text-amber-600"
                        }`}>
                          {vuelo.escalas === 0 ? "Directo" : `${vuelo.escalas} ${vuelo.escalas === 1 ? 'Escala' : 'Escalas'}`}
                        </span>
                      </div>

                      {/* Destination Overlay */}
                      <div className="absolute bottom-4 left-5 right-5">
                        <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest flex items-center gap-1 mb-1">
                          <MapPin className="w-3 h-3 text-indigo-300" />
                          {vuelo.destino.split(",")[1]?.trim() || "Internacional"}
                        </p>
                        <h3 className="text-lg font-bold text-white tracking-tight">
                          {vuelo.destino.split(",")[0]}
                        </h3>
                      </div>
                    </div>

                    {/* Card Bottom: Information */}
                    <div className="p-6">
                      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{vuelo.aerolineaLogo}</span>
                          <div>
                            <p className="text-xs font-semibold text-slate-800">{vuelo.aerolinea}</p>
                            <p className="text-[10px] text-slate-400">Operador</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] uppercase tracking-wider text-slate-400">Salida</p>
                          <p className="text-xs font-semibold text-slate-600">{vuelo.fechaIda}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs mb-6">
                        <div className="flex items-center gap-2 text-slate-600">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{vuelo.duracion}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600 justify-end">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          <span>{vuelo.pasajerosDisponibles} disp.</span>
                        </div>
                      </div>

                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-slate-400">Precio total</p>
                          <div className="flex items-baseline text-slate-900">
                            <span className="text-xs font-medium text-slate-450 mr-0.5">$</span>
                            <span className="text-2xl font-bold text-indigo-650">{vuelo.precio}</span>
                            <span className="text-[10px] text-slate-400 ml-1">USD</span>
                          </div>
                        </div>
                        <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-sm shadow-indigo-600/10">
                          Reservar
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="no-results"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-md mx-auto text-center py-16 px-8 bg-white border border-slate-200 rounded-2xl shadow-sm"
              >
                <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-6 h-6 text-slate-400" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">No se encontraron vuelos</h3>
                <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                  No hay opciones disponibles que coincidan exactamente con tus criterios de búsqueda. Intenta expandir tu búsqueda o restablecer los filtros.
                </p>
                <button
                  onClick={handleClear}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer active:scale-95 transition-all"
                >
                  Mostrar todos los vuelos
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* SECURITY & TRUST SECTION */}
        <section className="border-t border-slate-200/60 pt-20 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-slate-200/60 p-6 rounded-xl flex gap-4 shadow-sm">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg h-fit text-indigo-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 text-sm mb-1.5">Garantía de Tarifa Exclusiva</h4>
                <p className="text-xs text-slate-505 leading-relaxed">
                  Te aseguramos el precio de vuelo comercial más competitivo para destinos de alta demanda turística.
                </p>
              </div>
            </div>
            <div className="bg-white border border-slate-200/60 p-6 rounded-xl flex gap-4 shadow-sm">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg h-fit text-indigo-600">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 text-sm mb-1.5">Cancelación Flex Protegida</h4>
                <p className="text-xs text-slate-505 leading-relaxed">
                  Modificaciones sencillas de fecha u origen sin cargos adicionales hasta 48 horas antes de abordar.
                </p>
              </div>
            </div>
            <div className="bg-white border border-slate-200/60 p-6 rounded-xl flex gap-4 shadow-sm">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg h-fit text-indigo-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 text-sm mb-1.5">Experiencia AeroVuelos Elite</h4>
                <p className="text-xs text-slate-505 leading-relaxed">
                  Selección de asientos preferenciales, abordaje prioritario y acceso a salas VIP del aeropuerto.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-100 border-t border-slate-200 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Plane className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-sm tracking-tight text-slate-900">
              Aero<span className="text-indigo-600">Vuelos</span>
            </span>
          </div>
          <p className="text-xs text-slate-500">
            &copy; 2026 AeroVuelos S.A. Todos los derechos reservados. Diseñado para viajeros de ensueño.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-slate-800 transition-colors">Términos</a>
            <a href="#" className="hover:text-slate-800 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-slate-800 transition-colors">Cookies</a>
          </div>
        </div>
      </footer>

      {/* PORTAL DE SOCIOS MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <ModalSocios isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        )}
      </AnimatePresence>

      {/* AGENTE DE VIAJES IA */}
      <ChatAgent onApplyFilter={handleSearch} />

    </div>
  );
}
