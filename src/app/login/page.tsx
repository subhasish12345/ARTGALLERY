
"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signInWithEmailAndPassword, sendPasswordResetEmail, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, Facebook, Instagram, Linkedin, Phone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import './login.css';

const GoogleIcon = () => (
  <svg className="h-6 w-6" viewBox="0 0 24 24">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(1, { message: 'Password is required' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<string | null>(null);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [resetNotification, setResetNotification] = useState<string | null>(null);
  
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      window.location.href = '/';
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'phone') => {
    setSocialLoading(provider);
    try {
      if (provider === 'google') {
        await signInWithPopup(auth, googleProvider);
        window.location.href = '/';
      }
    } catch (error: any) {
        toast({
            variant: 'destructive',
            title: 'Uh oh! Something went wrong.',
            description: error.message,
        });
    } finally {
        setSocialLoading(null);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetNotification(null);
    if (!resetEmail) {
      toast({
        variant: 'destructive',
        title: 'Email required',
        description: 'Please enter your email address.',
      });
      return;
    }
    setResetLoading(true);
    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setResetNotification('Please check your inbox (and spam folder) for the reset link.');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: error.message,
      });
    } finally {
      setResetLoading(false);
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <div className="flex min-h-[calc(100vh-128px)] items-center justify-center p-4">
      <div className="form-wrapper">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="form">
            <div id="login-area">
              <p>LOGIN</p>
              <p id="behind">Log in to your account</p>
            </div>
            
            <div id="email-area">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormControl>
                      <input placeholder="EMAIL" className="input" type="text" {...field} />
                    </FormControl>
                    <FormMessage className="form-message" />
                  </FormItem>
                )}
              />
            </div>

            <div id="password-area">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormControl>
                      <input placeholder="PASSWORD" className="input" type="password" {...field} />
                    </FormControl>
                    <FormMessage className="form-message"/>
                  </FormItem>
                )}
              />
              <Dialog onOpenChange={() => setResetNotification(null)}>
                <DialogTrigger asChild>
                   <a href="#" className="forgot-password">Forgot password?</a>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Reset Password</DialogTitle>
                    <DialogDescription>
                      Enter your email address and we&apos;ll send you a link to reset your password.
                    </DialogDescription>
                  </DialogHeader>
                   {resetNotification && (
                    <Alert variant="default" className="border-green-500 text-green-700">
                      <CheckCircle className="h-4 w-4 !text-green-500" />
                      <AlertDescription>
                        {resetNotification}
                      </AlertDescription>
                    </Alert>
                  )}
                  <form onSubmit={handlePasswordReset} className="space-y-4">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                    />
                    <DialogFooter>
                      <Button type="submit" disabled={resetLoading} className="w-full">
                        {resetLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Send Reset Link
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div id="footer-area">
              <button type="submit" disabled={loading}>
                 {loading ? <Loader2 className="mx-auto h-4 w-4 animate-spin" /> : 'Log In'}
              </button>
              <div id="text-inside">
                <p>Don&apos;t have an account?</p>
                <Link href="/signup" id="link">Sign Up</Link>
              </div>
            </div>

            <div id="social-area">
                <p>Or continue with</p>
                <div id="link-circle">
                    <button type="button" onClick={() => handleSocialLogin('google')} disabled={!!socialLoading}>
                        {socialLoading === 'google' ? <Loader2 className="animate-spin" /> : <GoogleIcon />}
                    </button>
                    <button type="button" disabled>
                        <Phone />
                    </button>
                </div>
            </div>


            <div id="background-color" />
            <div id="whitefilter" />
          </form>
        </Form>
      </div>
    </div>
  );
}
