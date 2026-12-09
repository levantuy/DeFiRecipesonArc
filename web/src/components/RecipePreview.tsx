'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight, Info, X } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { formatRecipeInterval } from '@/lib/intervalConfig';
import { formatUsdcDecimal } from '@/lib/dcaConfig';
import { en } from '@/lib/i18n/en';
import { vi } from '@/lib/i18n/vi';
import type { CatalogRecipe } from './RecipeCatalog';

interface RecipePreviewProps {
  recipe: CatalogRecipe;
  onClose: () => void;
  onConfigure: () => void;
}

export function RecipePreview({ recipe, onClose, onConfigure }: RecipePreviewProps) {
  const { lang, t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const compound = recipe.recipeType === 'AUTO_COMPOUNDER';
  const dictionary = lang === 'vi' ? vi : en;
  const steps = compound ? dictionary.recipeAutoCompounderSteps : dictionary.recipeDcaSteps;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    headingRef.current?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function leavePreview(next: () => void) {
    dialogRef.current?.close();
    next();
  }

  return (
    <dialog ref={dialogRef} aria-labelledby="recipe-preview-title" className="recipe-preview"
      onCancel={event => { event.preventDefault(); leavePreview(onClose); }}>
      <header className="flex shrink-0 items-start justify-between gap-3 border-b border-border p-4 sm:px-6 sm:py-5">
        <div>
          <p className="mb-1 text-sm font-medium text-muted">{t('previewHeading')}</p>
          <h2 ref={headingRef} tabIndex={-1} id="recipe-preview-title" className="display text-2xl font-semibold leading-tight">
            {t(compound ? 'recipeAutoCompounderName' : 'recipeDcaName')}
          </h2>
        </div>
        <button type="button" className="recipe-close" aria-label={t('closeDialog')} onClick={() => leavePreview(onClose)}>
          <X aria-hidden="true" size={20} />
        </button>
      </header>
      <div className="min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6">
        <h3 className="display text-lg font-semibold">{t('previewSteps')}</h3>
        <ol className="recipe-steps mt-3">
          {steps.map((step, index) => (
            <li key={step}>
              <span aria-hidden="true" className="mono">{index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
        <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 rounded-xl border border-border bg-surface-inner p-4">
          <div>
            <dt className="text-xs text-subtle">{t('defaultInterval')}</dt>
            <dd className="mt-1 text-sm font-semibold">{formatRecipeInterval(recipe.defaultIntervalHours, lang)}</dd>
          </div>
          <div>
            <dt className="text-xs text-subtle">{t('estimatedFeePerRun')}</dt>
            <dd className="mono mt-1 text-sm">{formatUsdcDecimal(recipe.estimatedGasUsdc, { locale: lang })} USDC</dd>
          </div>
          {!compound && <>
            <div>
              <dt className="text-xs text-subtle">{t('defaultBudget')}</dt>
              <dd className="mono mt-1 text-sm">{recipe.totalDcaBudgetUsdc} USDC</dd>
            </div>
            <div>
              <dt className="text-xs text-subtle">{t('defaultPerRun')}</dt>
              <dd className="mono mt-1 text-sm">{recipe.perExecutionUsdc} USDC</dd>
            </div>
          </>}
        </dl>
        <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-muted">
          <Info aria-hidden="true" size={17} className="mt-0.5 shrink-0" />
          {t(compound ? 'recipeAutoCompounderRisk' : 'recipeDcaRisk')}
        </p>
      </div>
      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border p-3 sm:px-6 sm:py-4">
        <button type="button" className="min-h-11 rounded-xl px-2 text-sm font-medium text-muted hover:text-ink" onClick={() => leavePreview(onClose)}>
          {t('backToRecipes')}
        </button>
        <button type="button" className="recipe-primary" onClick={() => leavePreview(onConfigure)}>
          {t('configureRecipe')} <ArrowRight aria-hidden="true" size={16} />
        </button>
      </footer>
    </dialog>
  );
}
