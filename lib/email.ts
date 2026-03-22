import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail({
  to,
  name,
}: {
  to: string;
  name: string;
}) {
  return resend.emails.send({
    from: "MudaFácil <noreply@mudafacil.com.br>",
    to,
    subject: "Bem-vindo ao MudaFácil! 🚚",
    html: `
      <h1>Olá, ${name}!</h1>
      <p>Sua conta foi criada com sucesso. Você tem <strong>14 dias de trial gratuito</strong> para explorar todos os recursos.</p>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">Acessar o MudaFácil →</a></p>
    `,
  });
}

export async function sendTrialExpiringEmail({
  to,
  name,
  daysLeft,
}: {
  to: string;
  name: string;
  daysLeft: number;
}) {
  return resend.emails.send({
    from: "MudaFácil <noreply@mudafacil.com.br>",
    to,
    subject: `Seu trial expira em ${daysLeft} dias 🚚`,
    html: `
      <h1>Olá, ${name}!</h1>
      <p>Seu período de trial gratuito expira em <strong>${daysLeft} dias</strong>.</p>
      <p>Assine o plano PRO por <strong>R$ 29,90/mês</strong> e continue organizando suas mudanças.</p>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/settings/billing">Fazer upgrade →</a></p>
    `,
  });
}
