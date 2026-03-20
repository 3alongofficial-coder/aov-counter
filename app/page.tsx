import Link from "next/link";
import { Search, Shield, Crown } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen pb-20">
      {/* ===== Hero Section (ส่วนหัวเว็บ) ===== */}
      <section className="relative py-20 px-4 text-center overflow-hidden">
        {/* แสงลูกเล่นพื้นหลัง */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-blue-600/20 blur-[120px] rounded-full -z-10" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            <span className="inline-block hover:scale-110 transition-transform cursor-default">🎮</span> AOV{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              Counter Pick
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto">
            คู่มือแก้ทางฮีโร่อันดับ 1 อัปเดตล่าสุดทุก Patch 
            <br className="hidden md:block" />
            เลือกฝั่งตรงข้ามแล้วดูว่าใช้ตัวไหนรับมือได้ดีที่สุด พร้อมเคล็ดลับจากโปร!
          </p>

          {/* ปุ่มหลัก 2 ปุ่ม */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/counter"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
            >
              <Search size={22} />
              ค้นหาตัวแก้ทาง
            </Link>
            <Link
              href="/heroes"
              className="px-8 py-4 bg-gray-900/50 hover:bg-gray-800 rounded-2xl font-bold text-lg transition-all border-2 border-gray-700 hover:border-gray-500 flex items-center justify-center gap-2"
            >
              <Shield size={22} />
              ดูฮีโร่ทั้งหมด
            </Link>
          </div>
        </div>
      </section>

      {/* ===== กล่องแนะนำฟีเจอร์ (Feature Cards) ===== */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon="⚔️"
            title="Counter Pick"
            description="ค้นหาฮีโร่ฝั่งตรงข้าม ระบบจะวิเคราะห์และแนะนำฮีโร่แก้ทางที่ดีที่สุด พร้อมเหตุผลประกอบ"
            href="/counter"
          />
          <FeatureCard
            icon="📊"
            title="Tier List ล่าสุด"
            description="อัปเดตความเก่งของฮีโร่ตามเมต้าปัจจุบัน ตัวไหนควรแย่ง ตัวไหนควรแบน เรารวมไว้ให้แล้ว"
            href="/tier-list"
          />
          <FeatureCard
            icon="🛡️"
            title="Draft Simulator"
            description="ระบบจำลองการดราฟต์ฮีโร่แบบ 5v5 วิเคราะห์ความได้เปรียบของทีมแบบเรียลไทม์"
            href="/team-builder"
            premium={true}
          />
        </div>
      </section>

      {/* ===== กล่องเชิญชวนสมัคร Premium (CTA) ===== */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 border border-yellow-500/20 relative overflow-hidden shadow-2xl">
          {/* แสงสีทองพื้นหลัง */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 blur-[80px] rounded-full" />
          
          <Crown className="w-16 h-16 mx-auto mb-6 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            ยกระดับการเล่นด้วย <span className="text-yellow-400">Premium</span>
          </h2>
          <p className="text-gray-300 mb-8 text-lg max-w-xl mx-auto leading-relaxed">
            ปลดล็อกข้อมูลแบบเจาะลึก! ดูเคล็ดลับการเล่นขั้นสูง, ไอเทมแก้ทาง, ระบบจัดทีมวิเคราะห์ความได้เปรียบ และ <span className="text-white font-bold">ไม่มีโฆษณาคั่น</span>
          </p>
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-yellow-600 to-orange-500 mb-2">
            <Link
              href="/auth/subscription"
              className="flex items-center gap-2 px-8 py-4 bg-gray-900 hover:bg-transparent text-yellow-400 hover:text-white font-bold rounded-full transition-all duration-300"
            >
              เริ่มต้นเพียง 19 บาท/สัปดาห์ →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// คอมโพเนนต์กล่องฟีเจอร์
function FeatureCard({ icon, title, description, href, premium = false }: any) {
  return (
    <Link
      href={href}
      className="group block p-8 bg-gray-900/50 backdrop-blur-sm rounded-3xl border border-gray-800 hover:border-blue-500/50 hover:bg-gray-800/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10"
    >
      <div className="text-5xl mb-6 group-hover:scale-110 transition-transform origin-left">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-white flex items-center gap-2">
        {title}
        {premium && (
          <span className="text-[10px] px-2.5 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-black rounded-full font-black tracking-wider uppercase shadow-lg shadow-yellow-500/20">
            Premium
          </span>
        )}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </Link>
  );
}