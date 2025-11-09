import React, { useState } from "react";
import { motion } from "framer-motion";

export default function CalculadoraPropinas() {
  const [monto, setMonto] = useState("");
  const [porcentaje, setPorcentaje] = useState(null);
  const [propina, setPropina] = useState(null);
  const [total, setTotal] = useState(null);
  const [alerta, setAlerta] = useState("");

  const calcularPropina = () => {
    if (!monto || isNaN(monto) || monto <= 0) {
      setAlerta("⚠️ Ingrese un monto válido.");
      limpiarResultados();
      return;
    }

    if (!porcentaje) {
      setAlerta("⚠️ Seleccione un porcentaje de propina.");
      limpiarResultados();
      return;
    }

    const propinaCalculada = (monto * porcentaje) / 100;
    const totalCalculado = parseFloat(monto) + propinaCalculada;

    setPropina(propinaCalculada.toFixed(2));
    setTotal(totalCalculado.toFixed(2));
    setAlerta("✅ Cálculo realizado correctamente.");
  };

  const limpiarResultados = () => {
    setPropina(null);
    setTotal(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md"
      >
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          💰 Calculadora de Propinas
        </h1>

        {alerta && (
          <div
            className={`p-3 mb-4 rounded-lg text-sm font-medium text-center ${
              alerta.includes("⚠️")
                ? "bg-red-100 text-red-600 border border-red-300"
                : "bg-green-100 text-green-600 border border-green-300"
            }`}
          >
            {alerta}
          </div>
        )}

        {/* Input de monto */}
        <label className="block mb-2 font-medium text-gray-700">
          Monto de la cuenta:
        </label>
        <input
          type="number"
          placeholder="Ej. 500"
          className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
        />

        {/* Selección de porcentaje */}
        <label className="block mb-2 font-medium text-gray-700">
          Seleccione el porcentaje de propina:
        </label>
        <div className="flex justify-between mb-4">
          {[10, 15, 20].map((p) => (
            <button
              key={p}
              className={`w-1/3 mx-1 py-2 rounded-lg font-semibold transition ${
                porcentaje === p
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-blue-100"
              }`}
              onClick={() => setPorcentaje(p)}
            >
              {p}%
            </button>
          ))}
        </div>

        {/* Botón de calcular */}
        <button
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
          onClick={calcularPropina}
        >
          Calcular
        </button>

        {/* Resultados */}
        {propina && total && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 bg-blue-50 rounded-lg p-4 text-center shadow-inner"
          >
            <p className="text-lg text-gray-700">
              Propina:{" "}
              <span className="font-semibold text-blue-600">L. {propina}</span>
            </p>
            <p className="text-lg text-gray-700">
              Total a pagar:{" "}
              <span className="font-semibold text-blue-600">L. {total}</span>
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}