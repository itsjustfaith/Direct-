/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Company, ApplicationTemplate } from '../types';
import { defaultTemplates } from '../mockData';
import { Copy, Check, MailOpen, RefreshCw, FileText, Settings, Sparkles, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface WorkspacePaneProps {
  selectedCompany: Company | null;
}

interface TemplateVariables {
  applicantName: string;
  jobRole: string;
  keySkill: string;
  portfolioUrl: string;
}

export default function WorkspacePane({ selectedCompany }: WorkspacePaneProps) {
  const { t, translateTemplate, getCompanyFocus } = useLanguage();
  
  // Available templates
  const templates = defaultTemplates.map(translateTemplate);
  const [selectedTemplateId, setSelectedTemplateId] = useState(templates[0].id);

  // Variable states
  const [variables, setVariables] = useState<TemplateVariables>({
    applicantName: '',
    jobRole: '',
    keySkill: '',
    portfolioUrl: '',
  });

  // Edited message state (user-customizable)
  const [editedSubject, setEditedSubject] = useState('');
  const [editedBody, setEditedBody] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  // Active template
  const activeTemplate = templates.find((t) => t.id === selectedTemplateId) || templates[0];

  // Compile helper function
  const compileText = (templateText: string, company: Company | null) => {
    if (!templateText) return '';
    return templateText
      .replace(/\[Company Name\]/g, company ? company.name : '[Company Name]')
      .replace(/\[Company Category\]/g, company ? company.category : '[Industry]')
      .replace(/\[Company Focus\]/g, company ? getCompanyFocus(company) : '[Core Tech Focus]')
      .replace(/\[Applicant Name\]/g, variables.applicantName || '[Your Name]')
      .replace(/\[Job Role\]/g, variables.jobRole || '[Job Role]')
      .replace(/\[Key Skill\]/g, variables.keySkill || '[Primary Skill]')
      .replace(/\[Portfolio URL\]/g, variables.portfolioUrl || '[Portfolio Link]');
  };

  // Re-compile whenever selected company, template, or variable values change
  const handleResetDraft = () => {
    const compiledSub = compileText(activeTemplate.subject, selectedCompany);
    const compiledBdy = compileText(activeTemplate.body, selectedCompany);
    setEditedSubject(compiledSub);
    setEditedBody(compiledBdy);
  };

  useEffect(() => {
    handleResetDraft();
  }, [selectedCompany, selectedTemplateId, variables]);

  // Copy handler
  const handleCopy = async () => {
    try {
      const fullMessage = `Subject: ${editedSubject}\n\n${editedBody}`;
      await navigator.clipboard.writeText(fullMessage);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  // Email client send handler
  const handleSendEmail = () => {
    if (!selectedCompany) return;
    const recipient = selectedCompany.hrEmail;
    const subject = encodeURIComponent(editedSubject);
    const body = encodeURIComponent(editedBody);
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="flex h-full flex-col bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-xl overflow-hidden">
      {/* Workspace Header */}
      <div className="border-b border-white/10 bg-black/20 px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-sans tracking-tight text-white">{t('applicationWorkspace')}</h2>
              <p className="text-xs text-slate-400">{t('draftOutreachSubtitle')}</p>
            </div>
          </div>
          {selectedCompany && (
            <span className="inline-flex items-center rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-400 border border-blue-500/20">
              {t('activeCompany', { name: selectedCompany.name })}
            </span>
          )}
        </div>
      </div>

      {/* Main Form Split Scrollable */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {/* Step 1: Input variables */}
        <div className="rounded-2xl bg-black/20 p-4 border border-white/10">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-400 mb-4">
            <Settings className="h-3.5 w-3.5" />
            <span>{t('customizeVariables')}</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="applicantName" className="block text-xs font-semibold text-slate-300">
                {t('applicantNameLabel')}
              </label>
              <input
                id="applicantName"
                type="text"
                value={variables.applicantName}
                onChange={(e) => setVariables({ ...variables, applicantName: e.target.value })}
                className="mt-1.5 block w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-100 placeholder-slate-100 shadow-sm focus:bg-white focus:text-slate-950 focus:border-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
                placeholder={t('applicantNamePlaceholder')}
              />
            </div>
            <div>
              <label htmlFor="jobRole" className="block text-xs font-semibold text-slate-300">
                {t('targetJobRoleLabel')}
              </label>
              <input
                id="jobRole"
                type="text"
                value={variables.jobRole}
                onChange={(e) => setVariables({ ...variables, jobRole: e.target.value })}
                className="mt-1.5 block w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-100 placeholder-slate-100 shadow-sm focus:bg-white focus:text-slate-950 focus:border-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
                placeholder={t('jobRolePlaceholder')}
              />
            </div>
            <div>
              <label htmlFor="keySkill" className="block text-xs font-semibold text-slate-300">
                {t('primaryCoreSkillLabel')}
              </label>
              <input
                id="keySkill"
                type="text"
                value={variables.keySkill}
                onChange={(e) => setVariables({ ...variables, keySkill: e.target.value })}
                className="mt-1.5 block w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-100 placeholder-slate-100 shadow-sm focus:bg-white focus:text-slate-950 focus:border-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
                placeholder={t('keySkillPlaceholder')}
              />
            </div>
            <div>
              <label htmlFor="portfolioUrl" className="block text-xs font-semibold text-slate-300">
                {t('portfolioResumeLinkLabel')}
              </label>
              <input
                id="portfolioUrl"
                type="text"
                value={variables.portfolioUrl}
                onChange={(e) => setVariables({ ...variables, portfolioUrl: e.target.value })}
                className="mt-1.5 block w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-100 placeholder-slate-100 shadow-sm focus:bg-white focus:text-slate-950 focus:border-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
                placeholder={t('portfolioUrlPlaceholder')}
              />
            </div>
            
          </div>
        </div>

        {/* Step 2: Choose Template */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
            {t('selectOutreachStyle')}
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {templates.map((temp) => (
              <button
                id={`btn-select-template-${temp.id}`}
                key={temp.id}
                onClick={() => setSelectedTemplateId(temp.id)}
                className={`flex flex-col items-start rounded-xl p-3 border text-left transition-all duration-200 ${
                  selectedTemplateId === temp.id
                    ? 'border-blue-500 bg-blue-500/10 text-slate-100 shadow-sm'
                    : 'border-white/10 bg-white/5 text-slate-400 hover:border-slate-500/50 hover:text-slate-200'
                }`}
                type="button"
              >
                <span className="text-xs font-semibold truncate w-full">{temp.name}</span>
                <span className="mt-1 text-[10px] text-slate-500 line-clamp-1 font-sans">
                  {temp.subject.replace(/\[Company Name\]/g, t('appName'))}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Text Draft Area */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              {t('interactiveEmailDraft')}
            </span>
            <button
              id="reset-draft-btn"
              onClick={handleResetDraft}
              className="flex items-center gap-1 text-[11px] font-semibold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
              title="Reset any custom modifications back to template"
              type="button"
            >
              <RefreshCw className="h-3 w-3" />
              <span>{t('resetDraft')}</span>
            </button>
          </div>

          <div>
           <p className=" text-sm text-red-400 font-sans font-medium"> {t('noteResume')} </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 overflow-hidden shadow-inner">
            {/* Subject Input */}
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 bg-white/5">
              <span className="text-xs font-mono font-semibold text-slate-400">Subject:</span>
              <input
                id="email-subject-input"
                type="text"
                value={editedSubject}
                onChange={(e) => setEditedSubject(e.target.value)}
                className="w-full bg-transparent px-2 py-1 rounded border border-transparent font-sans text-sm text-slate-100 font-medium placeholder-slate-500 focus:bg-white focus:text-slate-950 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all duration-200"
                placeholder={t('emailSubjectLinePlaceholder')}
              />
            </div>

            {/* Body Text Area */}
            <textarea
              id="email-body-input"
              value={editedBody}
              onChange={(e) => setEditedBody(e.target.value)}
              rows={12}
              className="w-full bg-transparent px-4 py-4 font-mono text-xs leading-relaxed text-slate-200 placeholder-slate-500 focus:bg-white focus:text-slate-950 focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-y min-h-[250px] transition-all duration-200"
              placeholder={t('emailContentPlaceholder')}
            />
          </div>
        </div>

        {/* Informational Guidance if no company is selected */}
        {!selectedCompany && (
          <div className="rounded-xl bg-blue-500/5 border border-blue-500/15 p-4 flex gap-3">
            <Sparkles className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-blue-300">{t('quickSetupTip')}</h4>
              <p className="text-xs text-slate-400 leading-normal font-sans">
                {t('quickSetupDesc')}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Workspace Footer Action Bar */}
      <div className="border-t border-white/10 bg-black/20 px-6 py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-slate-400">
            {selectedCompany ? (
              <span className="font-sans">
                {t('readyToSend')} <strong className="text-blue-400 font-mono">{selectedCompany.hrEmail}</strong>
              </span>
            ) : (
              <span>{t('selectCompanyFirst')}</span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {/* Copy Button */}
            <button
              id="copy-draft-btn"
              onClick={handleCopy}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-slate-100 bg-white/5 border border-white/10 hover:border-white/20 rounded-lg shadow-sm transition-all duration-200 cursor-pointer"
              type="button"
            >
              {isCopied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-400">{t('copied')}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{t('copyMessage')}</span>
                </>
              )}
            </button>

            {/* Send Mail CTA */}
            <button
              id="send-email-btn"
              onClick={handleSendEmail}
              disabled={!selectedCompany}
              className={`flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold rounded-lg transition-all duration-200 ${
                selectedCompany
                  ? 'bg-blue-600 text-white hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/20 cursor-pointer active:translate-y-px'
                  : 'bg-white/5 text-slate-500 border border-white/5 cursor-not-allowed'
              }`}
              type="button"
            >
              <MailOpen className="h-4 w-4" />
              <span>{t('sendOutreach')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
