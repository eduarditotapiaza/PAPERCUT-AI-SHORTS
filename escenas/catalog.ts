import type { Stage } from '../src';

export type MakeStage = (canvas: HTMLCanvasElement, params: URLSearchParams) => Stage;

export const EXAMPLES: Record<string, () => Promise<MakeStage>> = {
  mensaje: async () => {
    const { MensajeScene } = await import('./mensaje/main');
    return canvas => new MensajeScene(canvas);
  },
};
