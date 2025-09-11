
"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { createUserWithEmailAndPassword, updateProfile, sendEmailVerification } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import '../login/login.css'; // Re-using the same CSS for consistency


const signupSchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const [loading, setLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true)
  }, [])

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    setLoading(true);
    setNotification(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );
      await updateProfile(userCredential.user, {
        displayName: data.name,
      });
      await sendEmailVerification(userCredential.user);
      
      setNotification("We've sent a verification link to your email address. Please check your inbox (and spam folder) to activate your account. You can now log in.");
      form.reset();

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

  if (!isClient) {
    return null;
  }

  return (
    <div className="flex min-h-[calc(100vh-128px)] items-center justify-center p-4">
       <div className="form-wrapper">
          {notification && (
            <Alert variant="default" className="absolute -top-24 w-full max-w-sm border-green-500 text-green-700 bg-white z-10">
              <CheckCircle className="h-4 w-4 !text-green-500" />
              <AlertTitle>Verification Email Sent!</AlertTitle>
              <AlertDescription>
                {notification}
              </AlertDescription>
            </Alert>
          )}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="form signup-form">
            <div id="login-area">
              <p>SIGN UP</p>
              <p id="behind">Create your account</p>
            </div>
            
            <div id="name-area">
               <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormControl>
                      <input placeholder="NAME" className="input" type="text" {...field} />
                    </FormControl>
                    <FormMessage className="form-message" />
                  </FormItem>
                )}
              />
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
            </div>

            <div id="footer-area">
              <button type="submit" disabled={loading}>
                 {loading ? <Loader2 className="mx-auto h-4 w-4 animate-spin" /> : 'Create Account'}
              </button>
              <div id="text-inside">
                <p>Already have an account?</p>
                <Link href="/login" id="link">Log In</Link>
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
