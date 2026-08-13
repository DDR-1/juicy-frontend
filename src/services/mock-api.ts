// Mock API layer standing in for the real backend. Every call resolves after
// a short simulated network delay so screens can be built against realistic
// loading states now and swapped for real HTTP calls later without touching
// any screen code — only this file should need to change.

import { CATEGORIES, PRODUCTS, type Category, type Product } from '@/data/catalog';

const NETWORK_DELAY_MS = 550;

function delay<T>(value: T, ms = NETWORK_DELAY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export interface MockUser {
  phone: string;
  name: string;
}

// Demo-only bypass so reviewers can move through the flow without waiting on
// a real SMS: 1234 always succeeds, 0000 always fails.
const DEMO_FAIL_OTP = '0000';

export async function requestOtp(phone: string): Promise<{ success: true }> {
  if (!/^[6-9]\d{9}$/.test(phone)) {
    throw new Error('Enter a valid 10-digit mobile number.');
  }
  return delay({ success: true });
}

export async function verifyOtp(
  phone: string,
  code: string
): Promise<{ success: true }> {
  if (code === DEMO_FAIL_OTP) {
    throw new Error("That code didn't match. Try 1234 for this demo.");
  }
  if (code.length !== 4) {
    throw new Error('Enter the 4-digit code.');
  }
  return delay({ success: true });
}

export async function registerUser(
  phone: string,
  name: string
): Promise<MockUser> {
  if (name.trim().length < 2) {
    throw new Error('Enter your name.');
  }
  return delay({ phone, name: name.trim() });
}

export interface HomeData {
  categories: Category[];
  products: Product[];
}

export async function getHomeData(): Promise<HomeData> {
  return delay({ categories: CATEGORIES, products: PRODUCTS });
}

