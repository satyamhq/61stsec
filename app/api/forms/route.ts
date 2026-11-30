// ============================================================
// 61st Sec — Unified Form Submission API Route
// Validates email, optional phone, wholesale & contact fields; writes to Supabase when configured.
// ============================================================

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { validateEmail, sanitizeInput } from '@/lib/validators';

export type FormType =
  | 'notify'
  | 'newsletter'
  | 'club'
  | 'merch'
  | 'wholesale'
  | 'contact'
  | 'account';

interface FormPayload {
  type: FormType;
  email: string;
  productSlug?: string;
  name?: string;
  phone?: string;
  business?: string;
  businessType?: string;
  city?: string;
  topic?: string;
  message?: string;
  consent?: boolean;
  honeypot?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<FormPayload>;

    if (body.honeypot) {
      return NextResponse.json({
        success: true,
        stored: 'filtered',
        message: "You're on the list. Death to Drowsy.",
      });
    }

    const email = sanitizeInput(body.email || '').toLowerCase();
    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      return NextResponse.json(
        { success: false, error: emailCheck.error || 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const type: FormType = body.type || 'notify';

    if (body.phone && body.phone.trim()) {
      if (!/^[+\d\s().-]{7,20}$/.test(body.phone.trim())) {
        return NextResponse.json(
          { success: false, error: 'Please enter a valid phone number or leave it blank.' },
          { status: 400 }
        );
      }
    }

    if (type === 'wholesale') {
      if (!body.name?.trim() || !body.business?.trim() || !body.city?.trim()) {
        return NextResponse.json(
          { success: false, error: 'Please fill in your name, business name, and city.' },
          { status: 400 }
        );
      }
    }

    if (type === 'contact') {
      if (!body.name?.trim() || !body.message?.trim()) {
        return NextResponse.json(
          { success: false, error: 'Please fill in your name and message.' },
          { status: 400 }
        );
      }
    }

    const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SECRET_KEY ||
      process.env.SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    let stored: 'supabase' | 'launch-preview' = 'launch-preview';

    if (supabaseUrl && supabaseKey && !supabaseKey.includes('your_supabase')) {
      try {
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { error: dbError } = await supabase.from('waitlist').insert([
          {
            email,
            first_name: sanitizeInput(body.name || '61st Sec Member'),
            source: `${type}${body.productSlug ? `:${body.productSlug}` : ''}`,
            created_at: new Date().toISOString(),
          },
        ]);
        if (!dbError) {
          stored = 'supabase';
        }
      } catch {
        // Non-blocking fallback when Supabase table/env isn't initialized yet
      }
    }

    const messages: Record<FormType, string> = {
      notify: "You're on the list. We'll notify you as soon as 61st Sec drops.",
      newsletter: "You're signed up for 61st Sec emails. Death to Drowsy.",
      club: "HELL YES. You're on the 61st Sec Country Club waitlist.",
      merch: "You're on the 61st Sec merch drop list. We'll shout when Batch 1 lands.",
      wholesale: 'Wholesale inquiry received. Our team will contact you via drink@61stsec.com.',
      contact: 'Message received. Our crew will follow up from drink@61stsec.com.',
      account: 'Waitlist & preview sign-in recorded. Full customer accounts launch with the store.',
    };

    return NextResponse.json({
      success: true,
      stored,
      message: messages[type] || messages.notify,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Something went wrong submitting your request. Please try again.' },
      { status: 500 }
    );
  }
}
