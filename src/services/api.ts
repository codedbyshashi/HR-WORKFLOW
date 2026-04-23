// ─── API Abstraction ─────────────────────────────────────────────────────────
// Thin service layer — wraps mock implementations now, swap to fetch() later.

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function mockGet<T>(data: T, latency = 300): Promise<T> {
  await delay(latency);
  return data;
}

export async function mockPost<TReq, TRes>(
  _payload: TReq,
  handler: (payload: TReq) => TRes,
  latency = 500,
): Promise<TRes> {
  await delay(latency);
  return handler(_payload);
}
