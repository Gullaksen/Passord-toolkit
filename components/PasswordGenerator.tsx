
import React, { useState, useCallback, useEffect } from 'react';
import { PasswordOptions } from '../types';
import { generatePassword } from '../utils/passwordUtils';
import { DEFAULT_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH, MAX_PASSWORD_LENGTH } from '../constants';
import { SectionCard } from './shared/SectionCard';
import { Slider } from './shared/Slider';
import { Checkbox } from './shared/Checkbox';
import { Button } from './shared/Button';
import { Input } from './shared/Input';
import { CopyToClipboardButton } from './shared/CopyToClipboardButton';
import { KeyIcon, ArrowPathIcon } from './shared/Icons';

export const PasswordGenerator: React.FC = () => {
  const [options, setOptions] = useState<PasswordOptions>({
    length: DEFAULT_PASSWORD_LENGTH,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: false,
  });
  const [generatedPassword, setGeneratedPassword] = useState<string>('');
  
  const handleGeneratePassword = useCallback(() => {
    const newPassword = generatePassword(options);
    setGeneratedPassword(newPassword);
  }, [options]);

  useEffect(() => {
    handleGeneratePassword();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]); // Auto-generate on options change

  const handleOptionChange = <K extends keyof PasswordOptions,>(option: K, value: PasswordOptions[K]) => {
    setOptions(prev => ({ ...prev, [option]: value }));
  };

  return (
    <SectionCard title="Password Generator" icon={<KeyIcon className="w-7 h-7" />}>
      <div className="space-y-4">
        <Slider
          label="Password Length"
          id="password-length"
          min={MIN_PASSWORD_LENGTH}
          max={MAX_PASSWORD_LENGTH}
          value={options.length}
          onChange={(e) => handleOptionChange('length', parseInt(e.target.value, 10))}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
          <Checkbox
            label="Include Uppercase (A-Z)"
            id="uppercase"
            checked={options.includeUppercase}
            onChange={(e) => handleOptionChange('includeUppercase', e.target.checked)}
          />
          <Checkbox
            label="Include Lowercase (a-z)"
            id="lowercase"
            checked={options.includeLowercase}
            onChange={(e) => handleOptionChange('includeLowercase', e.target.checked)}
          />
          <Checkbox
            label="Include Numbers (0-9)"
            id="numbers"
            checked={options.includeNumbers}
            onChange={(e) => handleOptionChange('includeNumbers', e.target.checked)}
          />
          <Checkbox
            label="Include Symbols (!@#$)"
            id="symbols"
            checked={options.includeSymbols}
            onChange={(e) => handleOptionChange('includeSymbols', e.target.checked)}
          />
        </div>
      </div>

      <div className="mt-6">
        <Input
          label="Generated Password"
          id="generated-password"
          type="text"
          value={generatedPassword}
          readOnly
          className="font-mono text-lg tracking-wider bg-slate-700 !border-slate-500"
          aria-label="Generated Password"
        />
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <Button 
          onClick={handleGeneratePassword} 
          className="w-full sm:w-auto flex-grow"
          leftIcon={<ArrowPathIcon className="w-5 h-5" />}
        >
          Regenerate
        </Button>
        <CopyToClipboardButton textToCopy={generatedPassword} disabled={!generatedPassword || generatedPassword.startsWith("Select") || generatedPassword.startsWith("Length")} />
      </div>
       { (generatedPassword.startsWith("Select") || generatedPassword.startsWith("Length")) &&
         <p className="text-sm text-yellow-400 mt-2">{generatedPassword}</p>
       }
    </SectionCard>
  );
};

// --- Passcode Generator ---

const DEFAULT_PASSCODE_LENGTH = 6;
const MIN_PASSCODE_LENGTH = 2;
const MAX_PASSCODE_LENGTH = 15;

const generateNumericPasscode = (length: number): string => {
  const numbers = '0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += numbers.charAt(Math.floor(Math.random() * numbers.length));
  }
  return result;
};

export const PasscodeGenerator: React.FC = () => {
  const [length, setLength] = useState<number>(DEFAULT_PASSCODE_LENGTH);
  const [generatedPasscode, setGeneratedPasscode] = useState<string>('');
  
  const handleGeneratePasscode = useCallback(() => {
    const newPasscode = generateNumericPasscode(length);
    setGeneratedPasscode(newPasscode);
  }, [length]);

  useEffect(() => {
    handleGeneratePasscode();
  }, [length, handleGeneratePasscode]);

  const handleLengthChange = (newLength: number) => {
    setLength(newLength);
  };

  return (
    <SectionCard title="Passcode Generator" icon={<KeyIcon className="w-7 h-7" />}>
      <div className="space-y-4">
        <Slider
          label="Passcode Length"
          id="passcode-length"
          min={MIN_PASSCODE_LENGTH}
          max={MAX_PASSCODE_LENGTH}
          value={length}
          onChange={(e) => handleLengthChange(parseInt(e.target.value, 10))}
        />
      </div>

      <div className="mt-6">
        <Input
          label="Generated Passcode"
          id="generated-passcode"
          type="text"
          value={generatedPasscode}
          readOnly
          className="font-mono text-lg tracking-wider bg-slate-700 !border-slate-500"
          aria-label="Generated Passcode"
        />
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <Button 
          onClick={handleGeneratePasscode} 
          className="w-full sm:w-auto flex-grow"
          leftIcon={<ArrowPathIcon className="w-5 h-5" />}
        >
          Regenerate
        </Button>
        <CopyToClipboardButton textToCopy={generatedPasscode} disabled={!generatedPasscode} />
      </div>
    </SectionCard>
  );
};
