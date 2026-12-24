import { Alert, AlertDescription, AlertTitle } from '@mate-ui/react';
import { CheckCircleIcon, InfoIcon, WarningIcon, XCircleIcon } from '@phosphor-icons/react';

export default function AlertDemo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Alert>
        <InfoIcon />
        <AlertTitle>Links expire after 30 days</AlertTitle>
        <AlertDescription>You can change this in workspace settings.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CheckCircleIcon />
        <AlertTitle>Domain verified</AlertTitle>
      </Alert>
      <Alert variant="warning">
        <WarningIcon />
        <AlertTitle>Your plan is almost full</AlertTitle>
        <AlertDescription>You have used 92 of 100 links this month.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <XCircleIcon />
        <AlertTitle>We could not save your changes</AlertTitle>
        <AlertDescription>Check your connection and try again.</AlertDescription>
      </Alert>
    </div>
  );
}
