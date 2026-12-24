import { Button, toast } from '@mate-ui/react';

export default function ToastDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button variant="outline" onClick={() => toast('Link copied')}>
        Plain
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.success('Changes saved', { description: 'Your profile is up to date.' })}
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error('Could not save', { description: 'Check your connection and try again.' })}
      >
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.warning('You are close to your link limit')}>
        Warning
      </Button>
    </div>
  );
}
