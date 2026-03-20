import { supabase } from "@/lib/supabase";
import Link from "next/link";

export const revalidate = 3600;

export default async function HeroesPage() {
  const { data: heroes } = await supabase
    .from("heroes")
    .select("*")
    .order("role")
    .order("name_en");

  // จัดกลุ่มฮีโร่ตามสาย (Role)
  const grouped = heroes?.reduce((acc: any, hero) => {
    if (!acc[hero.role]) acc[hero.role] = [];
    acc[hero.role].push(hero);
    return acc;
  }, {});

  const roleEmoji: any = {
    Tank: "🛡️", Warrior: "⚔️", Assassin: "🗡️", Mage: "🔮", Marksman: "🏹", Support: "💚",
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-white">🦸 ฮีโร่ทั้งหมด</h1>
      
      {grouped && Object.entries(grouped).map(([role, roleHeroes]: any) => (
        <div key={role} className="mb-10">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
            <span className="text-2xl">{roleEmoji[role] || "🎮"}</span>
            {role} <span className="text-gray-400 text-sm font-normal">({roleHeroes.length} ตัว)</span>
          </h2>
          
          {/* ปรับ Grid ให้รองรับมือถือ (เรียง 4 รูป) ไปจนถึงจอคอม (เรียง 10 รูป) */}
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2 md:gap-3">
            {roleHeroes.map((hero: any) => (
              <Link 
                key={hero.id} 
                href={`/counter?hero=${hero.id}`} 
                className="group bg-gray-900 rounded-xl border border-gray-800 hover:border-yellow-400 overflow-hidden text-center block transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-yellow-400/20"
              >
                {/* กรอบรูป: บังคับให้เป็นสี่เหลี่ยมจัตุรัสและรูปไม่ล้น */}
                <div className="aspect-square w-full bg-gray-800 flex items-center justify-center relative overflow-hidden">
                  {hero.thumbnail_url ? (
                    <img 
                      src={`/${hero.thumbnail_url}`} 
                      alt={hero.name_th} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-3xl">🎮</span>
                  )}
                </div>
                {/* กรอบชื่อด้านล่าง */}
                <div className="p-1.5 md:p-2 bg-gray-900">
                  <p className="text-[11px] md:text-sm font-medium text-gray-200 truncate">{hero.name_th}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}