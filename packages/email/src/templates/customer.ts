/**
 * The emails a buyer actually gets, in the language they bought in.
 * Hand-written HTML with no external assets, so it renders the same everywhere.
 */
export type EmailLang = "en" | "es" | "pt";

const pick = (lang?: string): EmailLang => (lang === "es" || lang === "pt" ? lang : "en");

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function layout(p: { lang: EmailLang; title: string; body: string; button: string; url: string; footer: string }): string {
  return `<!doctype html>
<html lang="${p.lang}">
  <body style="margin:0;padding:0;background-color:#fbefea;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fbefea;padding:32px 16px;">
      <tr><td align="center">
        <table role="presentation" width="100%" style="max-width:480px;background-color:#ffffff;border-radius:20px;border:1px solid #f0d5cd;">
          <tr><td style="padding:32px 28px;">
            <p style="margin:0 0 12px;font-size:16px;font-weight:600;color:#d1434f;">INNER</p>
            <h1 style="margin:0 0 16px;font-family:Georgia,serif;font-size:24px;line-height:1.3;color:#3b1a2b;">${escapeHtml(p.title)}</h1>
            ${p.body}
            <a href="${escapeHtml(p.url)}" style="display:inline-block;margin-top:8px;background-color:#d1434f;color:#ffffff;text-decoration:none;padding:14px 24px;border-radius:999px;font-size:16px;font-weight:600;">${escapeHtml(p.button)}</a>
          </td></tr>
          <tr><td style="padding:20px 28px 28px;border-top:1px solid #f0d5cd;">
            <p style="margin:0;font-size:13px;line-height:1.6;color:#7a5a66;">${escapeHtml(p.footer)}</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

const para = (text: string) => `<p style="margin:0 0 20px;font-size:16px;line-height:1.6;color:#5d3a49;">${text}</p>`;

export function purchaseConfirmationSubject(assessmentName: string, lang?: string): string {
  return { en: `${assessmentName}: purchase confirmed`, es: `Compra confirmada: ${assessmentName}`, pt: `Compra confirmada: ${assessmentName}` }[pick(lang)];
}

export function renderPurchaseConfirmationEmail(p: {
  assessmentName: string;
  priceLabel: string;
  purchaseDateLabel: string;
  statusUrl: string;
  lang?: string;
}): string {
  const lang = pick(p.lang);
  const t = {
    en: { title: "Purchase confirmed", text: "Thanks for your purchase. We're writing your report now; it takes about a minute and we'll email you when it's ready.", product: "Product", amount: "Amount", date: "Date", button: "Open my report", footer: "This is the receipt for your purchase. Questions? Just reply to this email." },
    es: { title: "Compra confirmada", text: "Gracias por tu compra. Estamos escribiendo tu informe: tarda alrededor de un minuto y te avisaremos por correo cuando esté listo.", product: "Producto", amount: "Importe", date: "Fecha", button: "Abrir mi informe", footer: "Este es el recibo de tu compra. ¿Alguna duda? Responde a este correo." },
    pt: { title: "Compra confirmada", text: "Obrigado pela compra. Estamos escrevendo seu relatório: leva cerca de um minuto e avisaremos por e-mail quando estiver pronto.", product: "Produto", amount: "Valor", date: "Data", button: "Abrir meu relatório", footer: "Este é o recibo da sua compra. Alguma dúvida? Responda a este e-mail." },
  }[lang];
  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 0;color:#7a5a66;">${k}</td><td style="padding:6px 0;text-align:right;">${escapeHtml(v)}</td></tr>`;
  const table = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;font-size:15px;color:#5d3a49;">${row(t.product, p.assessmentName)}${row(t.amount, p.priceLabel)}${row(t.date, p.purchaseDateLabel)}</table>`;
  return layout({ lang, title: t.title, body: para(t.text) + table, button: t.button, url: p.statusUrl, footer: t.footer });
}

export function reportDeliverySubject(assessmentName: string, lang?: string): string {
  return { en: `${assessmentName}: your report is ready`, es: `Tu informe está listo: ${assessmentName}`, pt: `Seu relatório está pronto: ${assessmentName}` }[pick(lang)];
}

export function renderReportDeliveryEmail(p: {
  assessmentName: string;
  profileName: string;
  reportViewUrl: string;
  hasPdf?: boolean;
  lang?: string;
}): string {
  const lang = pick(p.lang);
  const name = `<strong>${escapeHtml(p.profileName)}</strong>`;
  const t = {
    en: { title: "Your report is ready", text: `Your profile is ${name}. Open your full report from any phone or computer.`, pdf: " It's also attached as a PDF.", button: "Open my report", footer: "Keep this email: the button works for 90 days. It is personal, so don't forward it. This is a tool for reflection, not a clinical assessment." },
    es: { title: "Tu informe está listo", text: `Tu perfil es ${name}. Abre tu informe completo desde cualquier móvil u ordenador.`, pdf: " También va adjunto en PDF.", button: "Abrir mi informe", footer: "Guarda este correo: el botón funciona durante 90 días. Es personal, así que no lo reenvíes. Es una herramienta para reflexionar, no una evaluación clínica." },
    pt: { title: "Seu relatório está pronto", text: `Seu perfil é ${name}. Abra seu relatório completo em qualquer celular ou computador.`, pdf: " Ele também vai anexado em PDF.", button: "Abrir meu relatório", footer: "Guarde este e-mail: o botão funciona por 90 dias. Ele é pessoal, então não encaminhe. É uma ferramenta de reflexão, não uma avaliação clínica." },
  }[lang];
  return layout({ lang, title: t.title, body: para(t.text + (p.hasPdf ? t.pdf : "")), button: t.button, url: p.reportViewUrl, footer: t.footer });
}

export function accessLinkSubject(lang?: string): string {
  return { en: "Open your INNER reports", es: "Accede a tus informes de INNER", pt: "Acesse seus relatórios da INNER" }[pick(lang)];
}

export function renderAccessLinkEmail(p: { confirmUrl: string; lang?: string }): string {
  const lang = pick(p.lang);
  const t = {
    en: { title: "Open your reports", text: "Use this button to see every INNER report you've bought, on this device.", button: "See my reports", footer: "The link expires in 30 minutes. Didn't ask for it? You can ignore this email." },
    es: { title: "Accede a tus informes", text: "Con este botón puedes ver en este dispositivo todos los informes de INNER que has comprado.", button: "Ver mis informes", footer: "El enlace caduca en 30 minutos. ¿No lo has pedido tú? Puedes ignorar este correo." },
    pt: { title: "Acesse seus relatórios", text: "Com este botão você vê neste aparelho todos os relatórios da INNER que comprou.", button: "Ver meus relatórios", footer: "O link expira em 30 minutos. Não foi você que pediu? Pode ignorar este e-mail." },
  }[lang];
  return layout({ lang, title: t.title, body: para(t.text), button: t.button, url: p.confirmUrl, footer: t.footer });
}
