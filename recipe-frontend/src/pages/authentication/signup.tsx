// pages/signup.tsx
import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  roles: string[];
  agreeToTerms: boolean;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  agreeToTerms?: string;
}

function Signup() {
  const [userData, setUserData] = useState<UserData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    roles: ['user'],
    agreeToTerms: false,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  
  const router = useRouter();

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
    
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormErrors];
        return newErrors;
      });
    }
  };

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUserData({ ...userData, agreeToTerms: e.target.checked });
    
    if (errors.agreeToTerms) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.agreeToTerms;
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};
    
    if (!userData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!userData.lastName.trim()) newErrors.lastName = 'Last name is required';
    
    if (!userData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(userData.email)) newErrors.email = 'Email is invalid';
    
    if (!userData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10,15}$/.test(userData.phone.replace(/\D/g, ''))) 
      newErrors.phone = 'Phone number must be 10-15 digits';
    
    if (!userData.password) newErrors.password = 'Password is required';
    else if (userData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    
    if (userData.password !== userData.confirmPassword) 
      newErrors.confirmPassword = 'Passwords do not match';
    
    if (!userData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:3001/auth/signup', {
        method: 'POST',
        body: JSON.stringify(userData),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      if (data.message) {
        router.push(`/authentication/verify-email?email=${userData.email}`);
      } else {
        alert('Error during signup: ' + (data.error || 'Unknown error'));
      }
    } catch (error: any) {
      alert('Network error: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6">
      <Head>
        <title>Create Account | Next Auth</title>
        <meta name="description" content="Create a new account to get started" />
      </Head>
      
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-[#df321b] p-3 rounded-2xl shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Create Your Account
          </h1>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <div className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* First Name */}
              <div>
                <label htmlFor="firstName" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                  First Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={userData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className={`input w-full text-black ${errors.firstName ? 'input-error border-red-500' : 'border-gray-300 focus:border-[#df321b]'}`}
                  style={{ backgroundColor: '#f9fafb' }}
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-600 font-medium">{errors.firstName}</p>
                )}
              </div>
              
              {/* Last Name */}
              <div>
                <label htmlFor="lastName" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                  Last Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={userData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className={`input w-full text-black ${errors.lastName ? 'input-error border-red-500' : 'border-gray-300 focus:border-[#df321b]'}`}
                  style={{ backgroundColor: '#f9fafb' }}
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-600 font-medium">{errors.lastName}</p>
                )}
              </div>
              
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={userData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`input w-full text-black ${errors.email ? 'input-error border-red-500' : 'border-gray-300 focus:border-[#df321b]'}`}
                  style={{ backgroundColor: '#f9fafb' }}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600 font-medium">{errors.email}</p>
                )}
              </div>
              
              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={userData.phone}
                  onChange={handleChange}
                  placeholder="1234567890"
                  className={`input w-full text-black ${errors.phone ? 'input-error border-red-500' : 'border-gray-300 focus:border-[#df321b]'}`}
                  style={{ backgroundColor: '#f9fafb' }}
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600 font-medium">{errors.phone}</p>
                )}
              </div>
              
              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                  Password <span className="text-red-600">*</span>
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={userData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`input w-full text-black ${errors.password ? 'input-error border-red-500' : 'border-gray-300 focus:border-[#df321b]'}`}
                  style={{ backgroundColor: '#f9fafb' }}
                />
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600 font-medium">{errors.password}</p>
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
                  value={userData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`input w-full text-black ${errors.confirmPassword ? 'input-error border-red-500' : 'border-gray-300 focus:border-[#df321b]'}`}
                  style={{ backgroundColor: '#f9fafb' }}
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-600 font-medium">{errors.confirmPassword}</p>
                )}
              </div>
              
              {/* Role Selection */}
              <div>
                <label htmlFor="roles" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                  Role
                </label>
                <select
                  id="roles"
                  name="roles"
                  value={userData.roles[0]}
                  onChange={handleChange}
                  className="select w-full border-gray-300 focus:border-[#df321b] text-black"
                  style={{ backgroundColor: '#f9fafb' }}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="editor">Editor</option>
                  <option value="moderator">Moderator</option>
                  <option value="guest">Guest</option>
                </select>
              </div>
              
              {/* Terms and Conditions */}
              <div className="pt-3">
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="agreeToTerms"
                      name="agreeToTerms"
                      type="checkbox"
                      checked={userData.agreeToTerms}
                      onChange={handleCheckboxChange}
                      className={`checkbox ${errors.agreeToTerms ? 'checkbox-error border-red-500' : 'border-gray-300'}`}
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="agreeToTerms" className="font-semibold text-gray-900 tracking-wide">
                      I agree to the{' '}
                      <a href="#" className="text-[#df321b] hover:text-[#a82a1a] font-semibold">
                        Terms and Conditions
                      </a>
                    </label>
                    <p className="text-gray-600 mt-1">
                      By creating an account, you agree to our terms of service and privacy policy.
                    </p>
                    {errors.agreeToTerms && (
                      <p className="mt-1 text-sm text-red-600 font-medium">{errors.agreeToTerms}</p>
                    )}
                  </div>
                </div>
              </div>
              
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
                      Creating Account...
                    </span>
                  ) : 'Create Account'}
                </button>
              </div>
            </form>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-center text-sm text-gray-600">
                Already have an account?{' '}
                <a href="./login" className="font-medium text-[#df321b] hover:text-[#a82a1a]">
                  Sign in
                </a>
              </p>
              <p className="mt-4 text-center text-sm text-gray-600">
                By signing up, you agree to our{' '}
                <a href="#" className="font-medium text-[#df321b] hover:text-[#a82a1a]">
                  Privacy Policy
                </a>{' '}
                and{' '}
                <a href="#" className="font-medium text-[#df321b] hover:text-[#a82a1a]">
                  Cookie Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;