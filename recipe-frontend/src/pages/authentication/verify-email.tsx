import React, { useState, FormEvent, ChangeEvent } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

const VerifyEmail: React.FC = () => {
  const router = useRouter();
  const { email } = router.query as { email?: string };
  const [otp, setOtp] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>('');

  const handleOtpChange = (e: ChangeEvent<HTMLInputElement>) => {
    setOtp(e.target.value);
    if (error) setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!email) {
      setError("Email is missing");
      return;
    }
    
    if (!otp) {
      setError("Please enter the OTP");
      return;
    }
    
    if (otp.length !== 6) {
      setError("OTP must be 6 digits");
      return;
    }

    setIsSubmitting(true);
    setError('');

    const otpData = {
      email: email,
      otp: otp,
    };

    try {
      const response = await fetch('http://localhost:3001/auth/verify-email-otp', {
        method: 'POST',
        body: JSON.stringify(otpData),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      if (data.message) {
        alert(data.message);
        router.push('/authentication/login');
      } else {
        setError(data.error || 'Error during OTP verification');
      }
    } catch (err) {
      setError('Network error during verification');
      console.error('Error during OTP verification:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6">
      <Head>
        <title>Verify Email | Next Auth</title>
        <meta name="description" content="Verify your email address" />
      </Head>
      
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-[#df321b] p-3 rounded-2xl shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Verify Your Email
          </h1>
          <p className="text-gray-600">
            We've sent a 6-digit code to your email address
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <div className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Display */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email || ''}
                  readOnly
                  className="input w-full text-black border-gray-300 bg-gray-100 cursor-not-allowed"
                  style={{ backgroundColor: '#f9fafb' }}
                />
              </div>
              
              {/* OTP Field */}
              <div>
                <label htmlFor="otp" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                  Verification Code <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="otp"
                  name="otp"
                  value={otp}
                  onChange={handleOtpChange}
                  placeholder="Enter 6-digit code"
                  maxLength={6}
                  className={`input w-full text-black ${error ? 'input-error border-red-500' : 'border-gray-300 focus:border-[#df321b]'}`}
                  style={{ backgroundColor: '#f9fafb' }}
                />
                {error && (
                  <p className="mt-1 text-sm text-red-600 font-medium">{error}</p>
                )}
                <p className="mt-1 text-xs text-gray-600">Check your email for the verification code</p>
              </div>
              
              {/* Verify Button */}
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
                      Verifying...
                    </span>
                  ) : 'Verify Email'}
                </button>
              </div>
            </form>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-center text-sm text-gray-600">
                Didn't receive the code?{' '}
                <button 
                  className="font-medium text-[#df321b] hover:text-[#a82a1a]"
                  onClick={() => alert('Resend functionality would go here')}
                >
                  Resend Code
                </button>
              </p>
              <p className="mt-4 text-center text-sm text-gray-600">
                Having trouble? Contact our{' '}
                <a href="#" className="font-medium text-[#df321b] hover:text-[#a82a1a]">
                  support team
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;