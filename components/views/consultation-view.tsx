import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { ArrowRightIcon } from '@/components/ui/arrow-right-icon'
import { contactEmail } from '@/lib/site'

const services = [
  {
    number: '01',
    title: 'AI harness e sistemas com agentes',
    description:
      'Estruture o que envolve o modelo: contexto, ferramentas, avaliações, observabilidade e limites. O objetivo é sair de uma demo promissora para um sistema que a equipe consegue entender, operar e melhorar.',
    topics: ['Evals e qualidade', 'Tooling e contexto', 'Observabilidade'],
  },
  {
    number: '02',
    title: 'Plataforma e engenharia de produto',
    description:
      'Reduza o atrito entre uma ideia e sua operação. Trabalho junto ao time para encontrar gargalos de arquitetura, entrega e confiabilidade e construir caminhos práticos para resolvê-los.',
    topics: ['Arquitetura e APIs', 'Developer experience', 'Confiabilidade'],
  },
]

const engagements = [
  {
    title: 'Diagnóstico técnico',
    description:
      'Uma leitura focada do contexto, dos riscos e das decisões que estão travando o avanço. Você recebe prioridades claras e próximos passos acionáveis.',
  },
  {
    title: 'Implementação lado a lado',
    description:
      'Atuação próxima ao time para desenhar e colocar soluções em uso, compartilhando contexto e fortalecendo a capacidade interna.',
  },
  {
    title: 'Acompanhamento de engenharia',
    description:
      'Suporte contínuo para decisões técnicas, evolução da plataforma e construção de práticas que acompanham o produto.',
  },
]

const contactHref = `mailto:${contactEmail}?subject=${encodeURIComponent('Conversa sobre consultoria em engenharia')}`

const ctaClassName = [
  'group inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background',
  'transition-colors hover:bg-accent hover:text-white',
  'outline-hidden focus-visible:ring-2 focus-visible:ring-foreground/35 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
].join(' ')

function Hero() {
  return (
    <section className="grid gap-section border-b border-border pb-16 md:grid-cols-[minmax(0,1fr)_18rem] md:items-end md:pb-24">
      <div className="max-w-3xl">
        <p className="text-eyebrow uppercase text-label">
          Consultoria · FDE · Platform Engineering
        </p>
        <h1 className="mt-5 font-display text-display">
          Engenharia para levar software e IA até a produção.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-foreground/75">
          Ajudo empresas a transformar desafios técnicos em sistemas úteis,
          confiáveis e operáveis — trabalhando junto de quem constrói e usa o
          produto.
        </p>
        <Link href={contactHref} className={`${ctaClassName} mt-8`}>
          Vamos conversar
          <ArrowRightIcon />
        </Link>
      </div>
      <aside className="border-l border-border pl-5 text-sm leading-relaxed text-muted md:mb-1">
        <p className="font-display text-base text-foreground">
          Do problema real à solução em produção.
        </p>
        <p className="mt-3">
          Atuação prática, com contexto de produto, engenharia e operação na
          mesma conversa.
        </p>
      </aside>
    </section>
  )
}

function Services() {
  return (
    <section aria-labelledby="consultoria-servicos">
      <div className="grid gap-4 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-16">
        <div>
          <p className="text-eyebrow uppercase text-label">Como posso ajudar</p>
          <h2 id="consultoria-servicos" className="mt-4 font-display text-3xl">
            Engenharia aplicada ao seu contexto.
          </h2>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-muted md:pt-7">
          Entro onde há uma pergunta importante, uma entrega difícil ou uma
          oportunidade que ainda precisa de forma técnica.
        </p>
      </div>
      <ol className="mt-12 list-none border-y border-border">
        {services.map((service) => (
          <li
            key={service.number}
            className="grid gap-5 border-b border-border py-8 last:border-b-0 md:grid-cols-[4rem_minmax(0,1fr)_minmax(12rem,0.7fr)] md:gap-8 md:py-10"
          >
            <span className="font-display text-sm text-label">
              {service.number}
            </span>
            <div>
              <h3 className="font-display text-2xl font-medium">
                {service.title}
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/70">
                {service.description}
              </p>
            </div>
            <ul className="flex list-none flex-wrap content-start gap-2 md:pt-1">
              {service.topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Engagements() {
  return (
    <section className="w-full border-y border-border bg-foreground/4">
      <Container
        width="page"
        className="grid gap-10 py-16 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-16 md:py-20"
      >
        <div>
          <p className="text-eyebrow uppercase text-label">
            Formato de trabalho
          </p>
          <h2 className="mt-4 font-display text-3xl">
            Comece pelo que importa.
          </h2>
        </div>
        <ol className="grid list-none gap-8 sm:grid-cols-3">
          {engagements.map((engagement, index) => (
            <li key={engagement.title}>
              <span className="font-display text-sm text-label">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-display text-xl font-medium">
                {engagement.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {engagement.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

function Closing() {
  return (
    <section className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
      <div className="max-w-2xl">
        <p className="text-eyebrow uppercase text-label">Próximo passo</p>
        <h2 className="mt-4 font-display text-display-title sm:text-4xl">
          Qual desafio técnico está pedindo atenção agora?
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Me conte um pouco sobre o produto, o time e o que você quer tornar
          possível. A partir daí, avaliamos juntos se faz sentido trabalhar
          juntos.
        </p>
      </div>
      <div className="flex flex-col items-start gap-3 md:items-end">
        <Link href={contactHref} className={ctaClassName}>
          Falar sobre meu contexto
          <ArrowRightIcon />
        </Link>
        <a
          href={`mailto:${contactEmail}`}
          className="text-sm text-muted underline decoration-border underline-offset-4 hover:text-foreground"
        >
          {contactEmail}
        </a>
      </div>
    </section>
  )
}

export function ConsultationView() {
  return (
    <main className="flex w-full flex-col gap-section py-10 md:py-section">
      <Container width="page">
        <Hero />
      </Container>
      <Container width="page">
        <Services />
      </Container>
      <Engagements />
      <Container width="page">
        <Closing />
      </Container>
    </main>
  )
}
