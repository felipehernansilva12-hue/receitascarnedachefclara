import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, ChefHat, Check, CircleCheck, Clock3, Gift, Heart, Leaf, LockKeyhole, MessageCircle, ShieldCheck, Utensils, Wallet } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import cut from '@/assets/chef-cut.webp.asset.json';
import prep from '@/assets/chef-prep.webp.asset.json';
import cook from '@/assets/chef-cook.webp.asset.json';
import hero from '@/assets/chef-hero.webp.asset.json';
import butcher from '@/assets/chef-butcher.webp.asset.json';
import sauces from '@/assets/chef-sauces.webp.asset.json';
import vegetables from '@/assets/chef-vegetables.webp.asset.json';
import foodBeef from '@/assets/chef-food-beef.webp.asset.json';
import foodShank from '@/assets/chef-food-shank.webp.asset.json';
import foodGround from '@/assets/chef-food-ground.webp.asset.json';
import foodChicken from '@/assets/chef-food-chicken.webp.asset.json';
import foodPork from '@/assets/chef-food-pork.webp.asset.json';
import pageBeef from '@/assets/chef-page-beef.webp.asset.json';
import pageShoulder from '@/assets/chef-page-shoulder.webp.asset.json';
import pageShank from '@/assets/chef-page-shank.webp.asset.json';
import pageBrisket from '@/assets/chef-page-brisket.webp.asset.json';
import pageMeatballs from '@/assets/chef-page-meatballs.webp.asset.json';
import pageChicken from '@/assets/chef-page-chicken.webp.asset.json';
import pagePork from '@/assets/chef-page-pork.webp.asset.json';
import pageRibs from '@/assets/chef-page-ribs.webp.asset.json';
import pageMeasures from '@/assets/chef-page-measures.webp.asset.json';
import pageMethod from '@/assets/chef-page-method.webp.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Chef Clara Mendes | +100 Receitas com Carnes Baratas' },
    { name: 'description', content: 'Transforme cortes econômicos em refeições macias e suculentas. Livro digital com 100 receitas e 3 materiais extras por R$ 19,90.' },
    { property: 'og:title', content: '+100 Receitas com Carnes Baratas — Chef Clara Mendes' },
    { property: 'og:description', content: 'Mais sabor na sua mesa, menos peso no seu bolso. Conheça o livro digital e os 3 extras inclusos.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Home,
});
const checkoutUrl = 'https://pay.wiapy.com/2AJhOlwqVSo';
const pages = [
  ['Acém na pressão', pageBeef], ['Paleta assada', pageShoulder], ['Músculo com legumes', pageShank], ['Peito bovino desfiado', pageBrisket], ['Almôndegas ao molho', pageMeatballs], ['Sobrecoxa dourada', pageChicken], ['Lombo suíno', pagePork], ['Costelinha acebolada', pageRibs], ['Ingredientes e medidas', pageMeasures], ['Modo de preparo', pageMethod],
] as const;
const categories = [
  { title: 'Acém e Paleta', count: 20, image: foodBeef, text: 'Maciez que surpreende em cada garfada.' },
  { title: 'Músculo e Peito Bovino', count: 20, image: foodShank, text: 'O sabor do cozimento feito com carinho.' },
  { title: 'Carne Moída', count: 20, image: foodGround, text: 'Praticidade que vai muito além do básico.' },
  { title: 'Frango e Sobrecoxa', count: 25, image: foodChicken, text: 'Douradinhos, suculentos e cheios de sabor.' },
  { title: 'Carne Suína', count: 15, image: foodPork, text: 'Novos favoritos para a mesa da família.' },
];
const extras = [
  { title: 'Cola do Açougue', image: butcher, text: 'Um guia prático para escolher os cortes certos e comprar com mais confiança.' },
  { title: '15 Molhos Caseiros', image: sauces, text: 'Aquele toque especial que transforma uma receita simples em uma refeição inesquecível.' },
  { title: 'Mapa da Geladeira', image: vegetables, text: 'Top 15 verduras: saiba como organizar e aproveitar melhor os acompanhamentos.' },
];
const faqs = [
  ['Como vou receber meu livro?', 'Após a confirmação do pagamento, você recebe o livro e os 3 materiais extras em PDF pelo WhatsApp e por e-mail.'],
  ['Preciso instalar algum aplicativo?', 'Não! O material é em PDF e pode ser aberto no celular, tablet ou computador, sem um aplicativo especial.'],
  ['O pagamento é único ou tem mensalidade?', 'É um pagamento único de R$ 19,90. Não há mensalidade nem cobrança recorrente.'],
  ['Posso consultar as receitas sempre?', 'Sim. Depois de receber e salvar os PDFs, você pode consultar as receitas sempre que quiser.'],
  ['Vou receber um livro físico?', 'Não. Este é um livro digital em PDF. Os mockups ilustram a apresentação do material; não há envio de livro impresso.'],
  ['E se eu não gostar do material?', 'A oferta prevê uma garantia de 7 dias a partir da compra. Você poderá solicitar o reembolso dentro desse prazo.'],
];
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55 }}>{children}</motion.div>;
}
function Eyebrow({ children }: { children: ReactNode }) { return <p className="eyebrow">{children}</p>; }
function Home() {
  const [playing, setPlaying] = useState(false);
  const vitrine = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const dragging = useRef(false);
  const pointerX = useRef(0);
  const reducedMotion = useRef(false);
  const [sticky, setSticky] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => { reducedMotion.current = preference.matches; if (preference.matches) position.current = 0; setPlaying(!preference.matches); };
    updateMotion();
    preference.addEventListener('change', updateMotion);
    const scroll = () => setSticky(window.scrollY > 450);
    scroll(); window.addEventListener('scroll', scroll, { passive: true });
    return () => { window.removeEventListener('scroll', scroll); preference.removeEventListener('change', updateMotion); };
  }, []);
  useEffect(() => {
    const element = vitrine.current;
    if (!element) return;
    let frame = 0;
    let previous = 0;
    const animate = (time: number) => {
      const width = element.firstElementChild?.firstElementChild?.getBoundingClientRect().width ?? 0;
      if (width > 0) {
        if (playing && !dragging.current && !document.hidden && previous) {
          position.current += Math.min(time - previous, 50) * .042;
        }
        if (!reducedMotion.current) {
          position.current = width + ((position.current - width) % width + width) % width;
        } else {
          position.current = Math.max(0, Math.min(position.current, element.scrollWidth - element.clientWidth));
        }
        element.scrollLeft = position.current;
      }
      previous = time;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  const cta = (label = 'QUERO MINHAS 100 RECEITAS', className = '') => <a href={checkoutUrl} className={`gold-button ${className}`}>{label}<ArrowRight size={19} /></a>;
  return <main>
    <section className="hero-section">
      <div className="hero-top-strip">Receba agora no WhatsApp <b>•</b> Pagamento único no Pix <b>•</b> Garantia de 7 dias.</div>
      <header className="site-header wrap">
        <a href="#inicio" className="brand" aria-label="Chef Clara Mendes — início"><ChefHat size={31} strokeWidth={1.4} /><span>Chef Clara <i>Mendes</i><small>RECEITAS FEITAS PARA A VIDA REAL</small></span></a>
        <nav aria-label="Navegação principal"><a href="#livro">Conheça o livro</a><a href="#extras">Materiais extras</a><a href={checkoutUrl} className="header-offer">VER A OFERTA COMPLETA <ArrowRight size={14} /></a></nav>
      </header>
      <div className="hero-grid wrap" id="inicio">
        <Reveal className="hero-copy">
          <div className="hero-pill"><span /> MAIS SABOR. MENOS GASTO.</div>
          <h1>+100 Receitas para Transformar <em>Carnes Baratas</em> em Pratos Macios e Suculentos</h1>
          <p className="hero-subtitle">Aprenda a preparar cada tipo de carne do jeito certo, com receitas simples de acém, paleta, músculo, carne moída e muito mais. Descubra como deixar cortes econômicos macios, saborosos e suculentos sem precisar comprar carnes caras.</p>
          <div className="hero-features"><span><CircleCheck /> Receitas fáceis</span><span><CircleCheck /> Cortes econômicos</span><span><CircleCheck /> Passo a passo</span></div>
          {cta()}
          <div className="hero-price">Livro + 3 extras por apenas <strong>R$ 19,90</strong><span>Pagamento único</span></div>
          <div className="trust-row"><span><Wallet /> Pix e cartão</span><span><MessageCircle /> Entrega digital</span><span><ShieldCheck /> 7 dias de garantia</span></div>
        </Reveal>
        <Reveal className="hero-visual">
          <div className="visual-orbit" /><img src={hero.url} width={1536} height={1024} fetchPriority="high" alt="Livro +100 Receitas com Carnes Baratas da Chef Clara Mendes, páginas abertas e três extras recriados" />
          <span className="mockup-badge badge-top"><BookOpen size={16} /> PDF • Abre com 1 toque</span>
          <span className="mockup-badge badge-bottom"><Gift size={17} /> +3 Extras Inclusos</span>
          <div className="visual-caption"><span /> O próximo prato favorito da sua família está aqui.</div>
        </Reveal>
      </div>
      <div className="hero-bottom"><span><Utensils size={17} /> COMIDA DE VERDADE</span><b>•</b><span><Heart size={17} /> SABOR DE CASA</span><b>•</b><span><Leaf size={17} /> INGREDIENTES ACESSÍVEIS</span></div>
    </section>

    <section className="inside-section section-space" id="livro">
      <Reveal className="section-heading"><Eyebrow>UM GOSTINHO DO QUE TE ESPERA</Eyebrow><h2>Abra o livro. <em>Imagine o sabor.</em></h2><p>Receitas bem explicadas, ingredientes do dia a dia e fotos que dão vontade de ir pra cozinha.</p></Reveal>
      <div ref={vitrine} className="page-vitrine" role="region" aria-label="Páginas do livro" tabIndex={0}
        onPointerDown={event => {
          if (event.button !== 0) return;
          dragging.current = true;
          pointerX.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.classList.add('is-dragging');
        }}
        onPointerMove={event => {
          if (!dragging.current) return;
          position.current += pointerX.current - event.clientX;
          pointerX.current = event.clientX;
        }}
        onPointerUp={event => {
          dragging.current = false;
          event.currentTarget.classList.remove('is-dragging');
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={event => { dragging.current = false; event.currentTarget.classList.remove('is-dragging'); }}
        onLostPointerCapture={event => { dragging.current = false; event.currentTarget.classList.remove('is-dragging'); }}
        onKeyDown={event => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          setPlaying(false);
          position.current += event.key === 'ArrowRight' ? 260 : -260;
        }}>
        <div className="page-track">{[0, 1, 2].map(copy => <div className="page-group" key={copy} aria-hidden={copy !== 0}>{pages.map(([name, image], index) => <figure key={name} className="recipe-page"><img src={image.url} width={1024} height={1536} loading="lazy" draggable={false} alt={copy === 0 ? `Página demonstrativa: ${name}` : ''} /><figcaption><span>{String(index + 1).padStart(2, '0')}</span>{name}</figcaption></figure>)}</div>)}</div>
      </div>
      <div className="vitrine-note"><span><BookOpen size={15} /> Arraste para explorar as páginas</span>{ready && <button type="button" onClick={() => setPlaying(p => !p)}>{playing ? 'Parar movimento' : 'Ativar movimento'}</button>}</div>
      <p className="sample-note">Imagens e receitas ilustrativas recriadas para esta apresentação.</p>
    </section>

    <section className="method-section section-space">
      <div className="wrap"><Reveal className="section-heading"><Eyebrow>NÃO É A CARNE CARA. É O JEITO DE PREPARAR.</Eyebrow><h2>O segredo está em combinar <em>3 coisas:</em></h2></Reveal>
      <div className="method-grid">{[
        { title: '1. O corte certo', text: 'Conhecer a carne e escolher um corte adequado para o prato que você deseja preparar.', image: cut, alt: 'Cortes econômicos de carne bovina organizados com cebola e ervas' },
        { title: '2. O preparo certo', text: 'Usar os ingredientes e a técnica de preparo adequados para cada tipo de carne.', image: prep, alt: 'Carne temperada com alho, cebola e temperos naturais' },
        { title: '3. O cozimento certo', text: 'Respeitar o tempo e o ponto de cozimento necessários para conseguir uma carne macia e saborosa.', image: cook, alt: 'Carne cozida, macia e suculenta com molho em uma panela' },
      ].map(({title, text, image, alt}, i) => <Reveal key={title} className="method-card"><div className="method-photo"><img src={image.url} width={1472} height={1104} loading="lazy" alt={alt} /><span className="step-number" aria-hidden="true">0{i + 1}</span></div><div className="method-copy"><h3>{title}</h3><p>{text}</p></div></Reveal>)}</div>
      <Reveal className="method-product"><BookOpen size={30} /><h2>E é exatamente isso que você encontra <em>nas nossas receitas!</em></h2><p>Em vez de ficar procurando receitas aleatórias e tentando descobrir sozinho como preparar cada carne, você terá mais de 100 opções organizadas por tipo de corte, com ingredientes, medidas e instruções passo a passo.</p><a href="#conteudo" className="method-product-link">Conheça as receitas por tipo de corte <ArrowRight size={18} /></a></Reveal></div>
    </section>

    <section className="benefits-section section-space"><div className="wrap benefits-layout"><Reveal className="benefits-intro"><Eyebrow>DO SEU JEITO. NO SEU DIA A DIA.</Eyebrow><h2>Mais carinho na mesa.<br /><em>Mais leveza no bolso.</em></h2><p>Do corte ao cozimento, tenha um caminho claro para variar as refeições, ganhar confiança e economizar no dia a dia.</p><a href="#conteudo" className="text-link">Veja tudo o que vem no livro <ArrowRight size={18} /></a></Reveal><div className="benefit-grid">{[
      [Wallet, 'Economize sem abrir mão do sabor', 'Aproveite cortes acessíveis em receitas que surpreendem.'],
      [Utensils, 'Saia da rotina com facilidade', 'Um repertório novo para variar as refeições da semana.'],
      [Clock3, 'Cozinhe com mais confiança', 'Ingredientes, medidas e preparo explicados passo a passo.'],
      [Heart, 'Faça a família pedir bis', 'Comida caseira, suculenta e com aquele sabor de cuidado.'],
    ].map(([Icon, title, text]) => { const I = Icon as typeof Wallet; return <Reveal key={String(title)} className="benefit-card"><I size={23} strokeWidth={1.5} /><h3>{String(title)}</h3><p>{String(text)}</p></Reveal>; })}</div></div></section>

    <section className="categories-section section-space" id="conteudo"><div className="wrap"><Reveal className="section-heading"><Eyebrow>UM LIVRO. MUITAS POSSIBILIDADES.</Eyebrow><h2>Qual vai ser o <em>prato de hoje?</em></h2><p>100 receitas organizadas por corte. Encontre o que você tem em casa e comece.</p></Reveal><div className="category-grid">{categories.map(category => <Reveal key={category.title} className="category-card"><div className="category-photo"><img src={category.image.url} width={1472} height={1104} loading="lazy" alt={`Prato caseiro da categoria ${category.title}`} /><span>{category.count} RECEITAS</span></div><div className="category-copy"><h3>{category.title}</h3><p>{category.text}</p></div></Reveal>)}</div><div className="category-summary"><BookOpen size={20} /><span>Ingredientes acessíveis. Preparo explicado. <strong>Sabor em todas as páginas.</strong></span></div></div></section>

    <section className="extras-section section-space" id="extras"><div className="wrap"><Reveal className="section-heading"><Eyebrow>A SUA COZINHA AINDA MAIS COMPLETA</Eyebrow><h2>E ainda, você recebe<br /><em>3 materiais extras!</em></h2><p>Mais do que receitas: uma coleção para te acompanhar antes, durante e depois do preparo.</p></Reveal><div className="extras-grid">{extras.map((extra, i) => <Reveal className="extra-card" key={extra.title}><span className="included"><Gift size={13} /> INCLUSO NO SEU LIVRO</span><div className="extra-image"><img src={extra.image.url} width={1024} height={1536} loading="lazy" alt={`Capa recriada do material extra ${extra.title}`} /></div><span className="extra-number">EXTRA 0{i + 1}</span><h3>{extra.title}</h3><p>{extra.text}</p></Reveal>)}</div><div className="extras-bottom"><Check size={17} /> Os 3 materiais já estão inclusos. Sem custo adicional.</div></div></section>

    <section className="social-section section-space"><div className="wrap"><Reveal className="section-heading"><Eyebrow>DA COZINHA PARA A VIDA REAL</Eyebrow><h2>Quem cozinha, <em>conta.</em></h2><p>Este espaço é reservado às experiências reais de quem recebeu o material.</p></Reveal><div className="social-grid">{[1, 2, 3].map(n => <div className="social-placeholder" key={n}><MessageCircle size={24} strokeWidth={1.3} /><span>Seu próximo relato real aqui</span><p>Substituir por print real de cliente antes de publicar.</p></div>)}</div></div></section>

    <section className="offer-section section-space" id="oferta"><div className="wrap offer-layout"><Reveal className="offer-intro"><Eyebrow>BOA COMIDA NÃO PRECISA CUSTAR CARO</Eyebrow><h2>Seu próximo prato<br />delicioso começa<br /><em>com uma boa escolha.</em></h2><p>Leve a coleção completa para sua cozinha<br /> e descubra o que os cortes simples podem fazer.</p><img src={hero.url} width={1536} height={1024} loading="lazy" alt="Coleção digital completa Chef Clara Mendes" /></Reveal><Reveal className="offer-card"><div className="offer-card-top"><ChefHat size={26} /><span>A COLEÇÃO COMPLETA</span></div><h3>+100 Receitas com<br />Carnes Baratas</h3><p className="offer-sub">Macias e Suculentas para Fazer em Casa</p><div className="offer-checklist"><h4>AO GARANTIR SEU ACESSO, VOCÊ RECEBE:</h4><ul>
<li><Check /><div><strong>+100 Receitas com Carnes Baratas</strong><span>Receitas organizadas por tipo de carne, com ingredientes, medidas e preparo passo a passo.</span></div></li>
<li><Gift /><div><strong>BÔNUS 01 — Cola do Açougue</strong><span>Dicas práticas para escolher melhor seus cortes e comprar com mais confiança.</span></div></li>
<li><Gift /><div><strong>BÔNUS 02 — 15 Molhos Caseiros</strong><span>Mais sabor e variedade para acompanhar suas receitas e transformar cada refeição.</span></div></li>
<li><Gift /><div><strong>BÔNUS 03 — Mapa da Geladeira</strong><span>15 verduras e acompanhamentos para montar refeições mais variadas.</span></div></li>
<li><Check /><div><strong>ACESSO DIGITAL</strong><span>Consulte suas receitas pelo celular, tablet ou computador.</span></div></li>
<li><ShieldCheck /><div><strong>7 DIAS DE GARANTIA</strong><span>Você tem 7 dias para avaliar sua compra com tranquilidade.</span></div></li>
</ul></div><div className="price-label">TUDO ISSO POR APENAS</div><div className="big-price"><span>R$</span>19<small>,90</small></div><p className="payment-note">Pagamento único. Sem mensalidades.</p>{cta('QUERO AS 100 RECEITAS + 3 EXTRAS')}<div className="offer-trust"><LockKeyhole size={13} /> Compra segura <span>•</span><ShieldCheck size={14} /> Garantia de 7 dias</div></Reveal></div></section>

    <section className="faq-section section-space"><div className="wrap faq-layout"><Reveal className="guarantee"><div className="guarantee-seal"><ShieldCheck size={38} strokeWidth={1.4} /><strong>7 DIAS</strong><span>DE GARANTIA</span></div><Eyebrow>PODE ESCOLHER COM TRANQUILIDADE</Eyebrow><h2>Seu sabor favorito.<br /><em>Sem preocupação.</em></h2><p>Você tem 7 dias para conhecer o material. Se não for para você, solicite o reembolso dentro desse prazo.</p></Reveal><Reveal className="faq-content"><Eyebrow>TUDO EXPLICADINHO</Eyebrow><h2>Ficou alguma dúvida?</h2><Accordion type="single" collapsible>{faqs.map(([question, answer], i) => <AccordionItem value={`faq-${i}`} key={question}><AccordionTrigger>{question}</AccordionTrigger><AccordionContent>{answer}</AccordionContent></AccordionItem>)}</Accordion></Reveal></div></section>
    <footer className="site-footer"><div className="wrap"><div className="brand"><ChefHat size={26} strokeWidth={1.4} /><span>Chef Clara <i>Mendes</i><small>MAIS SABOR NA SUA MESA.</small></span></div><p>© {2026} Chef Clara Mendes. Todos os direitos reservados.<br /><span>Produto digital. As imagens são representações ilustrativas do material.</span></p><a href="#inicio">Voltar ao início ↑</a></div></footer>
    {sticky && <motion.div className="mobile-buy" initial={{ y: 100 }} animate={{ y: 0 }} transition={{ type: 'spring', damping: 24 }}><div><small>LIVRO + 3 EXTRAS</small><strong>R$ 19,90</strong></div>{cta('QUERO LIBERAR MEU ACESSO')}</motion.div>}

  </main>;
}
