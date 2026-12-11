import crypto from "crypto";

export interface GatewayConfig {
  name: string;
  apiUrl: string;
  apiKey: string;
  secretKey: string;
  authScheme: "Bearer" | "X-API-Key" | "Basic";
  createPath: string;
  statusPath: string;
  pixRecipient: string;
  webhookUrl: string;
  isLive: boolean;
}

export interface OrderRecord {
  id: number;
  transactionId: string;
  name: string;
  email: string;
  created_at: string;
  total_price: string;
  financial_status: "pending" | "paid" | "refunded" | "voided";
  fulfillment_status: string | null;
  paymentMethod: string;
  gatewayName: string;
  line_items: Array<{ title: string; quantity: number; price: string }>;
  customer: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
  };
  shipping_address?: {
    address1: string;
    city: string;
    province: string;
    zip: string;
  };
}

const transactionsStore = new Map<
  string,
  { status: string; amount: number; method: string; createdAt: number; sandbox: boolean }
>();

export const ordersStore: OrderRecord[] = [];
let orderSeq = 1001;

export function getGatewayConfig(): GatewayConfig {
  const apiKey = (process.env.PAYMENT_GATEWAY_API_KEY || "").trim();
  const secretKey = (process.env.PAYMENT_GATEWAY_SECRET_KEY || "").trim();
  const apiUrl = (process.env.PAYMENT_GATEWAY_API_URL || "").trim().replace(/\/+$/, "");
  const schemeRaw = (process.env.PAYMENT_GATEWAY_AUTH_SCHEME || "Bearer").trim();
  const authScheme: GatewayConfig["authScheme"] =
    schemeRaw === "Basic" || schemeRaw === "X-API-Key" ? schemeRaw : "Bearer";

  return {
    name: (process.env.PAYMENT_GATEWAY_NAME || "Crocá Pay").trim(),
    apiUrl,
    apiKey,
    secretKey,
    authScheme,
    createPath: (process.env.PAYMENT_GATEWAY_CREATE_PATH || "/transactions").trim(),
    statusPath: (process.env.PAYMENT_GATEWAY_STATUS_PATH || "/transactions/{id}").trim(),
    pixRecipient: (process.env.PAYMENT_GATEWAY_PIX_RECIPIENT || "ANDALUZ COMÉRCIO DE ALIMENTOS LTDA").trim(),
    webhookUrl: (process.env.PAYMENT_GATEWAY_WEBHOOK_URL || "").trim(),
    isLive: Boolean(apiKey && apiUrl && !apiUrl.includes("suagateway.com")),
  };
}

function buildAuthHeaders(cfg: GatewayConfig): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (cfg.authScheme === "Basic") {
    const token = Buffer.from(`${cfg.apiKey}:${cfg.secretKey || "x"}`).toString("base64");
    headers["Authorization"] = `Basic ${token}`;
  } else if (cfg.authScheme === "X-API-Key") {
    headers["X-API-Key"] = cfg.apiKey;
    if (cfg.secretKey) {
      headers["X-Secret-Key"] = cfg.secretKey;
    }
  } else {
    headers["Authorization"] = `Bearer ${cfg.apiKey}`;
  }

  return headers;
}

function buildSandboxPixEmv(amountReais: number, ref: string, merchantName: string): string {
  const amtStr = amountReais.toFixed(2);
  const cleanMerchant = merchantName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9 ]/g, "")
    .slice(0, 25)
    .toUpperCase();
  const txid = ref.replace(/[^A-Za-z0-9]/g, "").slice(0, 20) || "CROCA001";
  return `00020126580014BR.GOV.BCB.PIX0136croca-pix-${txid.toLowerCase()}52040000530398654${String(
    amtStr.length,
  ).padStart(2, "0")}${amtStr}5802BR59${String(cleanMerchant.length).padStart(
    2,
    "0",
  )}${cleanMerchant}6009SAO PAULO62${String(txid.length + 4).padStart(2, "0")}05${String(
    txid.length,
  ).padStart(2, "0")}${txid}6304ABCD`;
}

