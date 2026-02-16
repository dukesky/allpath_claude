export async function POST(req: Request) {
  const { apiKey } = await req.json();

  if (!apiKey) {
    return new Response(JSON.stringify({ error: "API key required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/models", {
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    if (!response.ok) {
      return new Response(
        JSON.stringify({ error: "Failed to fetch models. Check your API key." }),
        { status: response.status, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const models = data.data
      .filter((m: Record<string, unknown>) => m.id && m.name)
      .map((m: Record<string, unknown>) => ({
        id: m.id,
        name: m.name,
        contextLength: m.context_length ?? 0,
        pricing: (m.pricing as Record<string, string>) ?? {
          prompt: "0",
          completion: "0",
        },
      }));

    return new Response(JSON.stringify({ models }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch models";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
