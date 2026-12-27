import type { Metadata } from 'next'
import { ConsultationView } from '@/components/views/consultation-view'

export const metadata: Metadata = {
  title: 'Consultoria em Engenharia de Software e AI Harness',
  description:
    'Apoio técnico para transformar desafios de software e IA em sistemas confiáveis, operáveis e prontos para produção.',
  alternates: {
    canonical: '/consultoria',
  },
}

export default function ConsultationPage() {
  return <ConsultationView />
}
