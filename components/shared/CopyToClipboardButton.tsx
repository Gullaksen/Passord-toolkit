
import React, { useState, useCallback } from 'react';
import { Button } from './Button';
import { ClipboardDocumentIcon, CheckIcon } from './Icons'; // Assuming Icons.tsx

interface CopyToClipboardButtonProps {
  textToCopy: string;
  disabled?: boolean;
}

export const CopyToClipboardButton: React.FC<CopyToClipboardButtonProps> = ({ textToCopy, disabled }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    if (!textToCopy || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      // Handle error (e.g., show an error message to the user)
    }
  }, [textToCopy]);

  return (
    <Button
      onClick={handleCopy}
      variant="secondary"
      className="w-full md:w-auto"
      disabled={disabled || !textToCopy}
      leftIcon={copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <ClipboardDocumentIcon className="w-5 h-5" />}
    >
      {copied ? 'Copied!' : 'Copy to Clipboard'}
    </Button>
  );
};
    