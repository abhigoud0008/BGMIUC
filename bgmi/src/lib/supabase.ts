/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Robust validation: Ensure URL is a valid URL string and not "undefined" or empty
const isValidUrl = (url: string | undefined) => {
  if (!url || url === 'undefined' || url === 'null') return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const isValidKey = (key: string | undefined) => {
  return key && key !== 'undefined' && key !== 'null' && key.length > 10;
};

export const supabase = (isValidUrl(supabaseUrl) && isValidKey(supabaseAnonKey)) 
  ? createClient(supabaseUrl!, supabaseAnonKey!) 
  : null;

if (!supabase) {
  console.error('SUPABASE ERROR: Missing or invalid configuration.');
  console.log('Check your .env file or Netlify environment variables:');
  console.log('- VITE_SUPABASE_URL:', supabaseUrl ? 'Present (check if it starts with https://)' : 'MISSING');
  console.log('- VITE_SUPABASE_ANON_KEY:', supabaseAnonKey ? 'Present' : 'MISSING');
}
