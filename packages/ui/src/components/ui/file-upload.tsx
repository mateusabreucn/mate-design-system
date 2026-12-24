'use client';

import { FileIcon, UploadSimpleIcon, XIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { formatBytes, matchesAccept } from '@/lib/file';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';

export interface FileUploadProps
  extends Omit<
    React.ComponentProps<'input'>,
    'type' | 'value' | 'defaultValue' | 'onChange' | 'onError' | 'size' | 'children'
  > {
  /** The chosen files. Controlled: keep them in state and pass them back. */
  files: readonly File[];
  onFilesChange: (files: File[]) => void;
  /** Largest size per file, in bytes. */
  maxSize?: number;
  /** How many files can be held at once. Defaults to 1, or no limit with `multiple`. */
  maxFiles?: number;
  /** Replaces the hint line. By default it shows `maxSize`. */
  hint?: React.ReactNode;
}

/**
 * Pick files with the system dialog or by dropping them.
 *
 * `accept`, `maxSize` and `maxFiles` catch mistakes early and explain them.
 * They are not a security check: a request can skip this component, so the
 * server has to validate type, size and content again.
 */
export function FileUpload({
  files,
  onFilesChange,
  accept,
  multiple = false,
  maxSize,
  maxFiles = multiple ? Infinity : 1,
  hint,
  disabled,
  className,
  id,
  ...props
}: FileUploadProps) {
  const { code, messages } = useLocale();
  const t = messages.fileUpload;
  const [dragging, setDragging] = React.useState(false);
  const [errors, setErrors] = React.useState<string[]>([]);
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const hintContent = hint ?? (maxSize !== undefined ? t.maxSize(formatBytes(maxSize, code)) : null);

  function add(incoming: File[]) {
    const problems: string[] = [];
    const accepted: File[] = [];
    for (const file of incoming) {
      if (accept && !matchesAccept(file, accept)) problems.push(t.wrongType(file.name));
      else if (maxSize !== undefined && file.size > maxSize)
        problems.push(t.tooLarge(file.name, formatBytes(maxSize, code)));
      else accepted.push(file);
    }

    // A single-file field replaces its file. A multiple field adds to the list.
    const next = maxFiles === 1 ? accepted.slice(0, 1) : [...files, ...accepted];
    if (next.length > maxFiles || (maxFiles === 1 && accepted.length > 1)) {
      problems.push(t.tooMany(maxFiles));
    }
    setErrors(problems);
    if (accepted.length > 0) onFilesChange(next.slice(0, maxFiles));
  }

  return (
    <div data-slot="file-upload" className={cn('flex w-full flex-col gap-2 text-sm', className)}>
      <label
        htmlFor={inputId}
        data-dragging={dragging || undefined}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={(event) => {
          // Moving over a child also fires dragleave. Only react to leaving the area.
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          if (!disabled) add(Array.from(event.dataTransfer.files));
        }}
        className={cn(
          'flex cursor-pointer flex-col items-center gap-1 rounded-lg border border-dashed border-input bg-background px-4 py-7 text-center',
          'outline-2 -outline-offset-1 outline-transparent transition-[border-color,outline-color,background-color] duration-150',
          'hover:border-ring has-[:focus-visible]:border-ring has-[:focus-visible]:outline-ring',
          'data-dragging:border-solid data-dragging:border-ring data-dragging:bg-accent',
          'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
        )}
      >
        <UploadSimpleIcon aria-hidden="true" className="mb-1 size-5 text-muted-foreground" />
        <span>
          <span className="font-medium underline decoration-foreground/30 underline-offset-4">
            {t.choose}
          </span>{' '}
          {t.orDrop}
        </span>
        {hintContent && (
          <span id={hintId} className="text-[0.8125rem] text-muted-foreground">
            {hintContent}
          </span>
        )}
        <input
          {...props}
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-invalid={errors.length > 0 || undefined}
          aria-describedby={
            cn(props['aria-describedby'], hintContent && hintId, errors.length > 0 && errorId) ||
            undefined
          }
          className="sr-only"
          onChange={(event) => {
            add(Array.from(event.target.files ?? []));
            // Allows choosing the same file again after removing it.
            event.target.value = '';
          }}
        />
      </label>

      <div id={errorId} role="alert" className="text-[0.8125rem] leading-5 text-destructive empty:hidden">
        {errors.map((error) => (
          <p key={error}>{error}</p>
        ))}
      </div>

      {files.length > 0 && (
        <ul className="flex flex-col divide-y divide-border">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${file.size}-${index}`}
              className="flex items-center gap-2.5 py-1.5"
            >
              <FileIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate" title={file.name}>
                {file.name}
              </span>
              <span className="shrink-0 text-[0.8125rem] text-muted-foreground">
                {formatBytes(file.size, code)}
              </span>
              <button
                type="button"
                aria-label={messages.remove(file.name)}
                disabled={disabled}
                onClick={() => {
                  setErrors([]);
                  onFilesChange(files.filter((_, i) => i !== index));
                }}
                className="flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-2 outline-transparent transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-ring disabled:pointer-events-none"
              >
                <XIcon className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
