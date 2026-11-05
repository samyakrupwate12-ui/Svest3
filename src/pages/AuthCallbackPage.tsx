import BrandLogo from '../components/BrandLogo';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { CircleAlert as AlertCircle } from 'lucide-react';

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const processAuth = async () => {
      try {
        // 1. Inspect URL parameters for OAuth errors
        const searchParams = new URLSearchParams(window.location.search);
        const hash = window.location.hash.replace(/^#/, '');
        const hashParams = new URLSearchParams(hash);

        const errorDesc =
          searchParams.get('error_description') ||
          searchParams.get('error') ||
          hashParams.get('error_description') ||
          hashParams.get('error');

        if (errorDesc) {
          throw new Error(errorDesc);
        }

        // 2. Check if a session already exists or has been detected from URL
        const { data: initialData, error: initialError } = await supabase.auth.getSession();
        if (initialError) throw initialError;

        if (initialData.session) {
          if (isMounted) {
            navigate('/select', { replace: true });
          }
          return;
        }

        // 3. If PKCE code is in the query params and not yet exchanged
        const code = searchParams.get('code');
        if (code) {
          const { data: exchangeData, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
          if (exchangeError) {
            // Check if already exchanged or valid session exists
            const { data: retryData } = await supabase.auth.getSession();
            if (retryData.session) {
              if (isMounted) {
                navigate('/select', { replace: true });
              }
              return;
            }
            throw exchangeError;
          }

          if (exchangeData.session && isMounted) {
            navigate('/select', { replace: true });
            return;
          }
        }

        // 4. Wait for onAuthStateChange if hash fragment is being processed
        const authSubscription = supabase.auth.onAuthStateChange((event, session) => {
          if ((event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') && session && isMounted) {
            navigate('/select', { replace: true });
          }
        });

        // 5. Final check with a short fallback delay to allow token processing
        const timer = setTimeout(async () => {
          if (!isMounted) return;
          const { data: finalData } = await supabase.auth.getSession();
          if (finalData.session) {
            navigate('/select', { replace: true });
          } else {
            navigate('/login', { replace: true });
          }
        }, 1500);

        return () => {
          clearTimeout(timer);
          authSubscription.data.subscription.unsubscribe();
        };
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Google authentication failed';
        if (isMounted) {
          setErrorMessage(message);
          setTimeout(() => {
            navigate(`/login?error=${encodeURIComponent(message)}`, { replace: true });
          }, 1800);
        }
      }
    };

    processAuth();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center p-6 transition-colors">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 max-w-sm w-full text-center shadow-sm dark:shadow-none">
        <div className="flex justify-center mb-6"><BrandLogo /></div>
        {errorMessage ? (
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto">
              <AlertCircle size={24} />
            </div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Authentication Failed</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{errorMessage}</p>
            <p className="text-[11px] text-gray-400 dark:text-gray-500">Redirecting to login...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Completing Sign-In</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Verifying your Google session and preparing SVEST...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

