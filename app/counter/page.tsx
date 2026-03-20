"use client";

import { useState, useEffect, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import { Search, Lock, ChevronDown, X } from "lucide-react";

const ROLES = [
  { id: "all", label: "ทั้งหมด", emoji: "👥" },
  { id: "Tank", label: "แทงค์", emoji: "🛡️" },
  { id: "Warrior", label: "ไฟต์เตอร์", emoji: "⚔️" },
  { id: "Assassin", label: "แอสซาซิน", emoji: "🗡️" },
  { id: "Mage", label: "เมจ", emoji: "🔮" },
  { id: "Marksman", label: "แครี่", emoji: "🏹" },
  { id: "Support", label: "ซัพพอร์ต", emoji: "💚" },
];

export default function CounterPickPage() {
  const [heroes, setHeroes] = useState<any[]>([]);
  const [selectedHero, setSelectedHero] = useState<any | null>(null);
  const [counters, setCounters] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [activeRole, setActiveRole] = useState("all");
  const [loading, setLoading] = useState(false);
  const [heroesLoading, setHeroesLoading] = useState(true);

  // โหลดฮีโร่ทั้งหมดตอนเปิดหน้าเว็บ
  useEffect(() => {
    async function loadHeroes() {
      const { data } = await supabase
        .from("heroes")
        .select("*")
        .eq("is_active", true)
        .order("name_en");
      if (data) setHeroes(data);
      setHeroesLoading(false);
    }
    loadHeroes();
  }, []);

  // กรองฮีโร่เวลาพิมพ์ค้นหา หรือกดเลือกสาย
  const filteredHeroes = useMemo(() => {
    let result = heroes;
    if (activeRole !== "all") {
      result = result.filter((h) => h.role === activeRole);
    }
    if (search) {
      const s = search.toLowerCase();
      result = result.filter(
        (h) =>
          h.name_th.includes(search) ||
          h.name_en.toLowerCase().includes(s) ||
          (h.search_keywords && h.search_keywords.toLowerCase().includes(s))
      );
    }
    return result;
  }, [heroes, activeRole, search]);

  // เมื่อกดเลือกฮีโร่ -> ให้ไปดึงข้อมูลตัวแก้ทางมาโชว์
  const handleSelectHero = async (hero: any) => {
    setSelectedHero(hero);
    setLoading(true);
    
    // ดึงข้อมูลการแพ้ทาง
    const { data } = await supabase
      .from("counter_picks")
      .select(`
        *,
        counter_hero:heroes!counter_id (
          id, name_th, name_en, role, thumbnail_url
        )
      `)
      .eq("hero_id", hero.id)
      .order("effectiveness", { ascending: false });

    if (data) setCounters(data);
    setLoading(false);

    // เลื่อนหน้าจอลงมาดูผลลัพธ์อัตโนมัติ
    setTimeout(() => {
      document.getElementById("counter-results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen pb-20 pt-8">
      <div className="container mx-auto px-4">
        
        {/* หัวข้อ */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">⚔️ Counter Pick</h1>
          <p className="text-gray-400">เลือกฮีโร่ฝั่งตรงข้ามเพื่อดูตัวแก้ทางที่ดีที่สุด</p>
        </div>

        {/* ช่องค้นหา */}
        <div className="max-w-md mx-auto mb-6 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="ค้นหาฮีโร่... (เช่น แวน, ลิง, ฟลอเรน)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-900 border border-gray-700 text-white focus:border-blue-500 focus:outline-none placeholder-gray-500"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
              <X size={18} />
            </button>
          )}
        </div>

        {/* ปุ่มเลือกสาย */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {ROLES.map((role) => (
            <button
              key={role.id}
              onClick={() => setActiveRole(role.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeRole === role.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
              }`}
            >
              {role.emoji} {role.label}
            </button>
          ))}
        </div>

        {/* รายชื่อฮีโร่สำหรับกดเลือก */}
        {heroesLoading ? (
          <div className="text-center py-12 text-gray-400">กำลังโหลดข้อมูลฮีโร่...</div>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-2 md:gap-3 max-h-[40vh] overflow-y-auto p-2 bg-gray-900/50 rounded-2xl border border-gray-800">
            {filteredHeroes.map((hero) => (
              <button
                key={hero.id}
                onClick={() => handleSelectHero(hero)}
                className={`group relative rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                  selectedHero?.id === hero.id
                    ? "border-yellow-400 shadow-lg shadow-yellow-400/20 scale-105"
                    : "border-transparent hover:border-blue-400"
                }`}
              >
                <div className="aspect-square bg-gray-800 flex items-center justify-center relative">
                  {hero.thumbnail_url ? (
                    <img src={`/${hero.thumbnail_url}`} alt={hero.name_th} className="w-full h-full object-cover" loading="lazy" />
                  ) : "🎮"}
                  {/* กรอบดำๆ ทับรูปถ้ายอดฮิต */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <span className="absolute bottom-1 left-0 right-0 text-center text-[10px] md:text-xs text-white font-medium truncate px-1">
                    {hero.name_th}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* ===== ส่วนแสดงผลตัวแก้ทาง ===== */}
        {selectedHero && (
          <div id="counter-results" className="mt-12 pt-8 border-t border-gray-800">
            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-full bg-gray-800 mx-auto mb-3 flex items-center justify-center overflow-hidden border-4 border-red-500 shadow-lg shadow-red-500/20">
                {selectedHero.thumbnail_url ? (
                  <img src={`/${selectedHero.thumbnail_url}`} alt={selectedHero.name_th} className="w-full h-full object-cover" />
                ) : "🎯"}
              </div>
              <h2 className="text-2xl font-bold text-white">
                วิธีแก้ทาง <span className="text-red-400">{selectedHero.name_th}</span>
              </h2>
            </div>

            {loading ? (
              <div className="text-center py-8 text-gray-400">กำลังวิเคราะห์ข้อมูล...</div>
            ) : counters.length > 0 ? (
              <div className="max-w-3xl mx-auto space-y-4">
                {counters.map((counter, index) => (
                  <CounterCard key={counter.id} counter={counter} rank={index + 1} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-900 rounded-2xl border border-gray-800 max-w-2xl mx-auto">
                <span className="text-4xl mb-4 block">😅</span>
                <p className="text-gray-400">ยังไม่มีข้อมูล Counter Pick สำหรับ {selectedHero.name_th} ในระบบ</p>
                <p className="text-sm text-gray-500 mt-2">กำลังรอผู้เชี่ยวชาญมาอัปเดตข้อมูลให้ครับ</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

// ===== Component การ์ดแสดงฮีโร่ที่แก้ทาง =====
function CounterCard({ counter, rank }: { counter: any; rank: number }) {
  const [showTips, setShowTips] = useState(false);
  
  const effectivenessColor = counter.effectiveness >= 8 ? "text-red-400 bg-red-400/10" : counter.effectiveness >= 5 ? "text-yellow-400 bg-yellow-400/10" : "text-green-400 bg-green-400/10";
  const effectivenessBar = counter.effectiveness >= 8 ? "bg-red-500" : counter.effectiveness >= 5 ? "bg-yellow-500" : "bg-green-500";

  return (
    <div className={`rounded-2xl border transition-all overflow-hidden ${counter.is_premium ? "bg-gray-900/80 border-yellow-600/30" : "bg-gray-900 border-gray-800 hover:border-gray-600"}`}>
      <div className="flex flex-col sm:flex-row p-4 gap-4">
        
        {/* รูปฮีโร่ตัวแก้ทาง */}
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold text-gray-600 w-6 text-center">#{rank}</span>
          <div className="w-16 h-16 rounded-xl bg-gray-800 overflow-hidden border border-gray-700">
            {counter.counter_hero?.thumbnail_url ? (
              <img src={`/${counter.counter_hero.thumbnail_url}`} alt={counter.counter_hero.name_th} className="w-full h-full object-cover" />
            ) : "🦸"}
          </div>
        </div>

        {/* ข้อมูล */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                {counter.counter_hero?.name_th || "Unknown"}
                {counter.is_premium && <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/20">⭐ Premium</span>}
              </h3>
            </div>
            {/* คะแนน */}
            <div className="text-right">
              <div className={`text-xl font-bold px-3 py-1 rounded-lg ${effectivenessColor}`}>
                {counter.effectiveness}<span className="text-sm opacity-50">/10</span>
              </div>
            </div>
          </div>

          {/* เหตุผลการแพ้ทาง */}
          {counter.is_premium ? (
            <div className="p-3 bg-black/40 rounded-lg border border-gray-800 mt-2 flex items-center gap-2 text-sm text-gray-400">
              <Lock size={16} className="text-yellow-500" /> สมัครสมาชิก Premium เพื่อดูเหตุผลและวิธีเล่นแบบละเอียด
            </div>
          ) : (
            <div>
              <p className="text-sm text-gray-300 leading-relaxed">{counter.reason_th}</p>
              
              {/* แถบสีความได้เปรียบ */}
              <div className="mt-3 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div className={`h-full ${effectivenessBar} rounded-full`} style={{ width: `${counter.effectiveness * 10}%` }} />
              </div>

              {counter.tips_th && (
                <div className="mt-3">
                  <button onClick={() => setShowTips(!showTips)} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium bg-blue-500/10 px-3 py-1.5 rounded-lg transition-colors">
                    <ChevronDown size={14} className={`transition-transform ${showTips ? "rotate-180" : ""}`} />
                    {showTips ? "ซ่อนเทคนิค" : "ดูเทคนิคการเล่น (Tips)"}
                  </button>
                  {showTips && (
                    <div className="mt-2 p-3 bg-blue-900/20 rounded-lg border border-blue-800/30 text-sm text-blue-200 leading-relaxed">
                      💡 {counter.tips_th}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}