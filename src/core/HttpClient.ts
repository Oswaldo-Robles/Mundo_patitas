
// src/core/HttpClient.ts
export class HttpClient {
  constructor(private baseUrl: string) {}

  async get(endpoint: string) {
    const res = await fetch(this.baseUrl + endpoint);
    if (!res.ok) throw new Error("Error en GET");
    return await res.json();
  }

  async post(endpoint: string, body: any) {
    const res = await fetch(this.baseUrl + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error("Error en POST");
    return await res.json();
  }

}
