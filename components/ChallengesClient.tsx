'use client';

import { useQuery } from '@tanstack/react-query';
import { Trophy, BookOpen, Flame, Award } from 'lucide-react';
import clsx from 'clsx';

export default function ChallengesClient() {
  const { data, isLoading } = useQuery({
    queryKey: ['gamification'],
    queryFn: async () => {
      const res = await fetch('/api/gamification');
      if (!res.ok) throw new Error('Failed to fetch stats');
      return res.json();
    }
  });

  if (isLoading) return <div className="text-center py-10">Chargement des challenges...</div>;

  const { badges, stats } = data || { badges: [], stats: { booksRead: 0, totalPagesRead: 0 } };

  // Define all possible badges to show locked ones too
  const allBadges = [
      { code: 'FIRST_BOOK', name: 'Premier Livre', description: 'Ajouter un livre', icon: BookOpen },
      { code: '100_PAGES', name: '100 Pages Lues', description: 'Lire 100 pages', icon: Flame },
      { code: 'BOOKWORM', name: 'Rat de Bibliothèque', description: 'Lire 5 livres', icon: Trophy },
  ];

  return (
    <div>
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-500 rounded-full"><BookOpen className="w-6 h-6" /></div>
                    <div>
                        <p className="text-indigo-100 text-sm">Livres Lus</p>
                        <p className="text-3xl font-bold">{stats.booksRead}</p>
                    </div>
                </div>
            </div>
            <div className="bg-purple-600 text-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-500 rounded-full"><Flame className="w-6 h-6" /></div>
                    <div>
                        <p className="text-purple-100 text-sm">Pages Lues</p>
                        <p className="text-3xl font-bold">{stats.totalPagesRead}</p>
                    </div>
                </div>
            </div>
             <div className="bg-orange-500 text-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-orange-400 rounded-full"><Award className="w-6 h-6" /></div>
                    <div>
                        <p className="text-orange-100 text-sm">Badges Débloqués</p>
                        <p className="text-3xl font-bold">{badges.length}</p>
                    </div>
                </div>
            </div>
        </div>

        <h2 className="text-xl font-bold mb-6">Vos Trophées</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {allBadges.map((badgeDef) => {
                const earned = badges.find((b: any) => b.badge.code === badgeDef.code);
                const Icon = badgeDef.icon;

                return (
                    <div
                        key={badgeDef.code}
                        className={clsx(
                            "p-6 rounded-xl border flex flex-col items-center text-center transition-all",
                            earned
                            ? "bg-white border-yellow-200 shadow-md ring-1 ring-yellow-100"
                            : "bg-gray-50 border-gray-200 grayscale opacity-70"
                        )}
                    >
                        <div className={clsx(
                            "w-16 h-16 rounded-full flex items-center justify-center mb-4",
                            earned ? "bg-yellow-100 text-yellow-600" : "bg-gray-200 text-gray-400"
                        )}>
                            <Icon size={32} />
                        </div>
                        <h3 className="font-bold text-lg text-gray-900">{badgeDef.name}</h3>
                        <p className="text-sm text-gray-500 mt-1">{badgeDef.description}</p>
                        {earned && (
                            <span className="mt-4 inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                                Débloqué
                            </span>
                        )}
                    </div>
                );
            })}
        </div>

        {/* Mock Recommendations */}
        <div className="mt-12">
            <h2 className="text-xl font-bold mb-6">Recommandations pour vous (IA)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm animate-pulse">
                        <div className="h-40 bg-gray-200 rounded mb-4 w-full"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                ))}
                {/* Note: In a real app, we would fetch these recommendations based on reading history */}
            </div>
            <p className="text-center text-sm text-gray-500 mt-4 italic">Basé sur vos lectures récentes de Science-Fiction...</p>
        </div>
    </div>
  );
}
