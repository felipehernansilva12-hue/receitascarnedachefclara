import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, ChefHat, Check, CircleCheck, Clock3, Download, Gift, Heart, Leaf, LockKeyhole, MessageCircle, Pause, Play, ShieldCheck, Sparkles, Utensils, Wallet } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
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
  ['Como vou receber meu livro?', 'Após a confirmação do pagamento, você recebe o livro e os 3 materiais extras em PDF pelo WhatsApp e por e-mail. O pagamento e a entrega ainda não estão conectados nesta demonstração.'],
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
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const scroll = () => setSticky(window.scrollY > 450);
    scroll(); window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, []);
  const cta = (label = 'QUERO RECEBER MEU LIVRO', className = '') => <button type="button" className={`gold-button ${className}`} onClick={() => setPurchaseOpen(true)}>{label}<ArrowRight size={19} /></button>;
  return <main>
    <section className="hero-section">
      <header className="site-header wrap">
        <a href="#inicio" className="brand" aria-label="Chef Clara Mendes — início"><ChefHat size={31} strokeWidth={1.4} /><span>Chef Clara <i>Mendes</i><small>RECEITAS FEITAS PARA A VIDA REAL</small></span></a>
        <nav aria-label="Navegação principal"><a href="#livro">Conheça o livro</a><a href="#extras">Materiais extras</a><a href="#oferta" className="header-offer">QUERO MEU LIVRO <ArrowRight size={14} /></a></nav>
      </header>
      <div className="hero-grid wrap" id="inicio">
        <Reveal className="hero-copy">
          <div className="hero-pill"><span /> MAIS SABOR. MENOS GASTO.</div>
          <h1>Pare de gastar com <em>carne cara</em><br />para comer bem!</h1>
          <p className="hero-subtitle">+100 Receitas com Carnes Baratas,<br className="desktop-break" /> Macias e Suculentas para Fazer em Casa</p>
          <p className="hero-description">Transforme cortes simples em pratos de dar água na boca.<br className="desktop-break" /> Sem complicação, sem ingredientes caros e com muito sabor.</p>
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
      <div className={`page-vitrine ${playing ? 'is-playing' : ''}`} onTouchStart={() => setPlaying(false)}>
        <div className="page-track">{[0, 1].map(copy => <div className="page-group" key={copy} aria-hidden={copy === 1}>{pages.map(([name, image], index) => <figure key={name} className="recipe-page"><img src={image.url} width={1024} height={1536} loading="lazy" alt={copy === 0 ? `Página demonstrativa: ${name}` : ''} /><figcaption><span>{String(index + 1).padStart(2, '0')}</span>{name}</figcaption></figure>)}</div>)}</div>
      </div>
      <div className="vitrine-note"><span><BookOpen size={15} /> Páginas demonstrativas do material</span>{ready && <button type="button" onClick={() => setPlaying(p => !p)}>{playing ? <Pause size={14} /> : <Play size={14} />}{playing ? 'Pausar vitrine' : 'Reproduzir vitrine'}</button>}</div>
      <p className="sample-note">Imagens e receitas ilustrativas recriadas para esta apresentação.</p>
    </section>

    <section className="method-section section-space">
      <div className="wrap"><Reveal className="section-heading"><Eyebrow>NÃO É A CARNE CARA. É O JEITO DE PREPARAR.</Eyebrow><h2>O segredo da maciez<br />está em <em>4 passos simples.</em></h2><p>Pequenos cuidados que fazem uma grande diferença no seu prato.</p></Reveal>
      <div className="method-grid">{[
        ['Escolha do corte', 'Aprenda a escolher o corte certo para cada receita, sem pagar mais por isso.'],
        ['Preparo e tempero', 'Valorize o sabor com temperos simples e um preparo sem complicação.'],
        ['Corte contra as fibras', 'Um detalhe fácil que ajuda a deixar a carne mais macia a cada mordida.'],
        ['Tempo e cozimento', 'Use o método e o tempo certos para chegar à textura que você procura.'],
      ].map(([title, text], i) => <Reveal key={title} className="method-card"><span className="step-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></Reveal>)}</div>
      <div className="method-footer"><Sparkles size={18} /><span>Você não precisa ser chef. Só precisa do caminho certo.</span></div></div>
    </section>

    <section className="benefits-section section-space"><div className="wrap benefits-layout"><Reveal className="benefits-intro"><Eyebrow>DO SEU JEITO. NO SEU DIA A DIA.</Eyebrow><h2>Mais carinho na mesa.<br /><em>Mais leveza no bolso.</em></h2><p>Para quem quer cozinhar bem de verdade,<br /> sem transformar a cozinha em um desafio.</p><a href="#conteudo" className="text-link">Veja tudo o que vem no livro <ArrowRight size={18} /></a></Reveal><div className="benefit-grid">{[
      [Wallet, 'Economize sem abrir mão do sabor', 'Aproveite cortes acessíveis em receitas que surpreendem.'],
      [Utensils, 'Saia da rotina com facilidade', 'Um repertório novo para variar as refeições da semana.'],
      [Clock3, 'Cozinhe com mais confiança', 'Ingredientes, medidas e preparo explicados passo a passo.'],
      [Heart, 'Faça a família pedir bis', 'Comida caseira, suculenta e com aquele sabor de cuidado.'],
    ].map(([Icon, title, text]) => { const I = Icon as typeof Wallet; return <Reveal key={String(title)} className="benefit-card"><I size={23} strokeWidth={1.5} /><h3>{String(title)}</h3><p>{String(text)}</p></Reveal>; })}</div></div></section>

    <section className="categories-section section-space" id="conteudo"><div className="wrap"><Reveal className="section-heading"><Eyebrow>UM LIVRO. MUITAS POSSIBILIDADES.</Eyebrow><h2>Qual vai ser o <em>prato de hoje?</em></h2><p>100 receitas organizadas por corte. Encontre o que você tem em casa e comece.</p></Reveal><div className="category-grid">{categories.map(category => <Reveal key={category.title} className="category-card"><div className="category-photo"><img src={category.image.url} width={1472} height={1104} loading="lazy" alt={`Prato caseiro da categoria ${category.title}`} /><span>{category.count} RECEITAS</span></div><div className="category-copy"><h3>{category.title}</h3><p>{category.text}</p></div></Reveal>)}</div><div className="category-summary"><BookOpen size={20} /><span>Ingredientes acessíveis. Preparo explicado. <strong>Sabor em todas as páginas.</strong></span></div></div></section>

    <section className="extras-section section-space" id="extras"><div className="wrap"><Reveal className="section-heading"><Eyebrow>A SUA COZINHA AINDA MAIS COMPLETA</Eyebrow><h2>E ainda, você recebe<br /><em>3 materiais extras!</em></h2><p>Mais do que receitas: uma coleção para te acompanhar antes, durante e depois do preparo.</p></Reveal><div className="extras-grid">{extras.map((extra, i) => <Reveal className="extra-card" key={extra.title}><span className="included"><Gift size={13} /> INCLUSO NO SEU LIVRO</span><div className="extra-image"><img src={extra.image.url} width={1024} height={1536} loading="lazy" alt={`Capa recriada do material extra ${extra.title}`} /></div><span className="extra-number">EXTRA 0{i + 1}</span><h3>{extra.title}</h3><p>{extra.text}</p></Reveal>)}</div><div className="extras-bottom"><Check size={17} /> Os 3 materiais já estão inclusos. Sem custo adicional.</div></div></section>

    <section className="social-section section-space"><div className="wrap"><Reveal className="section-heading"><Eyebrow>DA COZINHA PARA A VIDA REAL</Eyebrow><h2>Quem cozinha, <em>conta.</em></h2><p>Este espaço é reservado às experiências reais de quem recebeu o material.</p></Reveal><div className="social-grid">{[1, 2, 3].map(n => <div className="social-placeholder" key={n}><MessageCircle size={24} strokeWidth={1.3} /><span>Seu próximo relato real aqui</span><p>Substituir por print real de cliente antes de publicar.</p></div>)}</div></div></section>

    <section className="offer-section section-space" id="oferta"><div className="wrap offer-layout"><Reveal className="offer-intro"><Eyebrow>BOA COMIDA NÃO PRECISA CUSTAR CARO</Eyebrow><h2>Seu próximo prato<br />delicioso começa<br /><em>com uma boa escolha.</em></h2><p>Leve a coleção completa para sua cozinha<br /> e descubra o que os cortes simples podem fazer.</p><img src={hero.url} width={1536} height={1024} loading="lazy" alt="Coleção digital completa Chef Clara Mendes" /></Reveal><Reveal className="offer-card"><div className="offer-card-top"><ChefHat size={26} /><span>A COLEÇÃO COMPLETA</span></div><h3>+100 Receitas com<br />Carnes Baratas</h3><p className="offer-sub">Macias e Suculentas para Fazer em Casa</p><ul><li><Check /> Livro digital com 100 receitas</li><li><Check /> Cola do Açougue</li><li><Check /> 15 Molhos Caseiros</li><li><Check /> Mapa da Geladeira — Top 15 Verduras</li><li><Check /> Acesso no celular, tablet ou computador</li></ul><div className="price-label">TUDO ISSO POR APENAS</div><div className="big-price"><span>R$</span>19<small>,90</small></div><p className="payment-note">Pagamento único. Sem mensalidades.</p>{cta('QUERO GARANTIR MEU ACESSO')}<div className="offer-trust"><LockKeyhole size={13} /> Compra segura <span>•</span><ShieldCheck size={14} /> Garantia de 7 dias</div><p className="demo-note">Demonstração: pagamento e entrega ainda não conectados.</p></Reveal></div></section>

    <section className="faq-section section-space"><div className="wrap faq-layout"><Reveal className="guarantee"><div className="guarantee-seal"><ShieldCheck size={38} strokeWidth={1.4} /><strong>7 DIAS</strong><span>DE GARANTIA</span></div><Eyebrow>PODE ESCOLHER COM TRANQUILIDADE</Eyebrow><h2>Seu sabor favorito.<br /><em>Sem preocupação.</em></h2><p>Você tem 7 dias para conhecer o material. Se não for para você, solicite o reembolso dentro desse prazo.</p></Reveal><Reveal className="faq-content"><Eyebrow>TUDO EXPLICADINHO</Eyebrow><h2>Ficou alguma dúvida?</h2><Accordion type="single" collapsible>{faqs.map(([question, answer], i) => <AccordionItem value={`faq-${i}`} key={question}><AccordionTrigger>{question}</AccordionTrigger><AccordionContent>{answer}</AccordionContent></AccordionItem>)}</Accordion></Reveal></div></section>
    <footer className="site-footer"><div className="wrap"><div className="brand"><ChefHat size={26} strokeWidth={1.4} /><span>Chef Clara <i>Mendes</i><small>MAIS SABOR NA SUA MESA.</small></span></div><p>© {2026} Chef Clara Mendes. Todos os direitos reservados.<br /><span>Produto digital. As imagens são representações ilustrativas do material.</span></p><a href="#inicio">Voltar ao início ↑</a></div></footer>
    {sticky && <motion.div className="mobile-buy" initial={{ y: 100 }} animate={{ y: 0 }} transition={{ type: 'spring', damping: 24 }}><div><small>LIVRO + 3 EXTRAS</small><strong>R$ 19,90</strong></div>{cta('QUERO RECEBER')}</motion.div>}
    <Dialog open={purchaseOpen} onOpenChange={setPurchaseOpen}><DialogContent className="purchase-dialog"><Gift className="text-primary" size={30} /><DialogTitle>Seu livro está quase na sua cozinha!</DialogTitle><DialogDescription>Esta é uma demonstração da página. O link de pagamento ainda não foi conectado, por isso nenhuma compra ou entrega será realizada aqui.</DialogDescription><div className="dialog-product"><BookOpen size={22} /><span>Livro + 3 materiais extras<strong>R$ 19,90 • pagamento único</strong></span></div><button type="button" className="gold-button" onClick={() => setPurchaseOpen(false)}>CONTINUAR CONHECENDO <ArrowRight size={18} /></button></DialogContent></Dialog>
  </main>;
}
