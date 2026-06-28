/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import CompanyCard from './components/CompanyCard';
import WorkspacePane from './components/WorkspacePane';
import { mockCompanies } from './mockData';
import { Company } from './types';
import { FileText, ChevronRight, X, AlertCircle, HelpCircle, Briefcase, Mail } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { t, translateCompany, translateCategory } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);

  // Filter companies based on search and category selection
  const filteredCompanies = useMemo(() => {
    return mockCompanies.filter((company) => {
      // Category filter
      const matchesCategory =
        selectedCategory === 'All Categories' ||
        company.category.toLowerCase() === selectedCategory.toLowerCase();

      // Search query filter
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === '' ||
        company.name.toLowerCase().includes(q) ||
        company.category.toLowerCase().includes(q) ||
        company.location.toLowerCase().includes(q) ||
        company.description.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Handle selecting a company card
  const handleSelectCompany = (company: Company) => {
    setSelectedCompany(company);
    setIsWorkspaceOpen(true);
  };

  return (
    <div className="min-h-screen text-slate-100 flex flex-col font-sans bg-transparent">
      
      {/* Top Navigation & Controls */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        totalCount={filteredCompanies.length}
      />

      {/* Main Workspace Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6 overflow-visible">
        
        {/* Welcome Pitch banner */}
        <div className="rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-5 translate-x-12 translate-y-12 pointer-events-none">
            <Briefcase className="h-64 w-64 text-white" />
          </div>
          <div className="relative z-10 max-w-3xl">
          
            <h1 className="mt-3 text-2xl md:text-3xl font-black tracking-tight font-sans leading-tight">
              {t('subtitle')} <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                {t('accelerate')}
              </span>
            </h1>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              {t('description')}
            </p>
          </div>
        </div>

        {/* Core Layout */}
        <div className="flex-1 flex flex-col gap-4">
          
          <div className="w-full h-full flex flex-col gap-4">
            
            <div className="flex items-center justify-between">
              <h2 className="text-md font-bold tracking-tight text-white flex items-center gap-2">
                <span>{t('verifiedProfiles')}</span>
                <span className="rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2.5 py-0.5 text-xs font-semibold">
                  {filteredCompanies.length}
                </span>
              </h2>
              {selectedCategory !== 'All Categories' && (
                <button
                  id="clear-category-btn"
                  onClick={() => setSelectedCategory('All Categories')}
                  className="text-xs text-blue-400 hover:text-blue-300 font-semibold cursor-pointer"
                  type="button"
                >
                  {t('resetCategory')}
                </button>
              )}
            </div>

            {filteredCompanies.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCompanies.map((company) => {
                  const translatedCompany = translateCompany(company);
                  return (
                    <CompanyCard
                      key={company.id}
                      company={translatedCompany}
                      isSelected={selectedCompany?.id === company.id}
                      onSelect={() => handleSelectCompany(company)}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 px-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md text-center">
                <AlertCircle className="h-10 w-10 text-slate-500" />
                <h3 className="mt-4 text-sm font-semibold text-white">{t('noCompaniesFound')}</h3>
                <p className="mt-1 text-xs text-slate-400 max-w-sm">
                  {t('noCompaniesDesc', {
                    query: searchQuery,
                    category: translateCategory(selectedCategory),
                  })}
                </p>
                <div className="mt-4">
                  <button
                    id="reset-all-filters-btn"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All Categories');
                    }}
                    className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-500 cursor-pointer"
                    type="button"
                  >
                    {t('clearFilters')}
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </main>

      {/* Floating Toggle Button for Workspace (reopens active draft) */}
      {selectedCompany && !isWorkspaceOpen && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            id="workspace-fab"
            onClick={() => setIsWorkspaceOpen(true)}
            className="flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 cursor-pointer animate-fade-in"
            type="button"
          >
            <FileText className="h-4 w-4" />
            <span>{t('activeDraftBtn', { name: selectedCompany.name })}</span>
            <span className="ml-1 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          </button>
        </div>
      )}

      {/* Sliding Workspace Drawer */}
      {isWorkspaceOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsWorkspaceOpen(false)}
          />

          {/* Sliding Sheet */}
          <div className="relative w-full max-w-2xl bg-slate-950/95 backdrop-blur-xl h-full flex flex-col shadow-2xl z-10 border-l border-white/10 animate-in slide-in-from-right duration-300">


            {/* Top close bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-black/40 border-b border-white/10 text-white sm:px-6">
              <span className="text-sm font-bold font-sans">{t('draftOutreachDetails')}</span>
              <button
                onClick={() => setIsWorkspaceOpen(false)}
                className="text-slate-400 hover:text-slate-100 p-1 cursor-pointer"
                type="button"
                aria-label="Close Workspace"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-hidden">
              <WorkspacePane selectedCompany={selectedCompany ? translateCompany(selectedCompany) : null} />
            </div>
          </div>
        </div>
      )}

      {/* Modern, clean footer */}
      <footer className="bg-black/20 border-t border-white/10 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:flex sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            {t('footerNote')}
          </p>
          <div className="mt-4 sm:mt-0 flex justify-center gap-6">
            <span className="text-xs text-slate-500">{t('footerPrivacy')}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
