// pages/reset-password.tsx
import React, { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

interface PasswordData {
  newPassword: string;
  confirmPassword: string;
  token: string;
}

interface FormErrors {
  newPassword?: string;
  confirmPassword?: string;
}

const ResetPassword = () => {
  const [passwordData, setPasswordData] = useState<PasswordData>({
    newPassword: '',
    confirmPassword: '',
    token: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  
  const router = useRouter();

  useEffect(() => {
    if (router.query.token) {
      setPasswordData(prev => ({
        ...prev,
        token: router.query.token as string,
      }));
    }
  }, [router.query.token]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData({ ...passwordData, [name]: value });
    
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormErrors];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};
    
    if (!passwordData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (passwordData.newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters';
    }
    
    if (!passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:3001/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify(passwordData),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (data.message === 'Password reset successful') {
        setSuccess(true);
      } else {
        setErrors({ newPassword: data.message || 'Error resetting password' });
      }
    } catch (error) {
      setErrors({ newPassword: 'Network error. Please try again.' });
      console.error('Error during password reset:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6">
      <Head>
        <title>Reset Password | Next Auth</title>
        <meta name="description" content="Reset your password" />
      </Head>
      
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-[#df321b] p-3 rounded-2xl shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Reset Your Password
          </h1>
          {!success && (
            <p className="text-gray-600">
              Create a new password for your account
            </p>
          )}
        </div>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <div className="p-6 sm:p-8">
            {success ? (
              <div className="text-center py-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Password Reset!</h3>
                <p className="text-gray-700 mb-6">
                  Your password has been successfully updated.
                </p>
                <button
                  onClick={() => router.push('/authentication/login')}
                  className="btn w-full bg-[#df321b] hover:bg-[#c42c18] text-white font-bold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-[1.02] shadow-md"
                >
                  Sign In Now
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* New Password */}
                <div>
                  <label htmlFor="newPassword" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                    New Password <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="password"
                    id="newPassword"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`input w-full text-black ${errors.newPassword ? 'input-error border-red-500' : 'border-gray-300 focus:border-[#df321b]'}`}
                    style={{ backgroundColor: '#f9fafb' }}
                  />
                  {errors.newPassword && (
                    <p className="mt-1 text-sm text-red-600 font-medium">{errors.newPassword}</p>
                  )}
                  <p className="mt-1 text-xs text-gray-600">At least 6 characters</p>
                </div>
                
                {/* Confirm Password */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                    Confirm Password <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`input w-full text-black ${errors.confirmPassword ? 'input-error border-red-500' : 'border-gray-300 focus:border-[#df321b]'}`}
                    style={{ backgroundColor: '#f9fafb' }}
                  />
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600 font-medium">{errors.confirmPassword}</p>
                  )}
                </div>
                
                {/* Hidden token field */}
                <input type="hidden" name="token" value={passwordData.token} />
                
                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn w-full bg-[#df321b] hover:bg-[#c42c18] text-white font-bold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-[1.02] shadow-md"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Resetting...
                      </span>
                    ) : 'Reset Password'}
                  </button>
                </div>
              </form>
            )}
            
            {!success && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-center text-sm text-gray-600">
                  Remember your password?{' '}
                  <button 
                    onClick={() => router.push('/login')}
                    className="font-medium text-[#df321b] hover:text-[#a82a1a]"
                  >
                    Sign in
                  </button>
                </p>
                <p className="mt-4 text-center text-sm text-gray-600">
                  Having trouble? Contact our{' '}
                  <a href="#" className="font-medium text-[#df321b] hover:text-[#a82a1a]">
                    support team
                  </a>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;