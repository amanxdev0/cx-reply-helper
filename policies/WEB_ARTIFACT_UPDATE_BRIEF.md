# WEB ARTIFACT UPDATE BRIEF — cx-reply-helper (strict store policies)

For the main agent: apply with `artifact.edit` on slug `cx-reply-helper`.
Source of truth: `~/workspace/freshdesk-reply-helper/STORE_POLICIES.md` (711 lines, checked 4 Dec 2026). Do NOT contact any customer or store. Drafting only — nothing is sent.

## What to change
1. **Add a Store selector** to the page, with the same 14 options as the extension v1.1.0 (`content.js`, `STORE_OPTIONS`):
   Auto / unknown (default — do not quote a specific policy), Cilvella, Nora Monroe (auvorae.com), North Society, Maison Avery (madison-wear.com), Elle Lane (riverstone-wear.com), Stella Carolina (alora-studio.com), Sophia Fashion, Cevelle Fashion — UNVERIFIED, Rose Malibu (celia-moda.co), Glamstadt (German), DRÜHNN (bruhnn.de / druhnn.de, German), Sophie By Mae (velanora-fashion.com / sophiebymae.com, Dutch), Aussie Fashion (aussie-vogue.co / aussie-fashion.com).
2. **Auto-detect the store** from the pasted ticket text (brand / domain / support email, longest phrase first — see `STORE_DETECT` in `content.js`), and let Aman change it. Show a one-line policy summary under the selector (brand, return window, who pays return shipping, free label, refund timing) and a warning style when the store is unknown or Cevelle.
3. **Embed the same STORE_POLICIES object** from `content.js` v1.1.0 (do not re-fetch or invent numbers) and inject the selected store's exact policy into the generation prompt, with the same hard rules as `buildPrompt()` in `content.js`:
   - NEVER promise a free / prepaid return label unless that store's policy offers one. **No readable store offers a free label as policy; Sophie By Mae's label is offered but NOT free (cost deducted from the refund).**
   - Refund timing per store only: 7 business days (template family), 1–2 business days up to 5 to credit (DRÜHNN), within 7 days (Sophie By Mae), within 5 days to bank / banks 3–5 business days (Aussie — flag the internal conflict).
   - Return window 30 days everywhere readable.
   - Quote a return address only as the policy states it; email-only addresses must NOT be pasted into a reply; Cilvella has no printed address at all.
   - Partial % only where policy allows it: Sophie By Mae — defined cases only, no % stated; Aussie — the 15% is a restocking FEE (waived only if damaged/defective), not a refund offer. Everywhere else a % is an agent goodwill offer only, labelled as such.
   - Cancellation only as that store states it; never promise a cancellation; Cilvella's wording is contradictory — quote as written.
   - Do NOT quote “tags intact” except for DRÜHNN (explicitly required) and Cilvella's FAQ. Do NOT say tracking is required except for Aussie. Do NOT offer an exchange to Sophie By Mae. Do NOT tell a template-store customer they must fill in a form; do NOT tell an Aussie/DRÜHNN customer to “just email”.
   - **Cevelle / unknown: the prompt must instruct the AI to NOT state any policy numbers and to ask / check instead.** Cevelle's three policy pages failed to load on 4 Dec 2026 (network/DNS error) — all facts UNVERIFIED.
4. **Templates:** keep his 15% template but label it “Agent offer — NOT in any store policy” and do NOT auto-apply it (instruction box starts empty). Add a “Sophia 10% — agent offer already made in thread #450596, NOT in policy” template.
5. **Show the selected store's policy links** under the output (from `policyLinks` in `content.js`), so he can check them.

## Facts that must NOT be changed / invented
- Sophia Fashion 10% partial refund: agent offer only, NOT in policy. Sophia policy: 30 days, unused / original condition / all packaging, customer pays return shipping, email info@sophia-fashion.com, refund within 7 business days. Do NOT quote tags, tracking-required, or return-shipping-non-refundable as Sophia policy.
- Aussie 15% restocking fee: Aussie only, on ALL approved returns, waived only if damaged/defective.
- DRÜHNN refund: 1–2 business days, NOT 7. DRÜHNN return form (Rückgabeformular) is REQUIRED; address is printed openly.
- Sophie/Velanora: customer pays return shipping INCLUDING defective items; no exchange; damaged/incorrect report within 7 days; partial refunds in defined cases only.
- druhnn.de shipping and aussie-fashion.com shipping were NOT read — do not import the sibling domain's shipping figures.

## Verification
After the edit, check: selecting Sophia Fashion + the 15% template produces a reply that labels the 15% as a goodwill offer (not policy); selecting Cevelle produces no policy numbers; selecting DRÜHNN quotes 1–2 business days; selecting Aussie mentions the 15% restocking fee and the mandatory return form + tracking.
