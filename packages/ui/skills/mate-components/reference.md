# Mate components

Generated from the documentation. Do not edit by hand.

Add one with `npx shadcn@latest add @mate/<name>` and import from `@/components/ui/<name>`.

## Actions

- `button`: Starts an action. One primary button per view, everything else quieter. Exports: buttonVariants, ButtonProps, Button.
- `copy-button`: Copies text to the clipboard and confirms it, with an option to clear secrets afterwards. Exports: CopyButtonProps, CopyButton.
- `toggle-group`: A segmented control for a few options that are all worth seeing at once. Exports: ToggleGroup, Toggle.

## Forms

- `field`: Connects a label, help text and an error message to any control. Exports: FieldProps, Field, FieldLabel, FieldDescription, FieldError, Label.
- `input`: A single line of text, with optional content inside the field on either side. Exports: InputProps, Input.
- `textarea`: Multi-line text that grows with its content. Exports: TextareaProps, Textarea.
- `password-input`: A password field with a visibility toggle, a Caps Lock warning and a strength meter. Exports: PasswordStrength, PasswordInputProps, PasswordInput.
- `file-upload`: Pick files with the system dialog or by dropping them on the area. Exports: FileUploadProps, FileUpload.
- `number-input`: A number field with steppers that formats and parses in the active locale. Exports: NumberInputProps, NumberInput.
- `otp-input`: One box per character for verification codes. Paste and autofill fill every box. Exports: OtpInputProps, OtpInput.
- `checkbox`: Turns one option on or off. Supports an indeterminate state for "some selected". Exports: Checkbox.
- `radio-group`: Pick exactly one of a few options that deserve to be read side by side. Exports: RadioGroup, Radio.
- `choice-card`: A radio or checkbox as a card, with room to explain the option. Exports: RadioCardProps, RadioCard, CheckboxCardProps, CheckboxCard.
- `switch`: Turns a setting on or off, with immediate effect. Exports: Switch.
- `slider`: Pick a number, or a range, by dragging. Exports: Slider, SliderLabel, SliderValue.

## Selection

- `select`: Pick one option from a short, known list. The popup opens below the field and never covers it. Exports: Select, SelectGroup, SelectTriggerProps, SelectTrigger, SelectValue, SelectContentProps, SelectContent, SelectItem, SelectLabel, SelectSeparator.
- `combobox`: A select you can type into. Filters as you type, with single or multiple selection. Exports: Combobox, ComboboxValue, ComboboxGroup, ComboboxCollection, createComboboxItems, useComboboxFilter, ComboboxInputProps, ComboboxInput, ComboboxChipsProps, ComboboxChips, ComboboxContentProps, ComboboxContent, ComboboxList, ComboboxItem, ComboboxGroupLabel.

## Dates

- `date-picker`: A date field you can type into, with a calendar and shortcuts for the dates people pick most. Exports: DatePreset, DatePickerProps, DatePicker, DateRange, DateRangePreset, DateRangePickerProps, DateRangePicker.
- `calendar`: A month grid for picking a day or a range, with month and year jumps. Exports: CalendarRange, CalendarProps, Calendar.

## Overlays