function recordSanitizedOrder(
  body: Record<string, any>,
  transactionId: string,
  status: "pending" | "paid",
  gatewayName: string,
) {
  const fullName = String(body.customer?.name || "Cliente Croca").trim();
  const [first_name, ...rest] = fullName.split(" ");
  const amountReais = (Number(body.amount || 0) / 100).toFixed(2);
  const orderNumber = orderSeq++;

  const record: OrderRecord = {
    id: orderNumber,
    transactionId,
    name: `#CR${orderNumber}`,
    email: String(body.customer?.email || ""),
    created_at: new Date().toISOString(),
    total_price: amountReais,
    financial_status: status,
    fulfillment_status: null,
    paymentMethod: body.paymentMethod === "credit_card" ? "Cartão de Crédito" : "PIX",
    gatewayName,
    line_items: Array.isArray(body.items)
      ? body.items.map((item: any) => ({
          title: String(item.title || "Crocá Morango Liofilizado 250g"),
          quantity: Number(item.quantity || 1),
          price: (Number(item.unitPrice || 0) / 100).toFixed(2),
        }))
      : [],
    customer: {
      first_name: first_name || "Cliente",
      last_name: rest.join(" "),
      email: String(body.customer?.email || ""),
      phone: String(body.customer?.phone || ""),
    },
    shipping_address: body.shipping
      ? {
          address1: `${body.shipping.street || ""}, ${body.shipping.number || ""}`,
          city: String(body.shipping.city || ""),
          province: String(body.shipping.state || ""),
          zip: String(body.shipping.zipCode || ""),
        }
      : undefined,
  };

  ordersStore.unshift(record);
  return record;
}

export async function createGatewayTransaction(body: Record<string, any>) {
  const cfg = getGatewayConfig();
  const { amount, paymentMethod, items, customer, shipping, externalRef, card, device } =
    body ?? {};

  if (!amount || !paymentMethod || !items || !customer) {
    return {
      success: false,
      message: "Campos obrigatórios ausentes: amount, paymentMethod, items, customer.",
    };
  }

  const ref = externalRef || `CROCA-${Date.now()}`;

  // Sandbox mode when live gateway credentials aren't configured yet
  if (!cfg.isLive) {
    const txId = `croca_${crypto.randomBytes(8).toString("hex")}`;
    const isPix = paymentMethod === "pix";
    const status = isPix ? "pending" : "paid";

    transactionsStore.set(txId, {
      status,
      amount: Number(amount),
      method: paymentMethod,
      createdAt: Date.now(),
      sandbox: true,
    });

    recordSanitizedOrder(body, txId, status, `${cfg.name} (Sandbox)`);

    if (isPix) {
      const copyPaste = buildSandboxPixEmv(Number(amount) / 100, ref, cfg.pixRecipient);
      return {
        success: true,
        sandbox: true,
        gateway: cfg.name,
        recipientName: cfg.pixRecipient,
        data: {
          id: txId,
          transactionId: txId,
          status: "pending",
          paymentData: {
            copyPaste,
            qrCode: copyPaste,
            qrCodeBase64: "",
            qrCodeUrl: "",
          },
        },
      };
    }

    return {
      success: true,
      sandbox: true,
      gateway: cfg.name,
      data: {
        id: txId,
        transactionId: txId,
        status: "paid",
      },
    };
  }

  // Live gateway integration (generic normalized REST adapter)
  const payload: Record<string, unknown> = {
    amount: Math.round(Number(amount)),
    currency: "BRL",
    paymentMethod,
    externalRef: ref,
    items: (items as any[]).map((item) => ({
      title: item.title,
      unitPrice: Math.round(Number(item.unitPrice || 0)),
      quantity: Number(item.quantity || 1),
      tangible: true,
    })),
    customer: {
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      document: {
        number: customer.document,
        type: "cpf",
      },
    },
  };

  if (shipping) {
    payload.shipping = {
      name: customer.name,
      street: shipping.street,
      number: shipping.number,
      complement: shipping.complement || "",
      neighborhood: shipping.neighborhood,
      city: shipping.city,
      state: shipping.state,
      zipCode: shipping.zipCode,
    };
  }

  if (paymentMethod === "pix") {
    payload.pix = { expiresInDays: 1 };
  }

  if (paymentMethod === "credit_card" && card) {
    payload.card = {
      number: card.number,
      holderName: card.holderName,
      expirationMonth: card.expirationMonth,
      expirationYear: card.expirationYear,
      cvv: card.cvv,
      installments: card.installments || 1,
    };
    if (device) payload.device = device;
  }

  if (cfg.webhookUrl) {
    payload.postbackUrl = cfg.webhookUrl;
  }

  const endpoint = `${cfg.apiUrl}${cfg.createPath.startsWith("/") ? "" : "/"}${cfg.createPath}`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: buildAuthHeaders(cfg),
    body: JSON.stringify(payload),
  });

  const raw: any = await response.json().catch(() => null);
  if (!response.ok) {
    return {
      success: false,
      message: raw?.message || raw?.error || `Erro na gateway (${response.status})`,
      details: raw,
    };
  }

  const node = raw?.data ?? raw ?? {};
  const txId = String(node.transactionId || node.id || node.saleId || ref);
  const pixNode = node.paymentData || node.pix || node;
  const copyPaste =
    pixNode.copyPaste ||
    pixNode.qrcode ||
    pixNode.qrCode ||
    pixNode.emv ||
    pixNode.brcode ||
    "";
  const qrCodeBase64 =
    pixNode.qrCodeBase64 ||
    pixNode.qrcodeBase64 ||
    pixNode.qr_code_base64 ||
    "";
  const qrCodeUrl = pixNode.qrCodeUrl || pixNode.qr_code_url || "";
  const normalizedStatus = String(node.status || "pending").toLowerCase();
  const isPaid = ["paid", "approved", "completed", "confirmed"].includes(normalizedStatus);

  transactionsStore.set(txId, {
    status: normalizedStatus,
    amount: Number(amount),
    method: paymentMethod,
    createdAt: Date.now(),
    sandbox: false,
  });

  recordSanitizedOrder(body, txId, isPaid ? "paid" : "pending", cfg.name);

  return {
    success: true,
    sandbox: false,
    gateway: cfg.name,
    recipientName: cfg.pixRecipient,
    data: {
      id: txId,
      transactionId: txId,
      status: normalizedStatus,
      paymentData: {
        copyPaste,
        qrCode: copyPaste,
        qrCodeBase64,
        qrCodeUrl,
      },
    },
  };
}

