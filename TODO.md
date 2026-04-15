# Profile Creation Fix Plan

## Issue
New user signup doesn't create profile in `profiles` table.

## Steps
1. Verify schema/trigger deployed to Supabase dashboard (SQL Editor > run schema.sql).
2. Test trigger: Signup new user → check auth.users vs profiles.
3. Fix RLS/Trigger:
   - Drop policy "Users can insert their own profile."
   - Recreate trigger as SECURITY INVOKER.
