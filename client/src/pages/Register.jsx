import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import useAuthStore from '../store/authStore';
import { toast } from 'sonner';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain one uppercase letter')
    .regex(/[0-9]/, 'Must contain one number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register: registerUser } = useAuthStore();

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const passwordValue = watch('password');

  const calculateStrength = (pass) => {
    if (!pass) return 0;
    let strength = 0;
    if (pass.length >= 8) strength += 33;
    if (/[A-Z]/.test(pass)) strength += 33;
    if (/[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) strength += 34;
    return strength;
  };

  const strengthScore = calculateStrength(passwordValue);

  const getStrengthLabel = (score) => {
    if (score === 0) return '';
    if (score <= 33) return { text: 'Weak', color: 'text-red-400' };
    if (score <= 66) return { text: 'Fair', color: 'text-yellow-400' };
    return { text: 'Strong', color: 'text-green-400' };
  };

  const strengthLabel = getStrengthLabel(strengthScore);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await registerUser(data.name, data.email, data.password);
      toast.success('Account created! Welcome to SneakAI 🎉');
      navigate('/dashboard');
    } catch (error) {
      const msg =
        error.code === 'auth/email-already-in-use'
          ? 'An account with this email already exists.'
          : error.code === 'auth/weak-password'
          ? 'Password is too weak. Use at least 6 characters.'
          : error.code === 'auth/invalid-email'
          ? 'Invalid email address.'
          : 'Failed to create account. Please try again.';
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-dark pt-20">
      {/* Left visual */}
      <div className="hidden lg:flex flex-1 relative items-center justify-center overflow-hidden border-r border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-primary/10" />
        <div className="absolute top-[25%] right-[20%] w-[400px] h-[400px] bg-neon-blue/20 blur-[100px] rounded-full mix-blend-screen animate-pulse" />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="w-80 h-80 border border-white/5 rounded-full flex items-center justify-center"
        >
          <div className="w-56 h-56 border border-white/10 rounded-full flex items-center justify-center">
            <div className="w-28 h-28 bg-neon-blue/20 rounded-full blur-xl" />
          </div>
        </motion.div>
        <div className="absolute bottom-12 left-12">
          <h2 className="font-display font-bold text-4xl text-white mb-2">Join SneakAI.</h2>
          <p className="text-muted">Your AI-powered sneaker companion starts here.</p>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 z-10 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="glass-card w-full max-w-lg p-8 sm:p-10 rounded-3xl relative"
        >
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-neon-blue/20 blur-2xl rounded-full pointer-events-none" />

          <div className="text-center mb-8">
            <h1 className="font-display font-bold text-3xl mb-2 text-white">Create Account</h1>
            <p className="text-muted text-sm">Sign up to start your personalized sneaker journey.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1.5">Full Name</label>
              <input
                {...register('name')}
                type="text"
                className={`w-full bg-dark/50 border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all`}
                placeholder="Michael Jordan"
              />
              {errors.name && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1.5">Email Address</label>
              <input
                {...register('email')}
                type="email"
                className={`w-full bg-dark/50 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all`}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1.5">Password</label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  className={`w-full bg-dark/50 border ${errors.password ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Strength Bar */}
              <div className="mt-2 flex gap-1 h-1.5 w-full">
                <div className={`h-full flex-1 rounded-full transition-colors ${strengthScore > 0 ? 'bg-red-500' : 'bg-white/10'}`} />
                <div className={`h-full flex-1 rounded-full transition-colors ${strengthScore >= 66 ? 'bg-yellow-500' : 'bg-white/10'}`} />
                <div className={`h-full flex-1 rounded-full transition-colors ${strengthScore >= 100 ? 'bg-green-500' : 'bg-white/10'}`} />
              </div>
              {strengthLabel && (
                <p className={`text-xs mt-1 ${strengthLabel.color}`}>{strengthLabel.text}</p>
              )}

              {errors.password && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1.5">Confirm Password</label>
              <input
                {...register('confirmPassword')}
                type={showPassword ? 'text' : 'password'}
                className={`w-full bg-dark/50 border ${errors.confirmPassword ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all`}
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-neon-purple text-white font-bold py-3 rounded-xl transition-all hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] flex justify-center items-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? <><Loader2 className="w-5 h-5 animate-spin" /> Creating account...</> : 'Create Account'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-neon-blue hover:text-white font-medium transition-colors">
              Log in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
