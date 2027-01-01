import { createFileRoute, Link } from '@tanstack/react-router';
export const Route = createFileRoute('/privacidade')({
  head: () => ({ meta: [
    { title: 'Privacidade | Chef Clara Mendes' },
    { name: 'description', content: 'Como controlar a medição de visitas e publicidade neste site.' },
    { property: 'og:title', content: 'Privacidade | Chef Clara Mendes' },
    { property: 'og:description', content: 'Escolhas de cookies, medição de visitas e publicidade.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }), component: Privacy,
});
function Privacy() {
  return <main className="wrap privacy-page"><h1>Privacidade e publicidade</h1>
    <p>Este site utiliza o Pixel da Meta (1468018694771221) para informar visualizações de página e medir publicidade. Quando permitido, o navegador carrega o código da Meta e envia o evento PageView, que pode incluir o endereço da página, informações do navegador e identificadores de cookies. Não enviamos campos de formulários ou dados de pagamento pelo Pixel.</p>
    <p>Sem uma escolha de publicidade, o Pixel não é carregado nas regiões que exigem consentimento nem quando a localização não pode ser confirmada. Nas demais regiões, pode ser carregado, salvo recusa ou sinal de privacidade do navegador.</p>
    <p>Abra “Configurações de cookies” para aceitar ou recusar análise e publicidade separadamente. A recusa impede novos envios opcionais; não desfaz envios anteriores. As escolhas ficam salvas neste navegador, com data: aceites por até 365 dias e recusas por 183 dias.</p>
    <p>O pagamento ocorre em uma página externa. Este Pixel não confirma compras. Consulte as informações de privacidade apresentadas pelo serviço de pagamento antes de concluir a compra.</p>
    <p>Esta página descreve a medição configurada no site, não outras práticas do vendedor. Informações de contato e demais políticas comerciais devem ser fornecidas pelo responsável pelo produto.</p>
    <Link to="/">Voltar às receitas</Link>
  </main>;
}
