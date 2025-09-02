import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would handle sending a reset password email
    console.log('Reset password requested for:', email);
    setSubmitted(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <img 
              src="/connect2collegelogo.webp" 
              alt="Connect2College Logo" 
              className="h-16 w-auto"
            />
          </div>
          
          <div className="text-center mb-6">
            <h2 className="uppercase tracking-wide text-primary font-semibold text-xl mb-1">
              Forgot Password
            </h2>
            <p className="text-gray-500">
              {!submitted 
                ? "Enter your email and we'll send you a link to reset your password" 
                : "Check your email for a password reset link"}
            </p>
          </div>
          
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                  Send Reset Link
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center bg-green-50 p-6 rounded-lg border border-green-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-green-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-lg font-medium text-green-800 mb-2">Email Sent!</h3>
              <p className="text-green-600 mb-4">
                We've sent a password reset link to {email}. Please check your inbox and follow the instructions.
              </p>
              <p className="text-sm text-green-500">
                Didn't receive an email? Check your spam folder or <button className="underline" onClick={() => setSubmitted(false)}>try again</button>
              </p>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              <Link to="/login" className="font-medium text-primary hover:text-primary-dark">
                ← Back to Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
