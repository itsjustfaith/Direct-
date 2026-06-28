/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Company } from '../types';
import { Linkedin, Twitter, Instagram, Mail, MapPin, Users, ExternalLink, QrCode, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface CompanyCardProps {
  company: Company;
  isSelected: boolean;
  onSelect: () => void;
}

export default function CompanyCard({ company, isSelected, onSelect }: CompanyCardProps) {
  const { t } = useLanguage();
  const [showQrCode, setShowQrCode] = useState(false);

  // Generate initial logo letter
  const firstLetter = company.name.charAt(0);

  // QR Code URL using qrserver.com API
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(company.websiteUrl)}`;

  // Helper to dynamically color category badges in Frosted Glass theme
  const getCategoryBadgeStyles = (category: string) => {
    switch (category.toLowerCase()) {
      case 'software':
        return 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30';
      case 'finance':
        return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
      case 'energy':
        return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'retail':
        return 'bg-orange-500/20 text-orange-300 border border-orange-500/30';
      case 'healthcare':
        return 'bg-pink-500/20 text-pink-300 border border-pink-500/30';
      case 'logistics':
        return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border border-slate-500/30';
    }
  };

  return (
    <div
      id={`company-card-${company.id}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border backdrop-blur-md p-5 transition-all duration-300 ${
        isSelected
          ? 'border-blue-500 bg-white/10 ring-2 ring-blue-500/20 shadow-lg shadow-blue-500/10'
          : 'border-white/10 bg-white/5 hover:border-blue-500/50 hover:bg-white/8 shadow-sm'
      }`}
    >
      {/* Subtle select glow */}
      {isSelected && (
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
      )}

      <div>
        {/* Header: Logo, Name, Category */}
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${company.logoColor} text-xl font-bold text-white shadow-md shadow-black/20`}
          >
            {firstLetter}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-sans text-lg font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors duration-200">
              {company.name}
            </h3>
            <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${getCategoryBadgeStyles(company.category)}`}>
              {company.category}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="mt-4 font-sans text-sm leading-relaxed text-slate-300">
          {company.description}
        </p>

        {/* Metadata section */}
        <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-slate-500" />
            <span className="truncate">{company.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-slate-500" />
            <span>{company.size}</span>
          </div>
          <div className="flex items-center gap-2 group/email">
            <Mail className="h-4 w-4 shrink-0 text-slate-500 group-hover/email:text-blue-400 transition-colors" />
            <a
              href={`mailto:${company.hrEmail}`}
              className="truncate hover:text-blue-400 hover:underline transition-colors font-mono"
              title={`Mail ${company.hrEmail}`}
            >
              {company.hrEmail}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {/* QR Code Block - Always visible for instant mobile handoff */}
        <div className="rounded-xl bg-black/25 p-3 border border-white/5 transition-all duration-300">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
              <QrCode className="h-3.5 w-3.5 text-blue-400" />
              <span>{t('mobileCareerScan')}</span>
            </div>
            <a
              href={company.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              <span>{t('visitSite')}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="flex items-center gap-3 bg-white/5 rounded-lg p-2 border border-white/5">
            <div className="relative h-16 w-16 bg-white flex items-center justify-center rounded-md overflow-hidden shrink-0 shadow-md">
              <img
                src={qrUrl}
                alt={`QR Code to ${company.name} website`}
                referrerPolicy="no-referrer"
                className="h-full w-full p-1 object-contain"
                loading="lazy"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] text-slate-300 font-sans leading-snug">
                {t('qrScanInstructions')}
              </p>
              <p className="mt-1 font-mono text-[9px] text-slate-500 truncate">
                {company.websiteUrl.replace(/^https?:\/\//, '')}
              </p>
            </div>
          </div>
        </div>

        {/* Social Links & Outreach CTA */}
        <div className="flex items-center justify-between gap-3 pt-2">
          {/* Social icons */}
          <div className="flex items-center gap-1.5">
            <a
              href={company.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white transition-all duration-200"
              title="LinkedIn Profile"
              aria-label={`${company.name} on LinkedIn`}
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={company.socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-slate-400 hover:bg-slate-950 hover:text-white transition-all duration-200"
              title="Twitter/X Profile"
              aria-label={`${company.name} on Twitter`}
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href={company.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-slate-400 hover:bg-pink-500/20 hover:text-pink-300 transition-all duration-200"
              title="Instagram Profile"
              aria-label={`${company.name} on Instagram`}
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>

          {/* Core Apply/Contact CTA */}
          <button
            id={`apply-btn-${company.id}`}
            onClick={onSelect}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg shadow-sm transition-all duration-200 ${
              isSelected
                ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-md shadow-blue-600/20 active:scale-95'
                : 'bg-white/10 text-slate-200 hover:bg-white/15 hover:text-white'
            }`}
            type="button"
          >
            <span>{t('draftEmailBtn')}</span>
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
