"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

const withGuest = (WrappedComponent) => {
  const GuestComponent = (props) => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      const userId = Cookies.get('userId');

      if (userId) {
        // If a session cookie IS found, it means the user is logged in.
        // Redirect them to the dashboard.
        router.replace('/dashboard'); 
      } else {
        // If no cookie is found, the user is a guest.
        // Allow them to see the page (e.g., the login form).
        setIsLoading(false);
      }
    }, [router]);

    if (isLoading) {
      // Show a loader while we check for the cookie
      return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    // If not authenticated, render the wrapped guest component (e.g., Login Page)
    return <WrappedComponent {...props} />;
  };

  GuestComponent.displayName = `withGuest(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return GuestComponent;
};

export default withGuest;