import { cn } from '@mate-ui/react';
import type * as React from 'react';

const GRID_SLOT_M_PATH =
  'M 50 28 H 96 A 22 22 0 0 1 118 50 V 96 A 22 22 0 0 1 96 118 H 50 A 22 22 0 0 1 28 96 V 50 A 22 22 0 0 1 50 28 Z ' +
  'M 50 138 H 96 A 22 22 0 0 1 118 160 V 206 A 22 22 0 0 1 96 228 H 50 A 22 22 0 0 1 28 206 V 160 A 22 22 0 0 1 50 138 Z ' +
  'M 160 138 H 206 A 22 22 0 0 1 228 160 V 206 A 22 22 0 0 1 206 228 H 160 A 22 22 0 0 1 138 206 V 160 A 22 22 0 0 1 160 138 Z ' +
  'M 160 28 H 206 A 22 22 0 0 1 228 50 V 96 A 22 22 0 0 1 206 118 H 160 A 22 22 0 0 1 138 96 V 50 A 22 22 0 0 1 160 28 Z ' +
  'M 160 38 H 206 A 12 12 0 0 1 218 50 V 96 A 12 12 0 0 1 206 108 H 160 A 12 12 0 0 1 148 96 V 50 A 12 12 0 0 1 160 38 Z ' +
  'M 161 94 V 52 H 170.5 L 183 64.5 L 195.5 52 H 205 V 94 H 195.5 V 63.88 L 183 76.38 L 170.5 63.88 V 94 Z';

const WORDMARK_PATH =
  'M 24 204 V 52 H 52 L 98 131.67 L 144 52 H 172 V 204 H 146 V 102 L 107 169.55 H 89 L 50 102 V 204 Z ' +
  'M 274 92 H 299 V 204 H 274 V 189 C 265 200 252 206 236 206 C 209 206 188 182 188 148 C 188 114 209 90 236 90 C 252 90 265 96 274 107 Z ' +
  'M 246 112 C 262.02 112 275 128.12 275 148 C 275 167.88 262.02 184 246 184 C 229.98 184 217 167.88 217 148 C 217 128.12 229.98 112 246 112 Z ' +
  'M 332 62 H 358 V 92 H 381 V 112 H 358 V 171 C 358 181 363 185 373 185 H 381 V 205 H 368 C 344 205 332 193 332 171 V 112 H 315 V 92 H 332 Z ' +
  'M 501 155 H 420 C 422 175 434 186 451 186 C 464 186 474 180 480 170 L 500 181.55 C 490 197 473 206 450 206 C 416 206 394 182 394 148 C 394 114 416 90 448 90 C 481 90 502 114 502 146 C 502 149 502 152 501 155 Z ' +
  'M 421 137 H 476 C 474 120 463 110 448 110 C 433 110 423 120 421 137 Z';

/** Monochrome Grid Slot M mark (V4). Inherits color via currentColor. */
export function LogoMark({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      className={cn('size-6 shrink-0', className)}
      {...props}
    >
      <path fill="currentColor" fillRule="evenodd" d={GRID_SLOT_M_PATH} />
    </svg>
  );
}

/** Geometric Mate vector wordmark (V4). Inherits color via currentColor. */
export function LogoWordmark({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="24 50 478 158"
      fill="none"
      className={cn('h-[0.78em] w-auto shrink-0', className)}
      {...props}
    >
      <path fill="currentColor" fillRule="evenodd" d={WORDMARK_PATH} />
    </svg>
  );
}

/** Brand lockup: monochrome Grid Slot M mark adapting to the active theme + geometric Mate wordmark. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-xl', className)}>
      <LogoMark aria-hidden className="size-[1.15em] text-primary" />
      <LogoWordmark aria-hidden className="h-[0.76em] w-auto text-brand" />
      <span className="sr-only">Mate</span>
    </span>
  );
}
