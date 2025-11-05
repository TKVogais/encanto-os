'use client'

import { FaBell, FaCalendarAlt, FaCog } from "react-icons/fa";

export default function HomePage() {

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho */}
        <header className="flex flex-col sm:flex-row justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            Bem-vindo ao Encanto SO+
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Painel de gerenciamento
          </p>
        </header>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* ✅ Agenda */}

          <div className="group p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg cursor-pointer transition">
            <div className="flex items-center justify-between">
              <FaCalendarAlt className="text-3xl text-indigo-500 group-hover:scale-110 transition" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-100">
              Agenda de Eventos
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Consulte sua agenda e próximos compromissos.
            </p>
          </div>


          {/* ✅ Notificações */}

          <div className="group p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg cursor-pointer transition">
            <div className="flex items-center justify-between">
              <FaBell className="text-3xl text-pink-500 group-hover:scale-110 transition" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-100">
              Notificações
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Veja alertas e mensagens importantes do sistema.
            </p>
          </div>


          {/* ✅ Configurações */}

          <div className="group p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg cursor-pointer transition">
            <div className="flex items-center justify-between">
              <FaCog className="text-3xl text-yellow-500 group-hover:scale-110 transition" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-100">
              Configurações
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Ajuste preferências e opções do sistema.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
