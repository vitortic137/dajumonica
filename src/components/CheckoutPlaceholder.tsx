import PrimaryCTA from "./PrimaryCTA";

// ============================================================
// CheckoutPlaceholder
// ------------------------------------------------------------
// Estrutura preparada para futura integração com gateway de
// pagamento (Asaas, Mercado Pago, Stripe Brasil etc.).
// Por enquanto, o botão "Agendar agora" abre o WhatsApp da Juju.
// ============================================================

export type PaymentMethod = "pix" | "credit_card" | "boleto";

export interface CheckoutService {
  id: string;
  name: string;
  priceCents: number;
  durationMin?: number;
}

export interface CheckoutResult {
  status: "success" | "error" | "pending";
  transactionId?: string;
  invoiceUrl?: string;
  error?: string;
}

export interface CheckoutPlaceholderProps {
  /** Métodos de pagamento que serão habilitados na integração futura. */
  paymentMethods?: PaymentMethod[];
  /** Lista de serviços disponíveis para agendamento. */
  services?: CheckoutService[];
  /** Callback chamado ao concluir o checkout (futuro). */
  onCheckoutComplete?: (result: CheckoutResult) => void;
  /** Emissão automática de NF-e ao concluir pagamento (futuro). */
  autoInvoice?: boolean;
}

export default function CheckoutPlaceholder({
  // props tipadas, recebidas mas ainda não implementadas
  paymentMethods: _paymentMethods,
  services: _services,
  onCheckoutComplete: _onCheckoutComplete,
  autoInvoice: _autoInvoice,
}: CheckoutPlaceholderProps) {
  return (
    <div className="mt-10 text-center">
      <PrimaryCTA size="lg">Agendar agora</PrimaryCTA>
    </div>
  );
}
