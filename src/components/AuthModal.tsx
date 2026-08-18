import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'framer-motion';
import {
  X,
  Layers,
  ArrowRight,
  ShieldCheck,
  Mail,
  Lock,
  User as UserIcon,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../hooks/useAuth';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'signin' | 'signup';
  planName?: string;
  onClose: () => void;
  onSuccess?: (message: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'signup',
  planName,
  onClose,
  onSuccess
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { signIn, signUp } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(0);

  // Sync mode when initialMode prop changes
  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

  // Reset form errors and fields when modal opens or mode changes
  useEffect(() => {
    if (isOpen) {
      setErrors({});
      setAuthSuccess(false);
    } else {
      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setErrors({});
      setAuthSuccess(false);
      setShowPassword(false);
      setShowConfirmPassword(false);
    }
  }, [isOpen, mode]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  // Real-time password requirement evaluations for Sign Up
  const hasMinLength = password.length >= 6;
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const isPasswordMatch = confirmPassword.length > 0 && confirmPassword === password;
  const isPasswordMismatch = confirmPassword.length > 0 && confirmPassword !== password;

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (mode === 'signup') {
      if (!name.trim()) {
        newErrors.name = 'Full name is required';
      } else if (name.trim().length < 2) {
        newErrors.name = 'Name must be at least 2 characters';
      }
    }

    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (mode === 'signup') {
      if (!confirmPassword) {
        newErrors.confirmPassword = 'Confirm password is required';
      } else if (confirmPassword !== password) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setShakeTrigger((prev) => prev + 1);
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      if (mode === 'signup') {
        await signUp({
          name: name.trim(),
          email: email.trim(),
          password,
          confirmPassword,
          plan: planName || 'Growth Plan'
        });

        try {
          confetti({
            particleCount: 50,
            spread: 55,
            origin: { y: 0.6 }
          });
        } catch {
          // ignore
        }

        setAuthSuccess(true);
        setIsSubmitting(false);

        // Smooth transition to Sign In
        setTimeout(() => {
          setAuthSuccess(false);
          setMode('signin');
          setPassword('');
          setConfirmPassword('');
          setErrors({ general: undefined });
        }, 1400);
      } else {
        const loggedInUser = await signIn({
          email: email.trim(),
          password
        });

        setAuthSuccess(true);
        setIsSubmitting(false);

        // Short transition to Dashboard
        setTimeout(() => {
          if (onSuccess) {
            onSuccess(`Welcome back, ${loggedInUser.name.split(' ')[0]}!`);
          }
          onClose();
        }, 800);
      }
    } catch (err: unknown) {
      setIsSubmitting(false);
      setShakeTrigger((prev) => prev + 1);
      const message = err instanceof Error ? err.message : 'Authentication failed. Please check your credentials.';
      setErrors((prev) => ({ ...prev, general: message }));
    }
  };

  const switchMode = (newMode: 'signin' | 'signup') => {
    setMode(newMode);
    setErrors({});
    setAuthSuccess(false);
  };

  // Form Stagger Animation Variants
  const formContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
        delayChildren: 0.08
      }
    }
  };

  const formItemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: 'easeOut' as const }
    }
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'signin' ? 'Sign In Dialog' : 'Sign Up Dialog'}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/70 backdrop-blur-md overflow-y-auto"
        onClick={() => {
          if (!isSubmitting) onClose();
        }}
      >
        {/* Subtle Ambient Decorative Glowing Shapes */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.15, 1],
                  opacity: [0.15, 0.25, 0.15],
                  rotate: [0, 90, 0]
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#F97316] filter blur-3xl pointer-events-none"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.2, 1],
                  opacity: [0.12, 0.22, 0.12],
                  rotate: [0, -90, 0]
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#2563EB] filter blur-3xl pointer-events-none"
        />

        {/* Authentication Card with Shake Animation on Error */}
        <motion.div
          key={`card-${shakeTrigger}`}
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            x: shakeTrigger > 0 ? [0, -4, 4, -3, 3, 0] : 0
          }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{
            duration: 0.4,
            ease: 'easeOut',
            x: { duration: 0.35, ease: 'easeInOut' }
          }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md rounded-3xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-2xl p-6 sm:p-8 space-y-5 my-auto text-[#0F172A] dark:text-[#F5F3EE] z-10"
        >
          {/* Top Header & Brand */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#0F172A] dark:bg-[#12161A] border border-transparent dark:border-[#2A3036] flex items-center justify-center text-white shadow-sm">
                <Layers className="w-4 h-4 text-[#F97316]" />
              </div>
              <span className="font-bold text-base text-[#0F172A] dark:text-[#F5F3EE] tracking-tight">
                StockFlow
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="p-1.5 rounded-xl text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] disabled:opacity-50"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] relative">
            <button
              type="button"
              onClick={() => switchMode('signin')}
              disabled={isSubmitting}
              className={`relative py-2 text-xs font-bold rounded-lg transition-colors z-10 ${
                mode === 'signin'
                  ? 'text-[#0F172A] dark:text-[#F5F3EE]'
                  : 'text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE]'
              }`}
            >
              {mode === 'signin' && (
                <motion.div
                  layoutId="auth-tab-pill"
                  className="absolute inset-0 rounded-lg bg-white dark:bg-[#20262D] shadow-xs border border-[#E2E8F0] dark:border-[#2A3036] -z-10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              disabled={isSubmitting}
              className={`relative py-2 text-xs font-bold rounded-lg transition-colors z-10 ${
                mode === 'signup'
                  ? 'text-[#0F172A] dark:text-[#F5F3EE]'
                  : 'text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE]'
              }`}
            >
              {mode === 'signup' && (
                <motion.div
                  layoutId="auth-tab-pill"
                  className="absolute inset-0 rounded-lg bg-white dark:bg-[#20262D] shadow-xs border border-[#E2E8F0] dark:border-[#2A3036] -z-10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              Create Account
            </button>
          </div>

          {/* Staggered Heading Content */}
          <div>
            <h3 className="text-xl font-extrabold text-[#0F172A] dark:text-[#F5F3EE] tracking-tight">
              {mode === 'signin' ? 'Welcome back to StockFlow' : 'Create your workspace'}
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A7AAA8] mt-1">
              {planName && mode === 'signup'
                ? `Selected ${planName} tier · 14-day free trial included.`
                : mode === 'signin'
                ? 'Enter your credentials to access your real-time inventory.'
                : 'No credit card required · Instant demo account creation'}
            </p>
          </div>

          {/* Success State View */}
          {authSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="py-8 text-center space-y-3"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F0FDF4] dark:bg-[#16A34A]/10 text-[#16A34A] border border-[#BBF7D0] dark:border-[#16A34A]/30 mx-auto flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-8 h-8 text-[#16A34A]" />
              </div>
              <h4 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                {mode === 'signup' ? 'Account Created Successfully!' : 'Signed In Successfully!'}
              </h4>
              <p className="text-xs text-[#475569] dark:text-[#A7AAA8] max-w-xs mx-auto">
                {mode === 'signup'
                  ? 'Transitioning to the sign-in screen...'
                  : 'Opening your StockFlow live dashboard workspace...'}
              </p>
            </motion.div>
          ) : (
            /* Staggered Animated Auth Form */
            <motion.form
              key={mode}
              variants={formContainerVariants}
              initial="hidden"
              animate="visible"
              onSubmit={handleSubmit}
              className="space-y-3.5"
              noValidate
            >
              {/* General Error Banner */}
              <AnimatePresence>
                {errors.general && (
                  <motion.div
                    initial={{ opacity: 0, y: -5, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -5, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FEF2F2] dark:bg-[#DC2626]/10 border border-[#FECACA] dark:border-[#DC2626]/30 text-[#DC2626] dark:text-[#EF4444] text-xs font-semibold"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errors.general}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Full Name (Sign Up only) */}
              {mode === 'signup' && (
                <motion.div variants={formItemVariants} className="space-y-1">
                  <label
                    htmlFor="auth-fullname"
                    className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8]" />
                    <input
                      id="auth-fullname"
                      type="text"
                      placeholder="e.g. Alex Henderson"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-[#12161A] border text-xs text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8]/60 focus:outline-none focus:ring-2 focus:ring-[#F97316]/20 focus:border-[#F97316] transition-all ${
                        errors.name ? 'border-[#DC2626]' : 'border-[#CBD5E1] dark:border-[#2A3036]'
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p className="text-[11px] text-[#DC2626] font-semibold pl-1">{errors.name}</p>
                  )}
                </motion.div>
              )}

              {/* Email Address */}
              <motion.div variants={formItemVariants} className="space-y-1">
                <label
                  htmlFor="auth-email"
                  className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]"
                >
                  Work Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8]" />
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-[#12161A] border text-xs text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8]/60 focus:outline-none focus:ring-2 focus:ring-[#F97316]/20 focus:border-[#F97316] transition-all ${
                      errors.email ? 'border-[#DC2626]' : 'border-[#CBD5E1] dark:border-[#2A3036]'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-[11px] text-[#DC2626] font-semibold pl-1">{errors.email}</p>
                )}
              </motion.div>

              {/* Password */}
              <motion.div variants={formItemVariants} className="space-y-1">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="auth-password"
                    className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]"
                  >
                    Password
                  </label>
                  {mode === 'signin' && (
                    <button
                      type="button"
                      onClick={() => alert('For the demo, sign in with your demo account or create a new one.')}
                      className="text-[11px] text-[#F97316] hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8]" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    className={`w-full pl-9 pr-10 py-2.5 rounded-xl bg-white dark:bg-[#12161A] border text-xs text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8]/60 focus:outline-none focus:ring-2 focus:ring-[#F97316]/20 focus:border-[#F97316] transition-all ${
                      errors.password ? 'border-[#DC2626]' : 'border-[#CBD5E1] dark:border-[#2A3036]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE]"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-[11px] text-[#DC2626] font-semibold pl-1">{errors.password}</p>
                )}

                {/* Password Strength Requirement Indicators (Sign Up only) */}
                {mode === 'signup' && password.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -3 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="pt-1.5 flex flex-wrap items-center gap-2 text-[10px]"
                  >
                    <span
                      className={`inline-flex items-center gap-1 font-semibold transition-colors ${
                        hasMinLength ? 'text-[#16A34A] dark:text-[#4ADE80]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {hasMinLength ? <Check className="w-3 h-3 text-[#16A34A]" /> : '○'} 6+ chars
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold transition-colors ${
                        hasNumber ? 'text-[#16A34A] dark:text-[#4ADE80]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {hasNumber ? <Check className="w-3 h-3 text-[#16A34A]" /> : '○'} Number
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold transition-colors ${
                        hasSpecial ? 'text-[#16A34A] dark:text-[#4ADE80]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {hasSpecial ? <Check className="w-3 h-3 text-[#16A34A]" /> : '○'} Symbol
                    </span>
                  </motion.div>
                )}
              </motion.div>

              {/* Confirm Password (Sign Up only) */}
              {mode === 'signup' && (
                <motion.div variants={formItemVariants} className="space-y-1">
                  <label
                    htmlFor="auth-confirm-password"
                    className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8]" />
                    <input
                      id="auth-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Repeat your password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (errors.confirmPassword) {
                          setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                        }
                      }}
                      className={`w-full pl-9 pr-10 py-2.5 rounded-xl bg-white dark:bg-[#12161A] border text-xs text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8]/60 focus:outline-none focus:ring-2 focus:ring-[#F97316]/20 focus:border-[#F97316] transition-all ${
                        errors.confirmPassword
                          ? 'border-[#DC2626]'
                          : isPasswordMatch
                          ? 'border-[#16A34A]'
                          : 'border-[#CBD5E1] dark:border-[#2A3036]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE]"
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Password Match Status */}
                  {isPasswordMatch && (
                    <p className="text-[11px] text-[#16A34A] dark:text-[#4ADE80] font-semibold pl-1 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Passwords match
                    </p>
                  )}
                  {isPasswordMismatch && (
                    <p className="text-[11px] text-[#DC2626] font-semibold pl-1">
                      Passwords do not match
                    </p>
                  )}
                  {errors.confirmPassword && !isPasswordMismatch && (
                    <p className="text-[11px] text-[#DC2626] font-semibold pl-1">
                      {errors.confirmPassword}
                    </p>
                  )}
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                variants={formItemVariants}
                whileHover={shouldReduceMotion || isSubmitting ? {} : { y: -1 }}
                whileTap={isSubmitting ? {} : { scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-3 rounded-xl text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F97316]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>
                      {mode === 'signin' ? 'Signing In...' : 'Creating Account...'}
                    </span>
                  </>
                ) : (
                  <>
                    <span>{mode === 'signin' ? 'Sign In' : 'Create Account & Start Free'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>

              {/* Toggle Mode Footer Link */}
              <motion.div
                variants={formItemVariants}
                className="text-center pt-2 text-xs text-[#475569] dark:text-[#A7AAA8]"
              >
                {mode === 'signin' ? (
                  <p>
                    Don&apos;t have an account?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      disabled={isSubmitting}
                      className="font-bold text-[#F97316] hover:underline focus:outline-none"
                    >
                      Sign Up
                    </button>
                  </p>
                ) : (
                  <p>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signin')}
                      disabled={isSubmitting}
                      className="font-bold text-[#F97316] hover:underline focus:outline-none"
                    >
                      Sign In
                    </button>
                  </p>
                )}
              </motion.div>

              {/* Security Trust Badge */}
              <motion.div
                variants={formItemVariants}
                className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B] dark:text-[#A7AAA8] pt-1"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                <span>Isolated client session · Instant demo sign in</span>
              </motion.div>
            </motion.form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
