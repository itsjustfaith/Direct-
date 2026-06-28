/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Filter, Briefcase, HelpCircle, Building2, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  totalCount: number;
}

export default function Header({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  totalCount,
}: HeaderProps) {
  const { language, setLanguage, t, translateCategory } = useLanguage();
  const categories = ['All Categories', 'Software', 'Finance', 'Energy', 'Retail', 'Healthcare', 'Logistics'];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-white/5 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 py-4 md:h-16 md:flex-row md:items-center md:justify-between md:py-0">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-700 text-white font-black text-xl ">
              D <span className="inline-block transform rotate-[5deg] text-xl text-blue-400">!</span>
            </div>
            <div>
             <span className="font-sans text-xl font-bold tracking-tight text-white">
               {t('appName')}<span className="inline-block ml-1 transform rotate-[5deg] text-xl text-blue-400">!</span>
             </span>

              
            </div>
          </div>

          {/* Search and Category Filter Section */}
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center md:max-w-3xl md:justify-end">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                id="search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="block w-full rounded-full border border-white/10 bg-white/10 py-2 ps-10 pe-4 text-sm text-slate-100 placeholder-slate-400 shadow-sm transition-all duration-200 focus:border-blue-500/50 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                placeholder={t('searchPlaceholder')}
              />
            </div>

            {/* Category Dropdown */}
            <div className="relative min-w-[150px] sm:w-44">
              <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
                <Filter className="h-3.5 w-3.5 text-slate-400" />
              </div>
              <select
                id="category-select"
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="block w-full rounded-full border border-white/10 bg-white/10 py-2 ps-9 pe-8 text-sm text-slate-200 shadow-sm transition-all duration-200 focus:border-blue-500/50 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500/30 appearance-none cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-slate-800 text-slate-100">
                    {translateCategory(cat)}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-3">
                <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Language Selector Dropdown */}
            <div className="relative min-w-[110px] sm:w-36">
              <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
                <Globe className="h-3.5 w-3.5 text-purple-400" />
              </div>
              <select
                id="language-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="block w-full rounded-full border border-purple-500/20 bg-purple-500/10 py-2 ps-8 pe-8 text-sm text-slate-200 shadow-sm transition-all duration-200 focus:border-purple-500/50 focus:bg-purple-500/15 focus:outline-none focus:ring-2 focus:ring-purple-500/30 appearance-none cursor-pointer font-medium"
              >
                <option value="en" className="bg-slate-800 text-slate-100">English</option>
                <option value="es" className="bg-slate-800 text-slate-100">Español</option>
                <option value="ar" className="bg-slate-800 text-slate-100">العربية</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-3">
                <svg className="h-4 w-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

          </div>

          {/* Quick Curated Count Badge */}
          <div className="hidden items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3.5 py-1.5 text-xs font-semibold text-slate-300 lg:flex">
            <Briefcase className="h-3.5 w-3.5 text-slate-400" />
            <span>
              {t('activeProfilesBadge', {
                count: totalCount,
                profiles: totalCount === 1 ? t('activeProfile') : t('activeProfiles'),
              })}
            </span>
          </div>

        </div>
      </div>
    </header>
  );
}
