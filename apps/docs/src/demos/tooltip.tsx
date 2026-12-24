import { Button, Kbd, Tooltip, TooltipContent, TooltipTrigger } from '@mate-ui/react';
import { ArchiveIcon, CopyIcon, TrashIcon } from '@phosphor-icons/react';

export default function TooltipDemo() {
  return (
    <div className="flex items-center gap-1">
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Duplicate" />}>
          <CopyIcon />
        </TooltipTrigger>
        <TooltipContent>
          Duplicate <Kbd>D</Kbd>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Archive" />}>
          <ArchiveIcon />
        </TooltipTrigger>
        <TooltipContent>Archive</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Delete" />}>
          <TrashIcon />
        </TooltipTrigger>
        <TooltipContent side="bottom">Delete</TooltipContent>
      </Tooltip>
    </div>
  );
}
