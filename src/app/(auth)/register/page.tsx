'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-ivory py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md mx-4">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl text-soft-black">Create Account</h1>
          <p className="text-warm-gray font-body mt-2">Join the Kurti Pajama family</p>
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-card">
          <form className="space-y-4">
            <div>
              <label className="block font-accent text-xs text-warm-gray mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                <input type="text" className="w-full pl-11 pr-4 py-3 border border-sand rounded-lg text-sm font-body focus:border-gold outline-none" placeholder="Your full name" />
              </div>
            </div>
            <div>
              <label className="block font-accent text-xs text-warm-gray mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                <input type="email" className="w-full pl-11 pr-4 py-3 border border-sand rounded-lg text-sm font-body focus:border-gold outline-none" placeholder="you@email.com" />
              </div>
            </div>
            <div>
              <label className="block font-accent text-xs text-warm-gray mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                <input type="tel" className="w-full pl-11 pr-4 py-3 border border-sand rounded-lg text-sm font-body focus:border-gold outline-none" placeholder="+91 XXXXX XXXXX" />
              </div>
            </div>
            <div>
              <label className="block font-accent text-xs text-warm-gray mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                <input type={showPassword ? 'text' : 'password'} className="w-full pl-11 pr-11 py-3 border border-sand rounded-lg text-sm font-body focus:border-gold outline-none" placeholder="Min 8 characters" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-warm-gray">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="flex items-start gap-2 mt-2">
              <input type="checkbox" id="terms" className="mt-1 accent-gold" />
              <label htmlFor="terms" className="text-xs text-warm-gray font-body">
                I agree to the <Link href="/privacy-policy" className="text-gold hover:underline">Terms of Service</Link> and <Link href="/privacy-policy" className="text-gold hover:underline">Privacy Policy</Link>
              </label>
            </div>
            <Button variant="primary" size="lg" fullWidth type="submit">Create Account</Button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-sand" /><span className="text-xs text-warm-gray font-accent">or</span><div className="flex-1 h-px bg-sand" />
          </div>

          <button className="w-full flex items-center justify-center gap-3 py-3 border border-sand rounded-lg hover:border-gold transition-colors font-accent text-sm text-charcoal">
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Sign up with Google
          </button>

          <p className="text-center text-sm text-warm-gray font-body mt-6">
            Already have an account? <Link href="/login" className="text-gold hover:underline font-medium">Sign In</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
