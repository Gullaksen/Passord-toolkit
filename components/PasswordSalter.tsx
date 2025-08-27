
import React, { useState, useCallback } from 'react';
import { generateSalt, hashPassword } from '../utils/cryptoUtils';
import { SectionCard } from './shared/SectionCard';
import { Input } from './shared/Input';
import { Button } from './shared/Button';
import { CopyToClipboardButton } from './shared/CopyToClipboardButton';
import { ShieldLockIcon, ArrowPathIcon } from './shared/Icons';
import { HASH_ALGORITHM } from '../constants';

export const PasswordSalter: React.FC = () => {
  const [password, setPassword] = useState<string>('');
  const [salt, setSalt] = useState<string>('');
  const [hashedPassword, setHashedPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGenerateSalt = useCallback(() => {
    setSalt(generateSalt());
  }, []);

  const handleSaltPassword = useCallback(async () => {
    if (!password) {
      setError('Password field cannot be empty.');
      return;
    }
    if (!salt) {
      setError('Salt field cannot be empty. Please enter or generate a salt.');
      return;
    }
    setError('');
    setIsLoading(true);
    setHashedPassword('');
    try {
      const hashed = await hashPassword(password, salt);
      setHashedPassword(hashed);
    } catch (err: any) {
      setError(err.message || 'Failed to hash password.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [password, salt]);

  return (
    <SectionCard title="Password Salter" icon={<ShieldLockIcon className="w-7 h-7" />}>
      <p className="text-sm text-slate-400 mb-4">
        Demonstrates how a password can be salted and then hashed.
        Uses <strong className="text-sky-400">{HASH_ALGORITHM}</strong>. For educational purposes only.
      </p>
      
      <Input
        label="Password to Salt"
        id="passwordToSalt"
        type="password"
        value={password}
        onChange={(e) => { setPassword(e.target.value); setError(''); }}
        placeholder="Enter your password"
      />
      
      <div className="flex items-end gap-2">
        <Input
          label="Salt"
          id="salt"
          type="text"
          value={salt}
          onChange={(e) => { setSalt(e.target.value); setError(''); }}
          placeholder="Enter or generate salt"
          wrapperClassName="flex-grow"
        />
        <Button 
          variant="secondary" 
          onClick={handleGenerateSalt} 
          className="whitespace-nowrap h-[46px]" // Match input height roughly
          title="Generate Random Salt"
        >
          <ArrowPathIcon className="w-5 h-5"/>
        </Button>
      </div>
      
      {error && <p className="text-red-400 text-sm mt-1">{error}</p>}

      <Button 
        onClick={handleSaltPassword} 
        isLoading={isLoading}
        disabled={isLoading || !password || !salt}
        className="w-full mt-4"
      >
        {isLoading ? 'Salting...' : 'Salt & Hash Password'}
      </Button>

      {hashedPassword && (
        <div className="mt-6">
          <Input
            label="Salted & Hashed Password (Hex)"
            id="hashedPassword"
            type="text"
            value={hashedPassword}
            readOnly
            className="font-mono text-sm bg-slate-700 !border-slate-500 break-all"
            aria-label="Salted and Hashed Password"
          />
          <div className="mt-3">
            <CopyToClipboardButton textToCopy={hashedPassword} />
          </div>
        </div>
      )}
    </SectionCard>
  );
};
    