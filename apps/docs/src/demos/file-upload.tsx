import { FileUpload } from '@mate-ui/react';
import * as React from 'react';

export default function FileUploadDemo() {
  const [files, setFiles] = React.useState<File[]>([]);

  return (
    <div className="w-full max-w-md">
      <FileUpload
        aria-label="Product photos"
        multiple
        accept="image/png,image/jpeg"
        maxSize={2_000_000}
        maxFiles={4}
        files={files}
        onFilesChange={setFiles}
      />
    </div>
  );
}
