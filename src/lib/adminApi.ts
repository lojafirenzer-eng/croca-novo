export async function invokeAdminApi(
  password: string,
  action: "orders" | "products" | "customers" | "analytics",
  params?: Record<string, unknown>,
) {
  const response = await fetch("/api/admin/data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password, action, params }),
  });
  const data = await response.json().catch(() => null);
  return { data };
}
