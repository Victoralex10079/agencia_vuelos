"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageSquare, 
  Send, 
  X, 
  Bot, 
  Sparkles, 
  MapPin, 
  ArrowRight,
  Ticket,
  Compass,
  AlertCircle
} from "lucide-react";
import { vuelosMock, Vuelo, FiltrosBusqueda } from "../data/vuelosMock";

interface ChatAgentProps {
  onApplyFilter: (filtros: FiltrosBusqueda) => void;
}

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  vueloRecomendado?: Vuelo;
  esCodigoDescuento?: boolean;
}

export default function ChatAgent({ onApplyFilter }: ChatAgentProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "¡Hola! ✈️ Soy AeroBot, tu asistente de viajes de AeroVuelos. ¿A dónde te gustaría viajar en tu próxima aventura? Puedo buscar vuelos, recomendarte destinos o darte cupones de descuento especiales.",
      sender: "bot",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const quickReplies = [
    { text: "🌴 Destinos destacados", icon: <Compass className="w-3 h-3" /> },
    { text: "🎫 ¿Hay cupones de descuento?", icon: <Ticket className="w-3 h-3" /> },
    { text: "🇯🇵 Vuelo a Japón", icon: <Sparkles className="w-3 h-3" /> },
    { text: "🇨🇭 Vuelo a Suiza", icon: <Sparkles className="w-3 h-3" /> },
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsgId = `user-${Date.now()}`;
    const newMessages: Message[] = [
      ...messages,
      { id: userMsgId, text, sender: "user" },
    ];
    setMessages(newMessages);
    setInputMessage("");
    setIsTyping(true);

    // AI logic simulation
    setTimeout(() => {
      const normalizedText = text.toLowerCase();
      let botResponseText = "";
      let recommendedFlights: Vuelo[] = [];
      let isPromo = false;

      // 1. Check for discounts/coupons
      if (
        normalizedText.includes("descuento") ||
        normalizedText.includes("cupon") ||
        normalizedText.includes("cupón") ||
        normalizedText.includes("promo") ||
        normalizedText.includes("oferta") ||
        normalizedText.includes("barato")
      ) {
        botResponseText = "¡Buenas noticias! Actualmente tenemos una promoción exclusiva para ti. Usa el código **AERO2026** al finalizar tu reserva para obtener un **10% de descuento** en cualquier vuelo nacional o internacional. 🎫✨";
        isPromo = true;
      } 
      // 2. Check for general recommendations
      else if (
        normalizedText.includes("recomienda") ||
        normalizedText.includes("recomendacion") ||
        normalizedText.includes("recomendación") ||
        normalizedText.includes("destino") ||
        normalizedText.includes("sugiere") ||
        normalizedText.includes("donde ir") ||
        normalizedText.includes("donde viajar")
      ) {
        botResponseText = "Te recomiendo explorar nuestros destinos más cotizados. He seleccionado estas opciones de lujo para ti:";
        recommendedFlights = vuelosMock.filter(v => v.destacado).slice(0, 2);
      }
      // 3. Search by destination
      else {
        // Search in vuelosMock destinations
        const searchMatches = vuelosMock.filter(v => 
          v.destino.toLowerCase().includes(normalizedText) ||
          v.origen.toLowerCase().includes(normalizedText) ||
          v.aerolinea.toLowerCase().includes(normalizedText)
        );

        if (searchMatches.length > 0) {
          botResponseText = `¡He encontrado ${searchMatches.length} ${searchMatches.length === 1 ? 'vuelo disponible' : 'vuelos disponibles'} para tu búsqueda! Aquí tienes la mejor opción:`;
          recommendedFlights = [searchMatches[0]];
        } else {
          botResponseText = "No he encontrado vuelos directos para ese destino en mis registros actuales. Sin embargo, te sugiero echar un vistazo a nuestros vuelos recomendados o utilizar el buscador principal de arriba.";
          recommendedFlights = vuelosMock.filter(v => v.destacado).slice(0, 1);
        }
      }

      // Construct bot messages
      const botMessagesList: Message[] = [
        {
          id: `bot-resp-${Date.now()}`,
          text: botResponseText,
          sender: "bot",
          esCodigoDescuento: isPromo
        }
      ];

      // Add flight cards if found
      recommendedFlights.forEach((vuelo, idx) => {
        botMessagesList.push({
          id: `bot-flight-${Date.now()}-${idx}`,
          text: `Vuelo a ${vuelo.destino}`,
          sender: "bot",
          vueloRecomendado: vuelo
        });
      });

      setMessages(prev => [...prev, ...botMessagesList]);
      setIsTyping(false);
    }, 1000);
  };

  const handleApplyFlightFilter = (vuelo: Vuelo) => {
    onApplyFilter({
      origen: vuelo.origen,
      destino: vuelo.destino,
      fechaIda: vuelo.fechaIda,
      pasajeros: 1
    });

    // Add confirmation message in chat
    setMessages(prev => [
      ...prev,
      {
        id: `bot-confirm-${Date.now()}`,
        text: `¡Filtro aplicado! He actualizado el buscador para mostrarte los vuelos disponibles desde **${vuelo.origen}** hacia **${vuelo.destino}** en la fecha **${vuelo.fechaIda}**.`,
        sender: "bot"
      }
    ]);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`relative w-12 h-12 rounded-xl flex items-center justify-center shadow-lg cursor-pointer transition-all ${
            isOpen 
              ? "bg-white border border-slate-200 text-slate-700 hover:text-indigo-600 hover:border-slate-300" 
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
        >
          {isOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <MessageSquare className="w-5 h-5" />
          )}
        </motion.button>

        {/* Small Tooltip bubble next to button */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 15, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 15, scale: 0.95 }}
              className="absolute right-14 top-2 bg-white border border-slate-200 text-slate-700 text-[10px] font-medium py-1.5 px-3 rounded-lg whitespace-nowrap shadow-md"
            >
              ¿Necesitas ayuda? AeroBot
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Window Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed bottom-20 right-6 w-[360px] sm:w-[380px] h-[520px] rounded-xl bg-white border border-slate-200 shadow-xl flex flex-col z-50 overflow-hidden"
          >
            {/* Chat Header */}
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-1.5">
                    AeroBot
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </h3>
                  <p className="text-[10px] text-slate-500 font-medium">Asistente de Viajes IA • En Línea</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Message List Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  {/* Bubble Message */}
                  {!msg.vueloRecomendado ? (
                    <div 
                      className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-indigo-600 text-white font-medium rounded-tr-none"
                          : "bg-slate-100 border border-slate-200/60 text-slate-800 rounded-tl-none"
                      }`}
                    >
                      {msg.text}
                      
                      {msg.esCodigoDescuento && (
                        <div className="mt-2.5 p-2 bg-white border border-slate-200 rounded-lg flex items-center justify-between gap-2 shadow-sm">
                          <span className="font-mono font-semibold text-indigo-600 text-xs">AERO2026</span>
                          <button 
                            onClick={() => {
                              navigator.clipboard.writeText("AERO2026");
                              alert("¡Código copiado al portapapeles!");
                            }}
                            className="px-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-semibold rounded active:scale-95 transition-all"
                          >
                            Copiar
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Custom Flight Recommendation Card */
                    <div className="w-[90%] bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
                      <div className="h-28 w-full relative">
                        <img 
                          src={msg.vueloRecomendado.imagen} 
                          alt={msg.vueloRecomendado.destino} 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
                        <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-white/95 border border-slate-200 text-slate-700 text-[8px] font-semibold uppercase tracking-wider rounded">
                          {msg.vueloRecomendado.escalas === 0 ? "Directo" : `${msg.vueloRecomendado.escalas} Esc.`}
                        </div>
                        <div className="absolute bottom-2 left-3">
                          <p className="text-[9px] font-bold text-indigo-300 uppercase tracking-widest flex items-center gap-0.5">
                            <MapPin className="w-2.5 h-2.5 text-indigo-300" />
                            {msg.vueloRecomendado.destino.split(",")[1] || "Destino"}
                          </p>
                          <h4 className="text-xs font-bold text-white leading-tight">
                            {msg.vueloRecomendado.destino.split(",")[0]}
                          </h4>
                        </div>
                      </div>
                      <div className="p-3 space-y-2">
                        <div className="flex items-center justify-between text-[10px] text-slate-500">
                          <div className="flex items-center gap-1">
                            <span>{msg.vueloRecomendado.aerolineaLogo}</span>
                            <span>{msg.vueloRecomendado.aerolinea}</span>
                          </div>
                          <span>Salida: {msg.vueloRecomendado.fechaIda}</span>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                          <div>
                            <p className="text-[8px] uppercase tracking-wider text-slate-400">Desde</p>
                            <p className="text-xs font-bold text-indigo-600">${msg.vueloRecomendado.precio} USD</p>
                          </div>
                          <button
                            onClick={() => handleApplyFlightFilter(msg.vueloRecomendado!)}
                            className="px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[9px] font-semibold flex items-center gap-1 transition-all duration-250 cursor-pointer shadow-sm shadow-indigo-600/10"
                          >
                            Aplicar Filtro
                            <ArrowRight className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing simulation */}
              {isTyping && (
                <div className="flex items-center gap-1.5 p-2 px-3 rounded-lg bg-slate-100 border border-slate-200 w-fit">
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestions Scroll */}
            <div className="px-4 py-2 border-t border-slate-100 bg-slate-50 overflow-x-auto whitespace-nowrap flex gap-2 scrollbar-none">
              {quickReplies.map((reply, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(reply.text.substring(2))} // Remove icon emoji
                  className="inline-flex items-center gap-1 bg-white border border-slate-200 text-[10px] font-medium px-3 py-1.5 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all active:scale-95 cursor-pointer shadow-xs"
                >
                  {reply.icon}
                  {reply.text}
                </button>
              ))}
            </div>

            {/* Input Form Area */}
            <div className="p-4 border-t border-slate-100 bg-white">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputMessage);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Pregúntale a AeroBot..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-indigo-650 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim()}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                    inputMessage.trim()
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-600/10"
                      : "bg-slate-50 text-slate-400 border border-slate-200"
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
