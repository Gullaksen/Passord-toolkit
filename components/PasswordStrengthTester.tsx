
import React, { useState, useCallback, useMemo } from 'react';
import { SectionCard } from './shared/SectionCard';
import { Input } from './shared/Input'; // Re-using shared Input
import { ChartBarIcon, EyeIcon, EyeSlashIcon, CheckIcon as FeedbackCheckIcon, ShieldLockIcon as FeedbackWarningIcon } from './shared/Icons'; // Renamed CheckIcon to avoid conflict

interface StrengthResult {
  score: number; // 0-100
  label: string;
  color: string; // Tailwind bg color class
  widthClass: string; // Tailwind width class
  feedback: { message: string, type: 'positive' | 'negative' }[];
}

const calculatePasswordStrength = (password: string): StrengthResult => {
  let score = 0;
  const feedback: { message: string, type: 'positive' | 'negative' }[] = [];
  let charTypes = 0;
  const length = password.length;

  if (length === 0) {
    return {
      score: 0,
      label: 'Start typing...',
      color: 'bg-slate-600',
      widthClass: 'w-0',
      feedback: [{ message: 'Enter a password to analyze its strength.', type: 'negative' }],
    };
  }

  // Length score
  if (length < 8) {
    score += length * 2; // Max 14 for length 7
    feedback.push({ message: `Too short. Recommended minimum 8 characters, ideally 12+. (Current: ${length})`, type: 'negative' });
  } else if (length < 12) {
    score += 25;
    feedback.push({ message: `Good start. Consider making it ${12 - length} characters longer for better strength.`, type: 'negative' });
  } else if (length < 16) {
    score += 40;
    feedback.push({ message: 'Good length!', type: 'positive' });
  } else {
    score += 50; // Max length score
    feedback.push({ message: 'Excellent length!', type: 'positive' });
  }

  // Character type checks
  if (/[a-z]/.test(password)) {
    score += 10;
    charTypes++;
    feedback.push({ message: 'Includes lowercase letters (a-z).', type: 'positive' });
  } else {
    feedback.push({ message: 'Add lowercase letters (a-z) for more strength.', type: 'negative' });
  }

  if (/[A-Z]/.test(password)) {
    score += 10;
    charTypes++;
    feedback.push({ message: 'Includes uppercase letters (A-Z).', type: 'positive' });
  } else {
    feedback.push({ message: 'Add uppercase letters (A-Z) for more strength.', type: 'negative' });
  }

  if (/[0-9]/.test(password)) {
    score += 10;
    charTypes++;
    feedback.push({ message: 'Includes numbers (0-9).', type: 'positive' });
  } else {
    feedback.push({ message: 'Add numbers (0-9) for more strength.', type: 'negative' });
  }

  if (/[^a-zA-Z0-9]/.test(password)) {
    score += 15; // Symbols get a bit more weight
    charTypes++;
    feedback.push({ message: 'Includes symbols (e.g., !@#$%).', type: 'positive' });
  } else {
    feedback.push({ message: 'Add symbols (e.g., !@#$%) for more strength.', type: 'negative' });
  }
  
  // Bonus for multiple character types
  if (charTypes === 1 && length >= 8) {
    score -= 10; // Penalty if only one type despite decent length
    feedback.push({ message: 'Uses only one type of character. Mix it up!', type: 'negative'});
  } else if (charTypes === 2) {
    score += 5;
  } else if (charTypes === 3) {
    score += 10;
     feedback.push({ message: 'Good mix of character types.', type: 'positive'});
  } else if (charTypes === 4) {
    score += 20;
    feedback.push({ message: 'Excellent mix of character types!', type: 'positive'});
  }

  score = Math.min(100, Math.max(0, score)); // Normalize score 0-100

  let label: string;
  let color: string;
  let widthClass: string;

  if (score === 0 && length > 0) { // If criteria met nothing but still score 0 (e.g. only 1 char)
    label = 'Very Weak';
    color = 'bg-red-600';
    widthClass = 'w-[10%]';
  } else if (score <= 25) {
    label = 'Very Weak';
    color = 'bg-red-600';
    widthClass = 'w-[20%]';
  } else if (score <= 50) {
    label = 'Weak';
    color = 'bg-orange-500';
    widthClass = 'w-[40%]';
  } else if (score <= 75) {
    label = 'Medium';
    color = 'bg-yellow-500';
    widthClass = 'w-[60%]';
  } else if (score <= 90) {
    label = 'Strong';
    color = 'bg-lime-500'; // Softer green
    widthClass = 'w-[80%]';
  } else { // score > 90
    label = 'Very Strong';
    color = 'bg-green-500';
    widthClass = 'w-full';
  }
  
  // Prioritize negative feedback
  const sortedFeedback = feedback.sort((a,b) => a.type === 'negative' ? -1 : 1);

  return { score, label, color, widthClass, feedback: sortedFeedback };
};


export const PasswordStrengthTester: React.FC = () => {
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const strengthDetails = useMemo(() => calculatePasswordStrength(password), [password]);

  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  }, []);

  const toggleShowPassword = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  return (
    <SectionCard title="Password Strength Analyzer" icon={<ChartBarIcon className="w-7 h-7" />}>
      <div className="space-y-4">
        <div>
          <label htmlFor="passwordToTest" className="block text-sm font-medium text-slate-300 mb-1">
            Test a Password
          </label>
          <div className="relative">
            <Input
              id="passwordToTest"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter password to test"
              aria-label="Password to test"
              className="pr-10" // Make space for the icon
            />
            <button
              type="button"
              onClick={toggleShowPassword}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-sky-400"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <span className="text-sm font-medium text-slate-300">Strength:</span>
            <span className={`text-sm font-semibold ${
              strengthDetails.label === 'Very Weak' || strengthDetails.label === 'Weak' ? 'text-red-400' :
              strengthDetails.label === 'Medium' ? 'text-yellow-400' : 'text-green-400'
            }`}>
              {strengthDetails.label}
            </span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3 shadow-inner">
            <div 
              className={`h-3 rounded-full ${strengthDetails.color} ${strengthDetails.widthClass} transition-all duration-300 ease-out`}
              role="progressbar"
              aria-valuenow={strengthDetails.score}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Password strength: ${strengthDetails.label}`}
            ></div>
          </div>
        </div>

        {password.length > 0 && strengthDetails.feedback.length > 0 && (
          <div className="mt-4 space-y-2">
            <h4 className="text-sm font-semibold text-slate-200">Feedback & Suggestions:</h4>
            <ul className="list-none space-y-1.5 pl-1">
              {strengthDetails.feedback.slice(0, 4).map((item, index) => ( // Show top 4 feedback items
                <li key={index} className={`flex items-start text-xs ${item.type === 'positive' ? 'text-green-400' : 'text-yellow-400'}`}>
                  {item.type === 'positive' ? 
                    <FeedbackCheckIcon className="w-3.5 h-3.5 mr-1.5 mt-0.5 flex-shrink-0 text-green-500" /> : 
                    <FeedbackWarningIcon className="w-3.5 h-3.5 mr-1.5 mt-0.5 flex-shrink-0 text-yellow-500" /> 
                  }
                  <span>{item.message}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </SectionCard>
  );
};
