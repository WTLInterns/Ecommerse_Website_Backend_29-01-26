'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiCheckCircle, FiHome } from 'react-icons/fi';

export default function GoogleAuthSuccess() {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This page will be called after successful Google OAuth
    // The backend should redirect here with user data and token
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    const userParam = urlParams.get('user');

    if (token && userParam) {
      try {
        const user = JSON.parse(decodeURIComponent(userParam));
        
        // Store in localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        setUserData(user);
        setLoading(false);

        // Redirect to home page after 2 seconds
        setTimeout(() => {
          router.push('/');
        }, 2000);

      } catch (error) {
        console.error('Error parsing user data:', error);
        setLoading(false);
        // Redirect to home page on error
        setTimeout(() => {
          router.push('/');
        }, 2000);
      }
    } else {
      setLoading(false);
      // Redirect to home page if no data
      setTimeout(() => {
        router.push('/');
      }, 2000);
    }
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin"></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Completing Authentication</h2>
            <p className="text-gray-600">Please wait while we set up your account...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-4">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <FiCheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome!</h2>
          
          {userData && (
            <div className="mb-6">
              <p className="text-gray-600 mb-2">
                Successfully authenticated as:
              </p>
              <div className="flex items-center justify-center space-x-2">
                {userData.picture && (
                  <img 
                    src={userData.picture} 
                    alt="Profile" 
                    className="w-10 h-10 rounded-full"
                  />
                )}
                <p className="font-medium text-gray-900">
                  {userData.firstName || userData.given_name} {userData.lastName || userData.family_name}
                </p>
              </div>
              <p className="text-sm text-gray-500 mt-1">{userData.email}</p>
            </div>
          )}
          
          <p className="text-gray-600 mb-6">
            Redirecting you to the home page...
          </p>
          
          <button
            onClick={() => router.push('/')}
            className="inline-flex items-center px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors duration-200"
          >
            <FiHome className="w-4 h-4 mr-2" />
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}
