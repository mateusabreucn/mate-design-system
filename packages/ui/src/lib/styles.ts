/**
 * Class strings shared by several components. Kept in one place so every
 * text control and every popup looks and moves the same way.
 */

import type * as React from 'react';

/**
 * Props of a primitive, with `className` narrowed to a plain string.
 * Base UI also accepts a state callback there; Mate components merge classes
 * with `cn`, so only strings are supported.
 */
export type StyledProps<T extends React.ElementType> = Omit<
  React.ComponentProps<T>,
  'className'
> & { className?: string };

/**
 * Edge, focus and invalid treatment for text-like controls. The edge uses
 * `input`, which holds 3:1 against the page: anything you can operate has an
 * edge you can see. Static panels use the lighter `border`, or no edge at all.
 */
export const controlSurface = [
  'rounded-md border border-input bg-background text-foreground',
  'outline-2 -outline-offset-1 outline-transparent',
  'transition-[border-color,outline-color,background-color] duration-150',
  'hover:border-ring',
].join(' ');

/** Focus thickens the edge to a 2px frame. No glow. */
export const controlFocus = 'focus-visible:border-ring focus-visible:outline-ring';

export const controlFocusWithin =
  'has-[:focus-visible]:border-ring has-[:focus-visible]:outline-ring';

export const controlInvalid = [
  'aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
  'data-invalid:border-destructive data-invalid:focus-visible:outline-destructive',
].join(' ');

export const controlDisabled =
  'disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50';

/**
 * Heights come from the density tokens. Text grows to 16px on touch devices
 * so iOS does not zoom.
 */
export const controlSizes = {
  sm: 'h-(--control-sm) px-2.5 text-[0.8125rem] pointer-coarse:text-base',
  md: 'h-(--control-md) px-3 text-sm pointer-coarse:text-base',
  lg: 'h-(--control-lg) px-3.5 text-[0.9375rem] pointer-coarse:text-base',
} as const;

export type ControlSize = keyof typeof controlSizes;

/** Buttons and other clickable chrome. */
export const focusRing =
  'outline-2 outline-offset-2 outline-transparent focus-visible:outline-ring';

/** Floating surfaces: menus, selects, popovers. */
export const popupSurface =
  'rounded-lg bg-popover text-popover-foreground shadow-popup outline-none';

/**
 * Scale and fade from the anchor, leaving faster than arriving. Base UI sets
 * the data attributes and the origin. `data-instant` marks popups opened from
 * the keyboard, which skip the motion.
 */
export const popupMotion = [
  'origin-(--transform-origin) transition-[scale,opacity] duration-150 ease-out',
  'data-starting-style:scale-[0.97] data-starting-style:opacity-0',
  'data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-ending-style:duration-100',
  'data-instant:transition-none',
].join(' ');

/** A row inside a menu, select or combobox list. */
export const listItem = [
  'relative flex cursor-default items-center gap-2 rounded-sm px-2 py-(--row-y) text-sm outline-none select-none',
  'data-highlighted:bg-accent data-highlighted:text-accent-foreground',
  'data-disabled:pointer-events-none data-disabled:opacity-50',
  "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
].join(' ');
