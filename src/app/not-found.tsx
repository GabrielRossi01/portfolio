import type { Metadata } from 'next';
import NotFoundContent from '@/components/not-found/NotFoundContent';

export const metadata: Metadata = {
  title: '404 · Página não encontrada',
};

export default function NotFound() {
  return <NotFoundContent />;
}
