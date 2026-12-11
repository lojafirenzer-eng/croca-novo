type Result = { data: any; error: Error | null };

export async function createPayment(body: Record<string, unknown>): Promise<Result> {
  try {
    const response = await fetch("/api/payments/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok && !data) {
      return { data: null, error: new Error(`HTTP ${response.status}`) };
    }
    return { data, error: null };
  } catch (error) {
    console.error("createPayment failed", error);
    return { data: null, error: error as Error };
  }
}

export async function checkPaymentStatus(saleId: string): Promise<Result> {
  try {
    const response = await fetch("/api/payments/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ saleId }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok && !data) {
      return { data: null, error: new Error(`HTTP ${response.status}`) };
    }
    return { data, error: null };
  } catch (error) {
    console.error("checkPaymentStatus failed", error);
    return { data: null, error: error as Error };
  }
}

export async function confirmSandboxPayment(saleId: string): Promise<Result> {
  try {
    const response = await fetch("/api/payments/confirm-sandbox", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ saleId }),
    });
    const data = await response.json().catch(() => null);
    return { data, error: null };
  } catch (error) {
    return { data: null, error: error as Error };
  }
}

export async function getPaymentGatewayConfig(): Promise<{
  gatewayName: string;
  pixRecipient: string;
  isLive: boolean;
}> {
  try {
    const response = await fetch("/api/payments/config");
    const data = await response.json();
    return {
      gatewayName: data?.gatewayName || "Crocá Pay",
      pixRecipient: data?.pixRecipient || "ANDALUZ COMÉRCIO DE ALIMENTOS LTDA",
      isLive: Boolean(data?.isLive),
    };
  } catch {
    return {
      gatewayName: "Crocá Pay",
      pixRecipient: "ANDALUZ COMÉRCIO DE ALIMENTOS LTDA",
      isLive: false,
    };
  }
}