export async function checkGatewayTransactionStatus(saleId: string) {
  const cfg = getGatewayConfig();
  const localTx = transactionsStore.get(saleId);

  if (!cfg.isLive || localTx?.sandbox) {
    return {
      success: true,
      sandbox: true,
      data: {
        id: saleId,
        status: localTx?.status || "pending",
      },
    };
  }

  const resolvedPath = cfg.statusPath.replace("{id}", encodeURIComponent(saleId));
  const endpoint = `${cfg.apiUrl}${resolvedPath.startsWith("/") ? "" : "/"}${resolvedPath}`;
  const response = await fetch(endpoint, {
    method: "GET",
    headers: buildAuthHeaders(cfg),
  });

  const raw: any = await response.json().catch(() => null);
  if (!response.ok) {
    return {
      success: false,
      message: raw?.message || `Erro ao consultar status (${response.status})`,
    };
  }

  const node = raw?.data ?? raw ?? {};
  const status = String(node.status || "pending").toLowerCase();
  if (localTx) {
    localTx.status = status;
  }

  if (["paid", "approved", "completed", "confirmed"].includes(status)) {
    const order = ordersStore.find((o) => o.transactionId === saleId);
    if (order) order.financial_status = "paid";
  }

  return {
    success: true,
    data: {
      id: saleId,
      status,
    },
  };
}

export function markTransactionPaid(saleId: string) {
  const tx = transactionsStore.get(saleId);
  if (tx) {
    tx.status = "paid";
  }
  const order = ordersStore.find((o) => o.transactionId === saleId);
  if (order) {
    order.financial_status = "paid";
  }
  return { success: true, data: { id: saleId, status: "paid" } };
}
