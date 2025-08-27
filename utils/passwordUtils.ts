
import { PasswordOptions } from '../types';
import { UPPERCASE_CHARS, LOWERCASE_CHARS, NUMBER_CHARS, SYMBOL_CHARS } from '../constants';

export const generatePassword = (options: PasswordOptions): string => {
  const { length, includeUppercase, includeLowercase, includeNumbers, includeSymbols } = options;

  let charset = '';
  const guaranteedChars: string[] = [];

  if (includeUppercase) {
    charset += UPPERCASE_CHARS;
    guaranteedChars.push(UPPERCASE_CHARS[Math.floor(Math.random() * UPPERCASE_CHARS.length)]);
  }
  if (includeLowercase) {
    charset += LOWERCASE_CHARS;
    guaranteedChars.push(LOWERCASE_CHARS[Math.floor(Math.random() * LOWERCASE_CHARS.length)]);
  }
  if (includeNumbers) {
    charset += NUMBER_CHARS;
    guaranteedChars.push(NUMBER_CHARS[Math.floor(Math.random() * NUMBER_CHARS.length)]);
  }
  if (includeSymbols) {
    charset += SYMBOL_CHARS;
    guaranteedChars.push(SYMBOL_CHARS[Math.floor(Math.random() * SYMBOL_CHARS.length)]);
  }

  if (charset === '') {
    return 'Select at least one character type.';
  }
  
  if (length < guaranteedChars.length) {
    return 'Length too short for selected types.';
  }

  let password = '';
  for (let i = 0; i < length - guaranteedChars.length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }

  // Add guaranteed characters and shuffle
  let finalPasswordArray = (password + guaranteedChars.join('')).split('');
  for (let i = finalPasswordArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [finalPasswordArray[i], finalPasswordArray[j]] = [finalPasswordArray[j], finalPasswordArray[i]];
  }
  
  return finalPasswordArray.join('');
};
    