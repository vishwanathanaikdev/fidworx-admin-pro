"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

const withAuth = (WrappedComponent) => {
  const AuthComponent = (props) => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      const userId = Cookies.get('userId');

      if (!userId) {
        // If the cookie is not found, redirect to the login page
        router.replace('/login');
      } else {
        // If the cookie is found, we can stop loading and show the page
        setIsLoading(false);
      }
    }, [router]);

    if (isLoading) {
      // You can return a loader/spinner component here
      return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    // If authenticated, render the wrapped component
    return <WrappedComponent {...props} />;
  };

  AuthComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return AuthComponent;
};

export default withAuth;