/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  HelpCircle, 
  Settings, 
  PawPrint, 
  Zap, 
  Coins, 
  Star, 
  Plus, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight 
} from "lucide-react";

interface Profile {
  id: string;
  name: string;
  grade: string;
  xp: number;
  coins: number;
  avatarUrl?: string;
  icon?: "pets" | "star";
  bgColor: string;
  iconColor?: string;
  hasStar?: boolean;
}

const profiles: Profile[] = [
  {
    id: "1",
    name: "aji",
    grade: "Class 2",
    xp: 0,
    coins: 0,
    bgColor: "bg-amber-100",
    icon: "pets",
    iconColor: "text-amber-600",
  },
  {
    id: "2",
    name: "ll",
    grade: "Class 1",
    xp: 60,
    coins: 1,
    bgColor: "bg-blue-100",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgLhtRYNVUQeY_J5sqgToDPw4LWcC9h3aRiNe5wPWKeWjTpvSLJKBwW3fePvRCE7Bo70g3hBgqvGrSnVNAvLkDfgdirQc9bbZd7UkAjreuTwP8u49W1MJuTV6gHqiBV_JOhz0Qoiagppc8vEGeEF5m1Ekijpx8zXRTHttHSlVP2zti9qBCapeqvFq6WeFcDqnWgDG_m3CvNgX8ZuXQDQj02Xm7ll7Znm-6PD3_q-2ZFt8e0ubjkLaz3ALvr9sSwLSIWvQ3Bbup3Els",
  },
  {
    id: "3",
    name: "Siti",
    grade: "Class 5",
    xp: 683,
    coins: 32,
    bgColor: "bg-pink-100",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRVVF2dHZ_2k2x4VH9NOPWNP7Ty9pP6VfLtJpKmgbBvHwoxQ0419YR0nVVvhczJY59FisIGoYm-nn80wk6XgBi6uYQ2CXvmhLFTfS2oh2T2LzJkq1luChNkG2qvxv9aQ3SK8-UOzioUWWAq8CNFVxwVc94iAarIe43QgYrb7vuc1ynVFMTMMuFQ2rCSyJb97JTS70-2FFh4cOhd3XeeI-TBnLOs486YZ9gCQaGj6mPZtfG3qfYzKroBTvQbbaH9fTAOXEucOcdJ2TR",
    hasStar: true,
  },
  {
    id: "4",
    name: "Andi",
    grade: "Class 3",
    xp: 320,
    coins: 50,
    bgColor: "bg-sky-100",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJ4EGvjaSGGv7gmCa_o-EGj2vzS0Jzf_QobmwLYubQpN2aUvRS2D0tt5nuMduOu5himFJoPidsN-18bvg_AvDjp6vKy0i4Wq-uxrirzWFx3yS0N1Yz-YllEngBMBbjaD4D5LdPmuXwjk6MEK9OEweKGKUaa4IW-SEH_MzAdswt2dPywROpIWTpF5zWmoqaZieNDh2qzIvXyev8_XIRGd4u44XPbDSIrasBvj2K9Duh_Bf_NVFm8ZKfSzqDw-xHu0T7Bm9Buv9MgoLo",
  },
];

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-6 selection:bg-emerald-200">
      {/* Header */}
      <header className="w-full max-w-2xl flex justify-between items-center mb-10">
        <div className="text-2xl font-black text-emerald-700 tracking-tight">
          Math Playground
        </div>
        <div className="flex gap-3">
          <button className="p-2 bg-white rounded-full shadow-sm hover:bg-emerald-50 transition-colors text-emerald-600">
            <HelpCircle size={24} />
          </button>
          <button className="p-2 bg-white rounded-full shadow-sm hover:bg-emerald-50 transition-colors text-emerald-600">
            <Settings size={24} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black text-emerald-900 mb-2">
            Pilih Profil Anak
          </h1>
          <p className="text-lg text-emerald-700/70 font-medium">
            Siapa yang mau belajar hari ini?
          </p>
        </div>

        {/* Profile List */}
        <div className="flex flex-col gap-4 mb-8">
          {profiles.map((profile, index) => (
            <motion.button
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center bg-white p-5 rounded-3xl shadow-sm border border-emerald-100 w-full text-left transition-shadow hover:shadow-xl hover:shadow-emerald-900/5"
            >
              {/* Avatar Container */}
              <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl ${profile.bgColor} flex items-center justify-center shrink-0 mr-6 overflow-hidden`}>
                {profile.avatarUrl ? (
                  <img 
                    src={profile.avatarUrl} 
                    alt={`${profile.name} avatar`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <PawPrint className={`w-12 h-12 ${profile.iconColor}`} />
                )}
              </div>

              {/* Profile Info */}
              <div className="flex-grow flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-extrabold text-emerald-900 leading-tight">
                      {profile.name}
                    </h3>
                    {profile.hasStar && (
                      <Star className="text-amber-400 fill-amber-400" size={20} />
                    )}
                  </div>
                  <span className={`inline-block px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider mt-1 ${profile.grade === 'Class 5' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                    {profile.grade}
                  </span>
                </div>

                {/* Stats */}
                <div className="flex gap-3">
                  <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-2 rounded-2xl border border-slate-100">
                    <Zap className="text-purple-500 fill-purple-500" size={18} />
                    <span className="text-sm font-bold text-slate-700">{profile.xp} XP</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-2 rounded-2xl border border-slate-100">
                    <Coins className="text-amber-500 fill-amber-500" size={18} />
                    <span className="text-sm font-bold text-slate-700">{profile.coins}</span>
                  </div>
                </div>
              </div>

              {/* Chevron */}
              <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                <ChevronRight className="text-emerald-400" size={32} />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Add Child Button */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="w-full py-6 rounded-3xl border-4 border-dashed border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 hover:border-emerald-300 transition-all flex items-center justify-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus size={24} strokeWidth={3} />
          </div>
          <span className="text-xl font-bold text-emerald-800">Tambah Anak</span>
        </motion.button>
      </main>

      {/* Footer */}
      <footer className="mt-auto pt-16 flex flex-wrap justify-center gap-8 text-emerald-800/40 text-sm">
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} />
          <span className="font-semibold">Parental Controls Enabled</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles size={18} />
          <span className="font-semibold">Personalized Learning Journey</span>
        </div>
      </footer>
    </div>
  );
}
