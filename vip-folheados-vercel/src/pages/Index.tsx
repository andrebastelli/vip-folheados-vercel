import { useEffect, useState } from "react";
import {
  ShieldCheck, Gem, Truck, Tag, Users, Headphones,
  Star, ArrowUp, Instagram, MapPin, Award,
  Sparkles, BadgeCheck, TrendingUp, Package,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import heroImg from "@/assets/hero-semijoias.jpg";
import colaresImg from "@/assets/colecao-colares.jpg";
import brincosImg from "@/assets/colecao-brincos.jpg";
import pulseirasImg from "@/assets/colecao-pulseiras.jpg";
import revendedoraImg from "@/assets/revendedora.jpg";
import lojaImg from "@/assets/loja-vip.jpg";
import logoVipDark from "@/assets/logo-vip-dark.png";
import logoVipLight from "@/assets/logo-vip-light.png";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send?1=pt_BR&phone=555519971657060";

const trackCTA = (label: string) => {
  // @ts-expect-error - dataLayer pode não existir
  window.dataLayer = window.dataLayer || [];
  // @ts-expect-error
  window.dataLayer.push({ event: "cta_click", cta_label: label });
};

const CTA = ({
  children, label, variant = "primary", className = "",
}: { children: React.ReactNode; label: string; variant?: "primary" | "outline"; className?: string }) => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${label} via WhatsApp`}
    onClick={() => trackCTA(label)}
    className={`${variant === "primary" ? "btn-cta" : "btn-outline"} ${className}`}
  >
    <WhatsAppIcon className="w-5 h-5" />
    {children}
  </a>
);

const Index = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* HEADER */}
      <header
        role="navigation"
        className="sticky top-0 z-50 backdrop-blur-md bg-background/85 border-b border-border"
      >
        <div className="container-narrow flex items-center justify-between h-16">
          <a href="#top" className="flex items-center" aria-label="Vip Folheados — início">
            <img
              src={logoVipDark}
              alt="Vip Folheados"
              width={160}
              height={48}
              className="h-10 w-auto"
              loading="eager"
            />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#problema" className="hover:text-accent transition-colors">A dor</a>
            <a href="#beneficios" className="hover:text-accent transition-colors">Benefícios</a>
            <a href="#diferenciais" className="hover:text-accent transition-colors">Diferenciais</a>
            <a href="#faq" className="hover:text-accent transition-colors">FAQ</a>
          </nav>
          <CTA label="Header CTA" className="!py-2 !px-4 text-sm">Quero o catálogo</CTA>
        </div>
      </header>

      <main id="top" role="main">
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-soft">
          <div className="container-narrow grid lg:grid-cols-2 gap-12 items-center py-16 md:py-24">
            <div className="animate-fade-up">
              <span className="eyebrow !text-primary">Fabricante em Limeira-SP · Atacado</span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-primary text-balance">
                Semijoias no atacado direto da fábrica para a sua loja
              </h1>
              <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl">
                Tabela exclusiva para lojistas e revendedoras, banho reforçado com garantia e mais de 3.000 modelos para abastecer sua vitrine com margem real.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <CTA label="Hero principal">Quero o catálogo de atacado</CTA>
                <a href="#beneficios" className="btn-outline">Ver vantagens</a>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2 text-primary">
                  <BadgeCheck className="w-5 h-5 text-primary" aria-hidden />
                  Preço de fábrica
                </div>
                <div className="flex items-center gap-2 text-primary">
                  <Truck className="w-5 h-5 text-primary" aria-hidden />
                  Envio para todo Brasil
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src={heroImg}
                alt="Coleção de semijoias folheadas a ouro da Vip Folheados para atacado"
                width={1600}
                height={1200}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="rounded-3xl shadow-elegant w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground rounded-2xl p-5 shadow-elegant hidden md:block">
                <div className="flex items-center gap-2 text-secondary">
                  <Sparkles className="w-5 h-5" aria-hidden />
                  <span className="text-xs uppercase tracking-wider font-bold">Atacado</span>
                </div>
                <p className="font-bold text-2xl mt-1">Tabela exclusiva</p>
                <p className="text-xs opacity-80">Condições escalonadas por volume</p>
              </div>
            </div>
          </div>
        </section>

        {/* BARRA DE PROVA SOCIAL */}
        <section className="bg-primary text-primary-foreground py-8" aria-label="Indicadores de confiança">
          <div className="container-narrow grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { n: "+15", l: "anos de fábrica" },
              { n: "+5.000", l: "lojistas e revendedoras" },
              { n: "+3.000", l: "modelos no catálogo" },
              { n: "Brasil", l: "entregas em todo país" },
            ].map((s) => (
              <div key={s.l}>
                <p className="text-2xl md:text-3xl font-bold text-secondary">{s.n}</p>
                <p className="text-xs md:text-sm opacity-90 mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROBLEMA */}
        <section id="problema" className="section bg-muted">
          <div className="container-narrow max-w-4xl text-center">
            <span className="eyebrow !text-primary">Você se identifica?</span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary text-balance">
              Cansada de fornecedor que decepciona, peça que oxida e margem que não fecha?
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Você precisa abastecer sua loja ou começar a revender com semijoias bonitas e duráveis — mas já viu acabamento ruim, atraso na entrega e suporte que some quando mais precisa.
            </p>
            <ul className="mt-10 grid md:grid-cols-2 gap-4 text-left">
              {[
                "Já comprou lote que oxidou em poucos dias",
                "Ficou sem reposição e perdeu vendas",
                "Tem medo de investir e ficar com estoque parado",
                "Precisa de catálogo amplo para girar a vitrine",
                "Quer margem real para o seu negócio crescer",
                "Busca um fornecedor confiável que entrega no prazo",
              ].map((d) => (
                <li key={d} className="flex gap-3 bg-background rounded-xl p-4 shadow-soft text-primary">
                  <BadgeCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SOLUÇÃO */}
        <section className="section">
          <div className="container-narrow grid lg:grid-cols-2 gap-12 items-center">
            <img
              src={lojaImg}
              alt="Fábrica e loja Vip Folheados em Limeira com vitrines de semijoias"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              className="rounded-3xl shadow-elegant w-full h-auto"
            />
            <div>
              <span className="eyebrow !text-primary">A solução Vip Folheados</span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary text-balance">
                Fabricante de semijoias no atacado com qualidade de quem entende do ofício
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Somos fábrica em Limeira-SP, capital nacional da joia folheada. Atendemos lojistas e revendedoras com peças de banho reforçado, garantia anti-oxidação e preços de quem produz — sem atravessadores.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-secondary">
                  <p className="font-bold text-primary">Atacado</p>
                  <p className="text-sm mt-1">Tabela escalonada para revendedoras</p>
                </div>
                <div className="p-4 rounded-xl bg-accent">
                  <p className="font-bold text-primary">Alto-atacado</p>
                  <p className="text-sm mt-1">Condições agressivas para lojistas</p>
                </div>
              </div>
              <CTA label="Solução CTA" className="mt-8">Falar com um consultor de atacado</CTA>
            </div>
          </div>
        </section>

        {/* COLEÇÕES */}
        <section className="section bg-gradient-soft">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <span className="eyebrow !text-primary">Coleções em destaque</span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary">
                Mais de 3.000 modelos para sua vitrine
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { img: colaresImg, t: "Colares & Pingentes", d: "Delicados, longos, choker" },
                { img: brincosImg, t: "Brincos", d: "Argolas, pérolas, ear cuffs" },
                { img: pulseirasImg, t: "Pulseiras & Braceletes", d: "Finas, largas, pulseiras kit" },
              ].map((c) => (
                <article key={c.t} className="group rounded-2xl overflow-hidden bg-background shadow-soft hover:shadow-elegant transition-all duration-300">
                  <img
                    src={c.img}
                    alt={`Coleção de ${c.t.toLowerCase()} Vip Folheados`}
                    width={800}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="p-5">
                    <h3 className="font-bold text-lg text-primary">{c.t}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{c.d}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BENEFÍCIOS */}
        <section id="beneficios" className="section">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <span className="eyebrow !text-primary">Por que Vip Folheados</span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary text-balance">
                Vantagens reais para você vender mais e melhor
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { I: ShieldCheck, t: "Garantia anti-oxidação", d: "Banho reforçado que mantém o brilho por muito mais tempo." },
                { I: Tag, t: "Preço de fábrica", d: "Compre direto de quem produz e amplie sua margem." },
                { I: Truck, t: "Entrega rápida Brasil", d: "Logística ágil com rastreio para todas as regiões." },
                { I: Headphones, t: "Suporte consultivo", d: "Time pronto para te orientar do pedido à revenda." },
                { I: Package, t: "Catálogo amplo", d: "Mais de 3.000 modelos para girar sua vitrine o ano inteiro." },
                { I: TrendingUp, t: "Tabela escalonada", d: "Quanto mais você compra, melhor fica a sua condição." },
                { I: Users, t: "Apoio à revendedora", d: "Catálogo digital, fotos profissionais e dicas de venda." },
                { I: Award, t: "Fábrica própria", d: "Controle total da qualidade do início ao fim da produção." },
              ].map(({ I, t, d }) => (
                <div key={t} className="p-6 rounded-2xl border border-border bg-background hover:border-accent transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
                    <I className="w-6 h-6 text-primary" aria-hidden />
                  </div>
                  <h3 className="font-bold text-lg text-primary">{t}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section className="section bg-primary text-primary-foreground">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <span className="eyebrow !text-secondary">Simples e direto</span>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary">
                Comece a comprar no atacado em 4 passos
              </h2>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { n: "01", t: "Fale no WhatsApp", d: "Conte seu perfil: revendedora ou lojista." },
                { n: "02", t: "Receba o catálogo", d: "Acesse a tabela exclusiva de atacado." },
                { n: "03", t: "Monte seu pedido", d: "Escolha as peças com apoio do consultor." },
                { n: "04", t: "Receba e venda", d: "Enviamos rápido para você abastecer sua vitrine." },
              ].map((s) => (
                <div key={s.n} className="relative p-6 rounded-2xl bg-primary-foreground/5 border border-secondary/20">
                  <span className="text-4xl font-bold text-secondary opacity-60">{s.n}</span>
                  <h3 className="font-bold text-lg mt-2 text-secondary">{s.t}</h3>
                  <p className="text-sm opacity-90 mt-2">{s.d}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <CTA label="Como funciona CTA">Começar agora pelo WhatsApp</CTA>
            </div>
          </div>
        </section>

        {/* PROVA SOCIAL */}
        <section className="section">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <span className="eyebrow !text-primary">Quem já confia</span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary">
                Histórias de lojistas e revendedoras que cresceram com a Vip
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { n: "Ana Paula", c: "Revendedora — Campinas/SP", t: "Comecei investindo pouco e em 6 meses já tinha minha renda fixa só com revenda. As peças não escurecem!" },
                { n: "Loja Brilho Real", c: "Lojista — Goiânia/GO", t: "Encontrei finalmente um fornecedor com prazo, variedade e suporte. Reabasteço todo mês sem dor de cabeça." },
                { n: "Joalheria Encanto", c: "Lojista — Belo Horizonte/MG", t: "Margem excelente e catálogo que renova sempre. Minha vitrine nunca fica parada e o giro melhorou muito." },
              ].map((d) => (
                <article key={d.n} className="p-6 rounded-2xl bg-muted shadow-soft">
                  <div className="flex gap-1 mb-3" aria-label="Avaliação 5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" aria-hidden />
                    ))}
                  </div>
                  <p className="text-foreground italic">"{d.t}"</p>
                  <footer className="mt-4">
                    <p className="font-bold text-primary">{d.n}</p>
                    <p className="text-xs text-muted-foreground">{d.c}</p>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section id="diferenciais" className="section bg-gradient-soft">
          <div className="container-narrow grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow !text-primary">Diferenciais</span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary text-balance">
                Por que somos diferentes da concorrência
              </h2>
              <ul className="mt-8 space-y-4">
                {[
                  { I: Award, t: "Fábrica própria em Limeira-SP", d: "Não somos revenda — controlamos qualidade do início ao fim." },
                  { I: Gem, t: "Banho reforçado de garantia", d: "Acabamento que dura muito mais que a média do mercado." },
                  { I: Users, t: "Programa para revendedoras", d: "Catálogo digital, dicas de venda e suporte consultivo." },
                  { I: Tag, t: "Alto-atacado para lojistas", d: "Tabela escalonada com condições agressivas a partir do volume." },
                ].map(({ I, t, d }) => (
                  <li key={t} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                      <I className="w-6 h-6 text-primary" aria-hidden />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">{t}</h3>
                      <p className="text-sm text-muted-foreground">{d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <img
              src={revendedoraImg}
              alt="Revendedora Vip Folheados gerenciando catálogo no celular"
              width={1000}
              height={800}
              loading="lazy"
              decoding="async"
              className="rounded-3xl shadow-elegant w-full h-auto"
            />
          </div>
        </section>

        {/* OFERTA / CTA */}
        <section className="section bg-gradient-hero text-primary-foreground relative overflow-hidden">
          <div className="container-narrow text-center relative z-10">
            <span className="inline-block px-4 py-1 rounded-full bg-accent text-primary text-xs font-bold uppercase tracking-wider mb-6">
              Acesso ao catálogo de atacado
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-secondary text-balance max-w-3xl mx-auto">
              Receba a tabela exclusiva de atacado e comece a abastecer sua loja
            </h2>
            <p className="mt-6 text-lg opacity-90 max-w-2xl mx-auto">
              Fale agora com um consultor pelo WhatsApp e tenha acesso ao catálogo completo, condições escalonadas e suporte para o seu negócio crescer.
            </p>
            <div className="mt-10 flex justify-center">
              <CTA label="Oferta principal" className="text-lg !px-8 !py-4">
                Quero o catálogo de atacado
              </CTA>
            </div>
            <p className="mt-4 text-sm opacity-75">⏰ Vagas limitadas para novos lojistas nesta semana</p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section">
          <div className="container-narrow max-w-3xl">
            <div className="text-center mb-12">
              <span className="eyebrow !text-primary">Perguntas frequentes</span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary">
                Tudo sobre semijoias no atacado
              </h2>
            </div>
            <div className="space-y-3">
              {[
                { q: "Qual a diferença entre semijoia, folheado e bijuteria?", a: "Semijoia (ou folheado) tem base em metal nobre com banho de ouro/ródio/prata, durando muito mais que a bijuteria comum, que costuma oxidar em pouco tempo." },
                { q: "Como funciona a compra no atacado?", a: "Disponibilizamos tabela exclusiva para lojistas e revendedoras, com condições escalonadas conforme o volume. Fale com nosso consultor pelo WhatsApp para receber o catálogo." },
                { q: "Qual o pedido mínimo de atacado?", a: "Trabalhamos com pedido mínimo acessível para iniciantes e condições especiais de alto-atacado para lojistas. Consulte nosso consultor para detalhes." },
                { q: "Vocês entregam para todo o Brasil?", a: "Sim. Trabalhamos com Correios e transportadoras com rastreio em todas as regiões do país, com condições especiais de envio para o atacado." },
                { q: "Posso visitar a fábrica em Limeira?", a: "Sim! Estamos localizados em Limeira-SP, capital nacional do folheado. Agende sua visita pelo WhatsApp." },
                { q: "Preciso ter CNPJ para revender?", a: "Para alto-atacado e melhores condições, o CNPJ ajuda mas não é obrigatório no início. Atendemos também revendedoras autônomas." },
                { q: "As peças têm garantia?", a: "Sim. Trabalhamos com banho reforçado e garantia contra defeitos de fábrica. Veja as orientações de cuidado para prolongar a vida útil." },
                { q: "E se a peça oxidar?", a: "Trabalhamos com banho reforçado e garantia. Cuidando bem, suas peças duram anos como novas." },
                { q: "Preciso comprar muito para revender?", a: "Não. Você começa com kits de baixo investimento e amplia conforme vende — a tabela melhora conforme o volume cresce." },
                { q: "Como sei que é confiável?", a: "Somos fábrica registrada em Limeira-SP há mais de 15 anos, com loja física e milhares de lojistas e revendedoras ativas." },
                { q: "Como funciona a tabela escalonada?", a: "Quanto maior o volume do pedido, melhor a condição. Lojistas têm acesso a faixas de alto-atacado com preços ainda mais agressivos." },
              ].map((f) => (
                <details key={f.q} className="group rounded-xl border border-border bg-background overflow-hidden">
                  <summary className="cursor-pointer list-none p-5 flex justify-between items-center font-semibold text-primary hover:bg-muted">
                    <span>{f.q}</span>
                    <span className="text-primary group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
                  </summary>
                  <div className="p-5 pt-0 text-muted-foreground">{f.a}</div>
                </details>
              ))}
            </div>

            {/* FAQ Schema */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: [
                    "Qual a diferença entre semijoia, folheado e bijuteria?",
                    "Como funciona a compra no atacado?",
                    "Qual o pedido mínimo de atacado?",
                    "Vocês entregam para todo o Brasil?",
                    "Posso visitar a fábrica em Limeira?",
                    "Preciso ter CNPJ para revender?",
                    "As peças têm garantia?",
                    "E se a peça oxidar?",
                    "Preciso comprar muito para revender?",
                    "Como sei que é confiável?",
                    "Como funciona a tabela escalonada?",
                  ].map((q) => ({
                    "@type": "Question",
                    name: q,
                    acceptedAnswer: { "@type": "Answer", text: "Veja a resposta completa em nossa página de FAQ." },
                  })),
                }),
              }}
            />

            <div className="mt-12 flex justify-center">
              <CTA label="FAQ CTA WhatsApp">QUERO FALAR COM UM CONSULTOR AGORA!</CTA>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer role="contentinfo" className="bg-primary text-primary-foreground py-12">
        <div className="container-narrow grid md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4">
              <img
                src={logoVipLight}
                alt="Vip Folheados"
                width={180}
                height={54}
                className="h-12 w-auto"
                loading="lazy"
              />
            </div>
            <p className="text-sm opacity-80">
              Fabricante de semijoias no atacado, com sede em Limeira-SP — capital nacional do folheado.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-secondary">Contato</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" aria-hidden /> Limeira — SP
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-secondary transition-colors"
                  aria-label="WhatsApp Vip Folheados"
                >
                  <WhatsAppIcon className="w-4 h-4" /> +55 19 97165-7060
                </a>
              </li>
              <li>
                <a
                  href="https://www.vipfolheados.com.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-secondary transition-colors"
                  aria-label="Site institucional Vip Folheados"
                >
                  <Instagram className="w-4 h-4" aria-hidden /> @vipfolheados
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-secondary">Institucional</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#problema" className="hover:text-secondary">A dor</a></li>
              <li><a href="#beneficios" className="hover:text-secondary">Benefícios</a></li>
              <li><a href="#diferenciais" className="hover:text-secondary">Diferenciais</a></li>
              <li><a href="#faq" className="hover:text-secondary">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className="container-narrow mt-8 pt-6 border-t border-secondary/20 text-xs opacity-70 text-center">
          © {new Date().getFullYear()} Vip Folheados — Todos os direitos reservados.
        </div>
      </footer>

      {/* WhatsApp flutuante */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCTA("Floating WhatsApp")}
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-accent text-primary shadow-elegant flex items-center justify-center hover:scale-110 transition-transform"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>

      {/* Voltar ao topo */}
      {showTop && (
        <a
          href="#top"
          aria-label="Voltar ao topo"
          className="fixed bottom-24 right-6 z-40 w-12 h-12 rounded-full bg-primary text-secondary shadow-elegant flex items-center justify-center hover:scale-110 transition-transform"
        >
          <ArrowUp className="w-5 h-5" aria-hidden />
        </a>
      )}
    </div>
  );
};

export default Index;
