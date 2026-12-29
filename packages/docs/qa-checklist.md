# BabaAli CraftHub (BCH) — QA & Production Release Checklist

## Dedicated Test Accounts Required (Staging)
- [ ] `super_admin` (2FA/TOTP enabled)
- [ ] `admin` (without `finance.read` / `kyc.read` to verify scoping)
- [ ] `instructor`
- [ ] `student` (plus linked `parent` minor-safety test)
- [ ] `seller` (approved + pending storefront tests)
- [ ] `buyer`
- [ ] `freelancer`
- [ ] `moderator`
- [ ] `customer_support`

## Critical Functional & Security Checks
- [ ] Registration, Login, Forgot/Reset Password, Phone OTP, 2FA challenge
- [ ] Cross-user RLS isolation (Student A cannot read Student B's submissions, orders, or payments)
- [ ] Scoped Admin check (general `admin` cannot query `user_verifications` or `ledger_entries`)
- [ ] Paystack **test mode** webhook HMAC-SHA512 rejects invalid signatures (`401`)
- [ ] Duplicate webhook returns `200 { duplicate: true }` with **zero** double-crediting
- [ ] 5% commission calculation excludes delivery fees and matches integer minor units
- [ ] Arabic (`ar`) renders complete RTL layout across navigation, forms, and cards
- [ ] All Sponsored ads clearly display the **Sponsored** label
- [ ] Public QR certificate verification works at `/verify`
- [ ] Production `.env` contains zero dev/test keys; Git history contains zero secrets
