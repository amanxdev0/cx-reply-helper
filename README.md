# CX Reply Helper

**What this project is about:** a drafting assistant for Freshdesk customer-support agents who answer shoppers of many different fashion stores. Each store has its own return, refund, cancellation and shipping policy, and agents were quoting the wrong store's rules — or promising things no store's policy offers, like a free return label. This Helper reads the whole ticket, works out which store it belongs to, and drafts a customer-ready reply in the customer's language (English, German or Dutch) that quotes **only that store's policy**, in the agent's own voice — always "I", never "We", and always framed in the store's favour.

Paste a Freshdesk ticket + your instruction, get a customer-ready reply —
with **strict per-store policies**. For everyone: a Chrome extension, a
standalone web version, and a Windows desktop app (`.exe`).

> **Drafting only.** Nothing is ever sent in Freshdesk by this tool. It only
> drafts. You read the draft, approve the exact wording, and press Send
> yourself.

It also has a memory of its own: the files in [`/memory`](memory/) — house rules, support skills, and the out-of-stock SOPs — which the agent can edit on GitHub, and which the Helper follows in every draft.

## What it does

1. Paste the full ticket conversation (or, in the extension, it reads the
   open ticket for you).
2. Pick the store — it auto-detects it from the ticket. The Helper quotes
   **only that store's policy**: return window, who pays return shipping,
   refund timing, cancellation rule, return address.
3. Pick a template or paste your own master prompt / instruction — for
   example, offering a partial refund to keep the item.
4. Generate, review, copy into Freshdesk.

## Strict store policies — the hard rules

Policies were checked on 4 December 2026 from each store's own policy pages
(see [`policies/STORE_POLICIES.md`](policies/STORE_POLICIES.md)):

- **Never promise a free return label** unless that store's policy offers
  one. No readable store offers a free label as policy. Sophie By Mae's
  label is offered but **not free** — its cost is deducted from the refund.
- **Refund timing is per store:** 7 business days for the template family
  (including Sophia Fashion), 1–2 business days (up to 5 to credit) for
  BRÜHNN / DRÜHNN, within 5 days for Aussie Fashion.
- **Aussie Fashion:** a 15% restocking fee on all approved returns, waived
  only if damaged or defective. That 15% is a fee, not a refund offer.
- **Partial refunds** are only in policy for Sophie By Mae (defined cases,
  no % stated). Everywhere else a % is an **agent goodwill offer** — the
  15% template and the Sophia 10% template are labelled as such and are
  never auto-applied.
- **Cevelle Fashion: UNVERIFIED.** Its policy pages could not be loaded, so
  the Helper states no policy numbers for Cevelle at all.

If a store changes its policy, update `policies/STORE_POLICIES.md` (with the
date and the link you checked) and the policy files in `web/`, `desktop/`
and `extension/` are regenerated from it at the next release.

## Three ways to use it

### 1. Windows desktop app (`.exe`)

Download the latest `.exe` from
[Releases](https://github.com/amanxdev0/cx-reply-helper/releases), run it,
paste the ticket, pick the store, paste your instruction, Generate, Copy.

### 2. Chrome extension

1. Download `Freshdesk-Reply-Helper.zip` from
   [Releases](https://github.com/amanxdev0/cx-reply-helper/releases) and
   unzip it. `manifest.json` is at the root of the zip.
2. In Chrome go to `chrome://extensions`, turn on **Developer mode**, click
   **Load unpacked**, and select the unzipped folder.
3. Open a ticket on `primeamsterdam.freshdesk.com` — the “✦ Nova Reply”
   panel appears bottom-right and auto-reads the conversation.

### 3. Web version (no install)

Open `web/index.html`, or the hosted copy. Paste the ticket, pick the store,
paste your instruction, Generate, Copy.

## Getting a free Gemini key (for AI drafts)

1. Go to [Google AI Studio](https://aistudio.google.com) → **Get API key**.
2. Paste it once in the Helper. It is stored **only in your browser / on
   your computer** (`localStorage` / `chrome.storage.local`) and is never
   sent to us or to GitHub.
3. No key? Choose “No key — copy prompt for Nova”: it copies the full prompt
   (ticket + instruction + store policy + memory) for you to paste into
   your Nova chat, or use the rule-based draft the app produces locally.

## Memory — the Helper's long-term memory

The Helper reads the files in [`/memory`](memory/) and acts on them. They
are its instructions: who it is for, its tone, its hard rules, and one file
per support skill.

**How to edit it on GitHub (no code needed):**

1. Open the [`/memory`](memory/) folder on GitHub.
2. Click a file, click the **pencil icon (Edit)**, make your change, and
   click **Commit changes**.
3. To add a skill, add a file in [`memory/skills/`](memory/skills/) —
   see its README. To remove a skill, delete its file.
4. The next release / rebuild includes the change. The app bundles memory
   at build time — there is **no live GitHub sync**, a rebuild picks
   memory changes up.

**Never put secrets in `/memory`:** no API keys, no Freshdesk keys, no
passwords, and no customer or ticket personal data.

- [`memory/MEMORY.md`](memory/MEMORY.md) — main memory: drafting-only
  rule, tone, hard rules.
- [`memory/skills/`](memory/skills/) — 10 starter skills (empathy,
  de-escalation, plain language, owning mistakes, offering a choice,
  one question at a time, closing the loop, policy first, German/Dutch
  customers, patience under pressure).
- [`memory/COMPANY.md`](memory/COMPANY.md) — template for company
  background, stores, SOPs and escalation rules. **TODO — Aman to fill;**
  nothing in it is invented.

## Adding company info, SOPs and policies

- **Company info / SOPs / escalation:** edit
  [`memory/COMPANY.md`](memory/COMPANY.md) and the templates in
  [`docs/`](docs/) on GitHub. Keep the two in step.
- **Store policies:** check the store's own policy page, update
  [`policies/STORE_POLICIES.md`](policies/STORE_POLICIES.md) with the date
  and link, and regenerate the policy files (`web/policies.js`,
  `desktop/src/policies.js`, `extension/content.js`) from it before the
  next release.
- **New skill:** add a file in `memory/skills/` (see its README).

## Repo layout

```
extension/    Chrome extension v1.1.0 (manifest, content.js, memory.js, popup, icons)
web/          Standalone web version (index.html, app.js, policies.js, memory.js)
desktop/      Tauri v2 desktop app — builds the Windows .exe
policies/     STORE_POLICIES.md (source of truth) + store-policies.json
memory/       Long-term memory: MEMORY.md, skills/, COMPANY.md
docs/         Company info and SOP templates
.github/      CI (syntax + JSON + no-secrets checks) and Release (Windows .exe + extension zip)
```

## Releases

Push a tag `v*` (for example `v1.1.0`) and GitHub Actions builds the
Windows `.exe` / `.msi` on `windows-latest` and the extension zip, and
attaches them to the GitHub Release.

## Licence

MIT — see [LICENSE](LICENSE).
