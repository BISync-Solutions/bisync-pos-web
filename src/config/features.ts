/**
 * Feature flags para activar o desactivar secciones del sitio.
 *
 * Por defecto `showPricing` está en `false` para ocultar la sección de planes.
 * Se puede habilitar de dos formas:
 *  1. Cambiando `DEFAULT_SHOW_PRICING = true` en este archivo, o
 *  2. Definiendo `PUBLIC_SHOW_PRICING=true` en el entorno de build (`.env` o GitHub Actions).
 */
const DEFAULT_SHOW_PRICING = false;

function parseBooleanFlag(value: unknown, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'true' || normalized === '1') return true;
    if (normalized === 'false' || normalized === '0') return false;
  }
  return fallback;
}

export const FEATURES = {
  showPricing: parseBooleanFlag(import.meta.env.PUBLIC_SHOW_PRICING, DEFAULT_SHOW_PRICING),
} as const;

export const showPricing = FEATURES.showPricing;
