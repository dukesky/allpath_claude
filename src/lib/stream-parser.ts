export interface StreamCallbacks {
  onToken: (token: string) => void;
  onFinish: () => void;
  onError: (error: Error) => void;
}

export async function consumeTextStream(
  response: Response,
  callbacks: StreamCallbacks
): Promise<void> {
  const reader = response.body?.getReader();
  if (!reader) throw new Error("No response body");

  const decoder = new TextDecoder();

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const text = decoder.decode(value, { stream: true });
      if (text) {
        callbacks.onToken(text);
      }
    }
    callbacks.onFinish();
  } catch (error) {
    callbacks.onError(
      error instanceof Error ? error : new Error("Stream reading failed")
    );
  } finally {
    reader.releaseLock();
  }
}
