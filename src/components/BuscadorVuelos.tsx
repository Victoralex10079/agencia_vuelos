"use client";

import React, { useState } from "react";
import { 
  MapPin, 
  Calendar, 
  Users, 
  Search, 
  PlaneTakeoff, 
  PlaneLanding 
} from "lucide-react";
import { FiltrosBusqueda } from "../data/vuelosMock";

interface BuscadorVuelosProps {
  onSearch: (filtros: FiltrosBusqueda) => void;
  onClear: () => void;
}

export default function BuscadorVuelos({ onSearch, onClear }: BuscadorVuelosProps) {
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [fechaIda, setFechaIda] = useState("");
  const [pasajeros, setPasajeros] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      origen: origen.trim(),
      destino: destino.trim(),
      fechaIda,
      pasajeros,
    });
  };

  const handleReset = () => {
    setOrigen("");
    setDestino("");
    setFechaIda("");
    setPasajeros(1);
    onClear();
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200/80 p-8 sm:p-10 rounded-2xl shadow-sm transition-all duration-300"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Origen Input */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider flex items-center gap-2">
              <PlaneTakeoff className="w-3.5 h-3.5 text-slate-400" />
              Origen
            </label>
            <div className="relative group">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-600">
                <MapPin className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={origen}
                onChange={(e) => setOrigen(e.target.value)}
                placeholder="¿Desde dónde?"
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all"
              />
            </div>
          </div>

          {/* Destino Input */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider flex items-center gap-2">
              <PlaneLanding className="w-3.5 h-3.5 text-slate-400" />
              Destino
            </label>
            <div className="relative group">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-600">
                <MapPin className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={destino}
                onChange={(e) => setDestino(e.target.value)}
                placeholder="¿A dónde vas?"
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all"
              />
            </div>
          </div>

          {/* Fecha de Ida Input */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Fecha de Ida
            </label>
            <div className="relative group">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-600">
                <Calendar className="w-4 h-4" />
              </span>
              <input
                type="date"
                value={fechaIda}
                onChange={(e) => setFechaIda(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all [color-scheme:light]"
              />
            </div>
          </div>

          {/* Pasajeros Input */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              Pasajeros
            </label>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-2 py-1.5 h-[46px]">
              <button
                type="button"
                onClick={() => setPasajeros(Math.max(1, pasajeros - 1))}
                className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-200/50 rounded-lg transition-all font-bold text-md active:scale-95"
              >
                -
              </button>
              <div className="flex-1 text-center font-medium text-slate-800 flex items-center justify-center gap-2">
                <span className="text-sm">{pasajeros}</span>
                <span className="text-xs text-slate-500">{pasajeros === 1 ? "Pasajero" : "Pasajeros"}</span>
              </div>
              <button
                type="button"
                onClick={() => setPasajeros(pasajeros + 1)}
                className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-200/50 rounded-lg transition-all font-bold text-md active:scale-95"
              >
                +
              </button>
            </div>
          </div>

        </div>

        {/* Buttons Action Container */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            * Encuentra las tarifas más competitivas para destinos internacionales exclusivos.
          </p>
          <div className="flex w-full sm:w-auto items-center gap-3">
            {(origen || destino || fechaIda || pasajeros > 1) && (
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer border border-slate-200 hover:border-slate-300 rounded-xl"
              >
                Limpiar
              </button>
            )}
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              Buscar Vuelos
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
