# Nova CX Reply Helper — Freshdesk Chrome Extension (v1.1.0)

Drafting only. Nothing is ever sent in Freshdesk until you press Send yourself.

## What it does
1. On any `primeamsterdam.freshdesk.com` ticket page, a panel appears bottom-right.
2. Press **Read ticket** — it reads the ticket ID, subject and full conversation from the page. The text is editable, so fix anything it missed.
3. **Check the Store selector** — it auto-detects the store from the ticket text / subject / brand names. The reply uses ONLY that store's policy. If it says “Auto / unknown”, pick the store before generating, or no policy will be quoted.
4. Pick a template or paste your master prompt / instruction in the box.
5. Press **Generate reply** — review it against the policy links shown under the output, then **Copy reply** or **Insert into Freshdesk reply**.

## Strict-policy rule (v1.1.0 — new)
Policies are taken from `STORE_POLICIES.md`, checked 4 Dec 2026 from the exact policy URLs Aman Singh listed. The helper quotes ONLY the selected store's policy — never a merged generic policy.

- **No free return label is offered as policy by any readable store.** Sophie By Mae's label is offered but NOT free (its cost is deducted from the refund). A prepaid label is only an agent/manager authorisation for that ticket, never a policy quote.
- **Return window is 30 days at every readable store** (wording varies: from delivery / receipt / arrival).
- **Refund timing is store-specific:** 7 business days for the template family; **1–2 business days (up to 5 to credit) for DRÜHNN**; within 7 days for Sophie By Mae; **within 5 days to the bank account (banks 3–5 business days) for Aussie Fashion** — and Aussie's timing is internally conflicting on the same page.
- **Partial refund % is NOT policy** except: Sophie By Mae — partial refunds in defined cases only, with no % stated; Aussie Fashion — the 15% restocking fee is a FEE on approved returns (waived only if damaged/defective), not a refund offer.
- **Cevelle Fashion is UNVERIFIED** — all three policy pages failed to load on 4 Dec 2026. For Cevelle (or an unknown store) the helper must NOT state any policy numbers and must say so / ask instead.
- If a fact is NOT STATED or UNVERIFIED for the selected store, the AI must not state it as policy (e.g. “tags intact” is NOT in the Sophia Fashion policy; tracking is only *recommended*, not required, for Sophia; a return address is email-only for most template stores — do not paste it into a reply).

## Stores covered (14 entries, 16 domains)
| Key | Brand on site | Policy language |
|---|---|---|
| cilvella | Cilvella | English |
| auvorae | Nora Monroe | English |
| north-society | North Society | English |
| madison-wear | Maison Avery | English |
| riverstone-wear | Elle Lane | English |
| alora-studio | Stella Carolina | English |
| sophia-fashion | Sophia Fashion | English |
| cevelle-fashion | Cevelle Fashion — **UNVERIFIED** | Italian (homepage) |
| celia-moda | Rose Malibu | English |
| glamstadt | Glamstadt | German |
| bruhnn | DRÜHNN (bruhnn.de / druhnn.de) | German |
| sophie | Sophie By Mae (velanora-fashion.com / sophiebymae.com) | Dutch |
| aussie | Aussie Fashion (aussie-vogue.co / aussie-fashion.com) | English |
| unknown | Auto / unknown — do not quote a specific policy | — |

Full facts, sources and conflicts are in `STORE_POLICIES.md` (711 lines). Brand ≠ domain for most stores — the helper uses the brand's support email and store name in replies, not the domain (e.g. auvorae.com = Nora Monroe, support@nora-monroe.com).

## Templates — agent offers, NOT policy
- **“15% goodwill refund — Agent offer, NOT in any store policy”** — your original 15% template, kept verbatim. It is **no longer auto-applied**; the instruction box starts empty. When used, the AI must present the 15% as “I am offering you” / a goodwill offer, never as store policy.
- **“Sophia 10% — agent offer already made in thread #450596, NOT in policy”** — the 10% partial refund already offered in ticket #450596 (Order #4180) was an agent offer only; it does not appear in the Sophia Fashion refund policy. Do not present it as policy.
- Other templates (out of stock, cancellation, damaged/wrong item, refund status, short firm policy reply) now instruct the AI to use ONLY the selected store's cancellation / exchange / tracking / form rules.

## Two ways to generate
- **With a free Gemini key (recommended):** Get a free key at https://aistudio.google.com → Get API key. Paste it once in the panel. It is stored only in your browser (`chrome.storage.local`) and is never sent to Nova/Muse. The extension calls Google's Gemini API directly from your browser.
- **With no key:** Choose “No key — copy prompt for Nova” in the AI dropdown. It copies the full prompt (ticket + your instruction + the selected store's policy block). Paste that into your Nova chat and I will write the reply.

OpenAI also works — choose it in the dropdown and paste an OpenAI key instead.

## Install (Chrome, 2 minutes)
1. Unzip `Freshdesk-Reply-Helper.zip` to a folder you will keep, e.g. `Documents\Freshdesk-Reply-Helper`. **The zip has the files at its root — `manifest.json` must be directly inside the folder you select in step 4.** (The first v1.0.0 zip had an extra folder level and Chrome reported “Manifest file is missing or unreadable” — fixed in v1.1.0.)
2. In Chrome go to `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select that folder.
5. Open a ticket on `primeamsterdam.freshdesk.com` — the “✦ Nova Reply” panel appears bottom-right. Click the extension icon in the toolbar for the same instructions.
6. If you already have v1.0.0 loaded, remove it first (or click Reload on its card after replacing the folder), then load v1.1.0.

## Files
- `manifest.json` — Manifest V3, version 1.1.0, permissions: storage, activeTab, clipboardWrite; hosts: Freshdesk + Gemini + OpenAI only.
- `content.js` — panel, ticket reader, store auto-detection, STORE_POLICIES object, strict-policy prompt builder, Gemini/OpenAI calls, insert-into-reply.
- `STORE_POLICIES.md` — the policy bible (research only, not loaded by the extension; the policy facts are embedded in `content.js`).
- `WEB_ARTIFACT_UPDATE_BRIEF.md` — brief for applying the same strict store-policy behaviour to the web artifact `cx-reply-helper`.
- `styles.css`, `popup.html`, `icons/`

## Privacy
- Your API key never leaves your browser except to the AI provider you chose, for that one generation.
- No ticket text is sent to Nova/Muse by the extension. If you use the “copy prompt for Nova” route, you choose to paste it yourself.
- The extension never clicks Send, never edits a ticket, never changes a status.
