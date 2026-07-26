/**
 * Every mock service call goes through this, so the UI already behaves
 * like it's talking to a real, latent network. Swapping a mock service
 * for a real fetch() later changes nothing about how callers use it.
 */
export function mockDelay<T>(data: T, ms = 350): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}
