import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { readChoice, saveChoices } from '@/lib/consent';

export function CookieSettings() {
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);
  return <div className="cookie-footer">
    <a href="/privacidade">Privacidade</a>
    <button type="button" onClick={() => {
      setAnalytics(readChoice('analytics') === 'granted');
      setAdvertising(readChoice('advertising') === 'granted');
      setPrivacySignal('globalPrivacyControl' in navigator && navigator.globalPrivacyControl === true);
      setOpen(true);
    }}>Configurações de cookies</button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="cookie-panel">
        <DialogTitle>Configurações de cookies</DialogTitle>
        <DialogDescription>Escolha como podemos medir visitas e publicidade. Você pode alterar sua decisão a qualquer momento.</DialogDescription>
        <p>Necessários — sempre ativos para o funcionamento do site.</p>
        {privacySignal && <p>O sinal de privacidade do seu navegador impede o rastreamento opcional.</p>}
        <label className="cookie-row"><span>Análise, fornecida pela Lovable</span><Switch aria-label="Permitir análise" checked={analytics} disabled={privacySignal} onCheckedChange={setAnalytics} /></label>
        <label className="cookie-row"><span>Publicidade, fornecida pela Meta</span><Switch aria-label="Permitir publicidade" checked={advertising} disabled={privacySignal} onCheckedChange={setAdvertising} /></label>
        <button className="gold-button" type="button" onClick={() => {
          saveChoices({ analytics: analytics ? 'granted' : 'denied', advertising: advertising ? 'granted' : 'denied' });
          setOpen(false);
        }}>Salvar preferências</button>
        <a href="/privacidade">Saiba mais sobre privacidade</a>
      </DialogContent>
    </Dialog>
  </div>;
}
