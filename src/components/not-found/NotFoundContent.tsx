'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import type { Language } from '@/lib/i18n';
import BlueprintNotFound, { type BlueprintNotFoundCopy } from './BlueprintNotFound';

/* O idioma do site fica no localStorage, então só o navegador sabe qual é.
   O servidor desenha em português (idioma padrão) e troca depois, se preciso. */

const SITE = 'ROSSIDEV.VERCEL.APP';

const COPY: Record<Language, BlueprintNotFoundCopy> = {
  'pt-BR': {
    sheet: 'FOLHA 404',
    site: SITE,
    title: 'Esta página não está na planta.',
    body: 'Ela foi movida, renomeada ou nunca foi construída. O resto do site continua onde eu deixei.',
    cta: 'VOLTAR PARA O INÍCIO →',
    width: 'LARGURA: DESCONHECIDA',
    height: 'ALTURA: N/D',
    missing: 'PEÇA FALTANDO · PÁGINA NÃO ENCONTRADA',
    block: {
      drawing: ['DESENHO', 'PÁGINA NÃO ENCONTRADA'],
      status: ['STATUS', '404'],
      drawnBy: ['DESENHADO POR', 'G. ROSSI'],
    },
  },
  en: {
    sheet: 'SHEET 404',
    site: SITE,
    title: 'This page isn’t on the plans.',
    body: 'It was moved, renamed or never built. The rest of the site is right where I left it.',
    cta: 'RETURN TO HOME →',
    width: 'WIDTH: UNKNOWN',
    height: 'HEIGHT: N/A',
    missing: 'MISSING PIECE · PAGE NOT FOUND',
    block: {
      drawing: ['DRAWING', 'PAGE NOT FOUND'],
      status: ['STATUS', '404'],
      drawnBy: ['DRAWN BY', 'G. ROSSI'],
    },
  },
  es: {
    sheet: 'HOJA 404',
    site: SITE,
    title: 'Esta página no está en el plano.',
    body: 'Fue movida, renombrada o nunca se construyó. El resto del sitio sigue donde lo dejé.',
    cta: 'VOLVER AL INICIO →',
    width: 'ANCHO: DESCONOCIDO',
    height: 'ALTO: N/D',
    missing: 'PIEZA FALTANTE · PÁGINA NO ENCONTRADA',
    block: {
      drawing: ['DIBUJO', 'PÁGINA NO ENCONTRADA'],
      status: ['ESTADO', '404'],
      drawnBy: ['DIBUJADO POR', 'G. ROSSI'],
    },
  },
};

export default function NotFoundContent() {
  const { language } = useLanguage();
  return <BlueprintNotFound copy={COPY[language]} />;
}
