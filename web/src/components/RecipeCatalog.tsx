'use client';

import React, { useState } from 'react';
import { ArrowRight, CalendarDays, Repeat2, Layers3 } from 'lucide-react';
import type { RecipeConfig } from './SimulationModal';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { formatRecipeInterval } from '@/lib/intervalConfig';
import { RecipePreview } from './RecipePreview';

export type CatalogRecipe = RecipeConfig & { defaultIntervalHours: number };

export const RECIPES: CatalogRecipe[] = [
  {
    id: 'recipe-auto-compounder',
    recipeType: 'AUTO_COMPOUNDER',
    name: 'USDC Yield Auto-Compounder',
    targetProtocol: 'Arc Lending Protocol',
    targetProtocolAddress: '0x6cB6eE2a33F497C1a682657f15A874dc675Fa773',
    maxSlippageBps: 50,
    estimatedGasUsdc: '0.0025',
    defaultIntervalHours: 168,
  },
  {
    id: 'recipe-recurring-dca',
    recipeType: 'RECURRING_DCA',
    name: 'USDC -> EURC Recurring DCA',
    targetProtocol: 'Arc App Kit Swap API',
    swapProvider: 'ARC_APP_KIT_SWAP',
    targetAssetSymbol: 'EURC',
    totalDcaBudgetUsdc: '50',
    perExecutionUsdc: '5',
    executionMode: 'PULL',
    maxSlippageBps: 100,
    estimatedGasUsdc: '0.0018',
    defaultIntervalHours: 24,
  },
];

interface RecipeCatalogProps {
  onConfigureRecipe: (recipe: CatalogRecipe) => void;
}

export const RecipeCatalog: React.FC<RecipeCatalogProps> = ({ onConfigureRecipe }) => {
  const { lang, t } = useLanguage();
  const [preview, setPreview] = useState<CatalogRecipe | null>(null);

  return (
    <section aria-labelledby="recipe-catalog-title">
      <header className="mb-5 sm:mb-7">
        <h1 id="recipe-catalog-title" className="display text-3xl font-semibold leading-tight text-ink sm:text-5xl">
          {t('recipeCatalogTitle')}
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">{t('recipeCatalogDescription')}</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {RECIPES.map(recipe => {
          const compound = recipe.recipeType === 'AUTO_COMPOUNDER';
          const title = t(compound ? 'recipeAutoCompounderName' : 'recipeDcaName');
          const Icon = compound ? Layers3 : Repeat2;
          return (
            <article key={recipe.id} className="recipe-choice flex min-w-0 flex-col rounded-2xl border p-5 sm:p-7">
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className={compound ? 'recipe-symbol compound' : 'recipe-symbol'}>
                  <Icon aria-hidden="true" size={23} />
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                  <CalendarDays aria-hidden="true" size={15} />
                  {t('defaultInterval')} · {formatRecipeInterval(recipe.defaultIntervalHours, lang)}
                </span>
              </div>
              <h2 className="display text-2xl font-semibold leading-tight text-ink">{title}</h2>
              <p className="mb-5 mt-2 max-w-xl text-sm leading-relaxed text-muted">
                {t(compound ? 'recipeAutoCompounderDescription' : 'recipeDcaDescription')}
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border pt-4">
                <div>
                  <p className="text-xs text-subtle">{t('assetRoute')}</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{compound ? t('lendingAssets') : 'USDC → EURC'}</p>
                </div>
                <button type="button" className="recipe-primary" aria-haspopup="dialog"
                  aria-label={t('previewRecipe') + ' · ' + title} onClick={() => setPreview(recipe)}>
                  {t('previewRecipe')} <ArrowRight aria-hidden="true" size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
      {preview && (
        <RecipePreview recipe={preview} onClose={() => setPreview(null)} onConfigure={() => {
          setPreview(null);
          onConfigureRecipe(preview);
        }} />
      )}
    </section>
  );
};
