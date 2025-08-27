
import { HASH_ALGORITHM } from '../constants';

export const generateSalt = (byteLength: number = 16): string => {
  const array = new Uint8Array(byteLength);
  window.crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

export const hashPassword = async (password: string, salt: string): Promise<string> => {
  if (!password) {
    throw new Error("Password cannot be empty.");
  }
  if (!salt) {
    throw new Error("Salt cannot be empty.");
  }
  
  const encoder = new TextEncoder();
  // Consistent concatenation order is important.
  // Using a separator helps prevent some collision attacks, though less critical with strong hash + salt.
  const dataToHash = encoder.encode(salt + "::" + password); 

  try {
    const hashBuffer = await window.crypto.subtle.digest(HASH_ALGORITHM, dataToHash);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  } catch (error) {
    console.error('Hashing error:', error);
    throw new Error('Failed to hash password. See console for details.');
  }
};
    