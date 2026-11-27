// ============================================================
// 61st Sec — Unified Form Submission API Route
// Handles Notify Me, Join the 61st, Club, Merch, Wholesale, Contact
// ============================================================

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { validateEmail, sanitizeInput } from '@/lib/validators';

type FormType = 'notify' | 'join' | 'club' | 'merch' | 'wholesale' | 'contact' | 'account';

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
  honeypot?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<FormPayload>;

    // Honeypot check
    if (body.honeypot) {
      return NextResponse.json({
        success: true,
        message: "You're on the list. We'll shout when the 61st second arrives.",
      });
    }

    const email = sanitizeInput(body.email || '').toLowerCase();
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      return NextResponse.json(
        { success: false, error: emailValidation.error || 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const type = body.type || 'notify';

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

    // Store in Supabase if configured via environment variables
    const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SECRET_KEY ||
      process.env.SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseKey && !supabaseKey.includes('your_supabase')) {
      try {
        const supabase = createClient(supabaseUrl, supabaseKey);
        await supabase.from('waitlist').insert([
          {
            email,
            first_name: sanitizeInput(body.name || '61st Subscriber'),
            source: `${type}${body.productSlug ? `:${body.productSlug}` : ''}`,
            created_at: new Date().toISOString(),
          },
        ]);
      } catch {
        // Non-blocking if table schema differs; client also persists locally
      }
    }

    const messages: Record<FormType, string> = {
      notify: "You're on the list. We'll shout when the 61st second arrives.",
      join: "You're on the list. We'll shout when the 61st second arrives.",
      club: "You're on the 61st Club waitlist. We'll shout when the doors open.",
      merch: "You're on the merch drop list. We'll shout when the 61st second arrives.",
      wholesale: "Wholesale inquiry received. Our team will reach out before Batch 1 drops.",
      contact: "Message received. We'll get back to you in the 61st second.",
      account: "You're on the list. Accounts drop with the first batch.",
    };

    return NextResponse.json({
      success: true,
      message: messages[type] || messages.notify,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Something went wrong submitting your request. Please try again.' },
      { status: 500 }
    );
  }
}
