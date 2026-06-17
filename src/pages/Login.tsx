import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FirebaseError } from 'firebase/app';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

type FormErrors = {
  name?: string;
  email?: string;
  password?: string;
};

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signIn, signUp, authReady, currentUser } = useAuth();
  const navigate = useNavigate();

  const inputStyle = "w-full border-b border-beige bg-transparent py-3 text-sm outline-none focus:border-warm-black transition-colors placeholder:text-warm-gray/50";
  const errorStyle = "mt-2 text-xs text-red-700";

  const validateForm = () => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const password = form.password;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!isLogin && !trimmedName) {
      nextErrors.name = 'Enter your full name.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Enter your email address.';
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Enter your password.';
    } else if (!isLogin) {
      if (password.length < 8) {
        nextErrors.password = 'Use at least 8 characters.';
      } else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
        nextErrors.password = 'Use uppercase, lowercase, and a number.';
      }
    }

    return nextErrors;
  };

  const getAuthErrorMessage = (error: unknown) => {
    if (error instanceof FirebaseError) {
      if (error.code === 'auth/email-already-in-use') return 'An account already exists with this email.';
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password') return 'Email or password is incorrect.';
      if (error.code === 'auth/user-not-found') return 'No account was found with this email.';
      if (error.code === 'auth/weak-password') return 'Password is too weak.';
      if (error.code === 'auth/too-many-requests') return 'Too many attempts. Please wait a moment and try again.';
    }

    if (error instanceof Error) return error.message;
    return 'Something went wrong. Please try again.';
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setMessage('');
      return;
    }

    if (!authReady) {
      setMessage('Firebase is not configured yet. Add your Firebase values to .env.local, then restart npm.cmd start.');
      return;
    }

    setSubmitting(true);
    setMessage('');

    try {
      if (isLogin) {
        await signIn(form.email.trim(), form.password);
      } else {
        await signUp(form.name.trim(), form.email.trim(), form.password);
      }
      navigate('/');
    } catch (error) {
      setMessage(getAuthErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const updateForm = (field: keyof typeof form, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
    setMessage('');
  };

  const switchMode = (nextIsLogin: boolean) => {
    setIsLogin(nextIsLogin);
    setErrors({});
    setMessage('');
  };

  if (currentUser) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="w-full max-w-md text-center">
          <Link to="/" className="font-display text-3xl text-warm-black tracking-widest">LUMINA</Link>
          <h1 className="font-display text-3xl text-warm-black mt-10 mb-3">You're signed in</h1>
          <p className="text-sm text-warm-gray mb-8">{currentUser.displayName || currentUser.email}</p>
          <Link to="/" className="inline-block bg-warm-black text-white text-xs tracking-widest px-10 py-4 hover:bg-warm-gray transition-colors">
            CONTINUE SHOPPING
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
        className="w-full max-w-md">

        <div className="text-center mb-10">
          <Link to="/" className="font-display text-3xl text-warm-black tracking-widest">LUMINA</Link>
          <p className="text-warm-gray text-sm mt-2">{isLogin ? 'Welcome back' : 'Create your account'}</p>
        </div>

        <div className="flex mb-8 border-b border-beige">
          <button type="button" onClick={() => switchMode(true)}
            className={`flex-1 pb-3 text-xs tracking-widest transition-colors ${isLogin ? 'border-b-2 border-warm-black text-warm-black' : 'text-warm-gray'}`}>
            SIGN IN
          </button>
          <button type="button" onClick={() => switchMode(false)}
            className={`flex-1 pb-3 text-xs tracking-widest transition-colors ${!isLogin ? 'border-b-2 border-warm-black text-warm-black' : 'text-warm-gray'}`}>
            CREATE ACCOUNT
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {!isLogin && (
            <div>
              <label htmlFor="name" className="text-xs tracking-widest text-warm-gray">FULL NAME</label>
              <input
                id="name"
                value={form.name}
                onChange={e => updateForm('name', e.target.value)}
                className={inputStyle} placeholder="Your name" />
              {errors.name && <p className={errorStyle}>{errors.name}</p>}
            </div>
          )}
          <div>
            <label htmlFor="email" className="text-xs tracking-widest text-warm-gray">EMAIL</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={e => updateForm('email', e.target.value)}
              className={inputStyle} placeholder="you@email.com" />
            {errors.email && <p className={errorStyle}>{errors.email}</p>}
          </div>
          <div className="relative">
            <label htmlFor="password" className="text-xs tracking-widest text-warm-gray">PASSWORD</label>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={e => updateForm('password', e.target.value)}
              className={inputStyle} placeholder="Password" />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 bottom-3 text-warm-gray hover:text-warm-black transition-colors">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
            {errors.password && <p className={errorStyle}>{errors.password}</p>}
          </div>

          {isLogin && (
            <div className="text-right">
              <button type="button" className="text-xs tracking-widest text-warm-gray hover:text-warm-black transition-colors border-b border-warm-gray pb-0.5">
                FORGOT PASSWORD?
              </button>
            </div>
          )}

          {message && (
            <p className="bg-cream border border-beige px-4 py-3 text-sm text-warm-black">{message}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-warm-black text-white text-xs tracking-widest py-4 hover:bg-warm-gray transition-colors mt-4 disabled:bg-warm-gray disabled:cursor-not-allowed">
            {submitting ? 'PLEASE WAIT...' : isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
          </button>
        </form>

        <p className="text-center text-xs text-warm-gray mt-8">
          By continuing, you agree to LUMINA's{' '}
          <span className="border-b border-warm-gray cursor-pointer hover:text-warm-black transition-colors">Terms</span>
          {' '}and{' '}
          <span className="border-b border-warm-gray cursor-pointer hover:text-warm-black transition-colors">Privacy Policy</span>
        </p>
      </motion.div>
    </div>
  );
}
