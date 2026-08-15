"use client";

import { motion } from "framer-motion";
import { DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, Clock } from "lucide-react";
import { mockOrders } from "@/data/mockOrders";

const kpis = [
  {
    title: "Chiffre d'affaires",
    value: "1 845 €",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Commandes du jour",
    value: mockOrders.length.toString(),
    change: "+5.2%",
    trend: "up",
    icon: ShoppingBag,
  },
  {
    title: "Nouveaux Clients",
    value: "24",
    change: "-2.1%",
    trend: "down",
    icon: Users,
  },
  {
    title: "Panier Moyen",
    value: "42 €",
    change: "+8.4%",
    trend: "up",
    icon: TrendingUp,
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Vue d'ensemble
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">
            Voici ce qui se passe dans votre restaurant aujourd'hui.
          </p>
        </div>
        <button className="px-4 py-2 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 rounded-lg text-sm font-medium hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors">
          Télécharger le rapport
        </button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                  <Icon className="w-5 h-5 text-zinc-600 dark:text-zinc-300" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full ${
                    kpi.trend === "up"
                      ? "text-green-700 bg-green-50 dark:text-green-400 dark:bg-green-400/10"
                      : "text-red-700 bg-red-50 dark:text-red-400 dark:bg-red-400/10"
                  }`}
                >
                  <ArrowUpRight
                    className={`w-4 h-4 ${kpi.trend === "down" ? "rotate-90" : ""}`}
                  />
                  {kpi.change}
                </div>
              </div>
              <h3 className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
                {kpi.title}
              </h3>
              <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                {kpi.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Skeleton (Mock) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
              Revenus cette semaine
            </h2>
            <select className="bg-zinc-50 dark:bg-zinc-800 border-none text-sm rounded-lg px-3 py-1">
              <option>7 derniers jours</option>
              <option>Ce mois</option>
            </select>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-2 px-2">
            {/* CSS Mock Chart */}
            {[40, 70, 45, 90, 65, 85, 100].map((height, i) => (
              <div key={i} className="w-full relative group">
                <div
                  className="bg-zinc-900 dark:bg-white rounded-t-sm w-full transition-all duration-500 ease-out group-hover:opacity-80"
                  style={{ height: `${height}%` }}
                />
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-800 text-white text-xs px-2 py-1 rounded">
                  {height * 10}€
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-zinc-500 font-medium px-2">
            <span>Lun</span>
            <span>Mar</span>
            <span>Mer</span>
            <span>Jeu</span>
            <span>Ven</span>
            <span>Sam</span>
            <span>Dim</span>
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
              Dernières commandes
            </h2>
          </div>
          
          <div className="flex-1 space-y-4">
            {mockOrders.slice(0, 4).map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full">
                    <Clock className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-white">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {order.items.length} article(s) • {order.total} €
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                      order.status === "Livré"
                        ? "bg-green-50 text-green-700 dark:bg-green-400/10 dark:text-green-400"
                        : order.status === "En attente"
                        ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-400"
                        : "bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-400"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