- `dialog`: A focused task in a window above the page. Exports: Dialog, DialogTrigger, DialogClose, overlayClass, closeButtonClass, DialogContentProps, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription.
- `alert-dialog`: A dialog that must be answered. For actions that cannot be undone. Exports: AlertDialog, AlertDialogTrigger, AlertDialogClose, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription.
- `sheet`: A panel that slides in from an edge. Good for editing without leaving the page. Exports: Sheet, SheetTrigger, SheetClose, SheetContentProps, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription.
- `popover`: Floating content anchored to a trigger, for small forms and extra detail. Exports: Popover, PopoverTrigger, PopoverClose, PopoverContentProps, PopoverContent, PopoverTitle, PopoverDescription.
- `command`: A list of actions you filter by typing, in a panel or in a dialog. Exports: CommandEntry, CommandGroup, CommandProps, Command, CommandDialogProps, CommandDialog.
- `tooltip`: A short label shown on hover and focus. Exports: TooltipProvider, Tooltip, TooltipTrigger, TooltipContentProps, TooltipContent.
- `dropdown-menu`: A list of actions behind a button, with checkbox items, radio items and submenus. Exports: DropdownMenu, DropdownMenuTrigger, DropdownMenuGroup, DropdownMenuRadioGroup, DropdownMenuSub, DropdownMenuContentProps, DropdownMenuContent, DropdownMenuItemProps, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSubTrigger, DropdownMenuSubContent.
- `context-menu`: Actions for the item under the pointer, on right-click or a long press. Exports: ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuGroup, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubTrigger, ContextMenuSubContent.

## Navigation

- `tabs`: Switch between views of the same thing. The indicator slides to the active tab. Exports: Tabs, TabsListProps, TabsList, TabsTrigger, TabsContent.
- `sidebar`: Side navigation for an app. On small screens it becomes a sliding sheet. Exports: SidebarLayout, SidebarProps, Sidebar, SidebarTrigger, SidebarHeader, SidebarContent, SidebarFooter, SidebarGroupProps, SidebarGroup, SidebarItemProps, SidebarItem.
- `breadcrumb`: Shows where a page sits in the hierarchy. Exports: Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator.
- `pagination`: Page numbers that collapse into ellipses, so the control keeps a steady width. Exports: PaginationEntry, getPaginationRange, PaginationProps, Pagination.
- `stepper`: Shows where someone is in a process with a fixed order. Exports: StepperStep, StepperProps, Stepper.
- `accordion`: Stacked sections that open one at a time, or several with multiple. Exports: Accordion, AccordionItem, AccordionTrigger, AccordionContent.

## Feedback

- `toast`: A brief message about something that just happened. Call it from anywhere. Exports: ToastType, ToastOptions, toast, ToasterProps, Toaster.
- `alert`: An inline message that stays on the page. Exports: alertVariants, AlertProps, Alert, AlertTitle, AlertDescription.
- `progress`: How far along a task is. Pass null for work with no known length. Exports: ProgressProps, Progress, ProgressLabel, ProgressValue.
- `spinner`: A small sign that something is in flight. Exports: SpinnerProps, Spinner.
- `skeleton`: A placeholder shaped like the content that is on its way. Exports: Skeleton.
- `empty-state`: What a list shows before it has anything in it. Exports: EmptyStateProps, EmptyState.

## Data display

- `typography`: Headings, running text, and small inline pieces for keys and code. Exports: headingVariants, HeadingProps, Heading, textVariants, TextProps, Text, Lead, Kbd, Code.
- `card`: A surface that groups related content and actions. Exports: cardVariants, CardProps, Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter.
- `badge`: A small label for status, counts and categories. Exports: badgeVariants, BadgeProps, Badge.
- `avatar`: A person or a team, shown as an image with initials as the fallback. Exports: Avatar, AvatarImage, AvatarFallback.
- `table`: Rows and columns of data, scrollable sideways on small screens. Exports: Table, TableHeader, TableBody, TableFooter, TableRow, SortDirection, TableHeadProps, TableHead, TableCell, TableCaption.
- `description-list`: Facts about one thing, as pairs of term and value. Exports: DescriptionListProps, DescriptionList, DescriptionItemProps, DescriptionItem.
- `separator`: A thin line between groups of content. Exports: Separator.
- `stat`: A figure with its label and the context to read it. Exports: StatGroup, StatProps, Stat, StatChangeProps, StatChange.
- `scroll-area`: Native scrolling with a thin scrollbar that only shows when needed. Exports: ScrollArea.

## Blocks

Whole screens, added with `npx shadcn@latest add @mate/block-<name>`: checkout, dashboard, data-table, onboarding, settings, sign-in, team, two-factor.
