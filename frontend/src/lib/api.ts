export type BackendRoute = {
  path: string;
  api: string;
  status: "ready";
};

export async function getBackendRoutes() {
  const response = await fetch("/api/routes");
  if (!response.ok) {
    throw new Error(`Backend routes request failed: ${response.status}`);
  }
  return response.json() as Promise<{ count: number; routes: BackendRoute[] }>;
}
