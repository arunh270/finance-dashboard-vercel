import React, { useState } from "react";
import transactionsData from "./data";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function App() {
  const [data, setData] = useState(transactionsData);
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");

  // calculations
  const income = data
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = data
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  // chart data
  const chartData = data.map(t => ({
    date: t.date,
    amount: t.amount
  }));

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        {/* Title */}
        <h1 className="text-2xl font-bold mb-4">Finance Dashboard</h1>

        {/* Role Switch */}
        <select
          className="border p-2 rounded mb-4"
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-gray-500">Balance</h2>
            <p className="text-xl font-bold">₹{balance}</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-gray-500">Income</h2>
            <p className="text-xl font-bold text-green-600">₹{income}</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-gray-500">Expense</h2>
            <p className="text-xl font-bold text-red-600">₹{expense}</p>
          </div>

        </div>

        {/* Chart */}
        <div className="bg-white p-4 rounded-xl shadow mb-6">
          <h2 className="font-bold mb-2">Spending Trend</h2>

          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Transactions */}
        <div className="bg-white p-4 rounded-xl shadow mb-6">

          <h2 className="text-lg font-bold mb-2">Transactions</h2>

          {/* Search */}
          <input
            type="text"
            placeholder="Search category..."
            className="border p-2 rounded mb-3 w-full"
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Admin button */}
          {role === "admin" && (
            <button
              className="bg-blue-500 text-white px-3 py-1 rounded mb-2"
              onClick={() => {
                const newTx = {
                  id: Date.now(),
                  date: "2026-04-04",
                  amount: 200,
                  category: "Other",
                  type: "expense"
                };
                setData([...data, newTx]);
              }}
            >
              Add Transaction
            </button>
          )}

          {/* List */}
          {data.length === 0 ? (
            <p className="text-gray-500">No transactions</p>
          ) : (
            data
              .filter(t =>
                t.category.toLowerCase().includes(search.toLowerCase())
              )
              .map(t => (
                <div
                  key={t.id}
                  className="border-b py-2 flex justify-between"
                >
                  <span>{t.date}</span>
                  <span>{t.category}</span>
                  <span>₹{t.amount}</span>
                </div>
              ))
          )}

        </div>

        {/* Insights */}
        <div className="bg-white p-4 rounded-xl shadow">

          <h2 className="text-lg font-bold">Insights</h2>

          <p className="mt-2">
            Highest Expense: {
              data
                .filter(t => t.type === "expense")
                .sort((a, b) => b.amount - a.amount)[0]?.category || "No data"
            }
          </p>

          <p className="mt-1">
            Total Transactions: {data.length}
          </p>

        </div>

      </div>
    </div>
  );
}

export default App;