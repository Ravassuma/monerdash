import React, { useState } from 'react';
import { Wallet, PlusCircle, ArrowUpCircle, ArrowDownCircle, Sparkles } from 'lucide-react';
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

function App() {
  const [input, setInput] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  // ฟังก์ชันใช้ Gemini แยกแยะข้อมูล
  const handleAISubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-3-flash" });
      const prompt = `จากข้อความ: "${input}" ช่วยแยกข้อมูลเป็น JSON: { "amount": ตัวเลข, "type": "income" หรือ "expense", "category": "หมวดหมู่", "note": "บันทึก" } ตอบเป็น JSON เท่านั้น`;
      
      const result = await model.generateContent(prompt);
      const data = JSON.parse(result.response.text());
      
      setTransactions([data, ...transactions]);
      setInput("");
    } catch (error) {
      alert("AI มึนเล็กน้อย ลองใหม่อีกครั้งนะครับ!");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      <div className="max-w-md mx-auto">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Monerdash</h1>
          <Wallet className="text-indigo-600" />
        </header>

        {/* AI Input Section */}
        <form onSubmit={handleAISubmit} className="bg-white p-4 rounded-2xl shadow-sm mb-6 border border-slate-200">
          <div className="flex gap-2">
            <input 
              className="flex-1 outline-none text-slate-600"
              placeholder="พิมพ์เช่น 'ค่ากาแฟ 65 บาท'..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" disabled={loading} className="p-2 bg-indigo-600 text-white rounded-xl">
              <Sparkles size={20} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </form>

        {/* Transaction History */}
        <div className="space-y-3">
          {transactions.map((t, i) => (
            <div key={i} className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3">
                {t.type === 'income' ? <ArrowUpCircle className="text-emerald-500" /> : <ArrowDownCircle className="text-rose-500" />}
                <div>
                  <p className="font-semibold text-slate-700">{t.note}</p>
                  <p className="text-xs text-slate-400">{t.category}</p>
                </div>
              </div>
              <p className={`font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                {t.type === 'income' ? '+' : '-'}{t.amount}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;