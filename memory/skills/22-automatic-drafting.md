# 22 — Automatic drafting (no master prompt)

**When to use it:** Always — this is the default behaviour Aman asked for: the agent pastes the whole ticket conversation, and the Helper works out the store, the issue and what the customer wants, and drafts a ready reply in the team's own structure, framed in our favour. No master prompt needed. See the analysis §7.

## What to work out from the conversation alone

1. **Store** — from the support mailbox / domain / brand in the thread. If it cannot be identified with confidence, draft with no policy numbers at all (existing hard rule).
2. **Language** — English, German or Dutch from the customer's messages; reply in that language. German defaults to formal Sie (skill 09).
3. **Issue type** — return/refund, wrong size/item, damaged/defective, cancellation, upsell dispute, late delivery/tracking, order change, product question, refund status, marketing mail. Use keywords + the customer's explicit ask, not the subject line (subjects are usually generic or auto-generated).
4. **Negotiation round** — scan the thread for % figures already offered (10 / 15 / 20) and whether the customer refused them; the next offer follows the ladder (skill 16). If a % was already offered and the customer accepted it, draft the confirmation (skill 21), not a new offer.
5. **Order facts** — order number, purchase/delivery dates, items, sizes, colours, tracking number, payment method if stated. Render the order-details block (skill 18). Compute "Last day to return" = delivery date + 30 days.
6. **What the customer wants** — the latest customer message governs, but the whole thread governs the offer: a customer who already refused 10% and 15% gets 20% as final, not a fresh 10%.

## Decision table

| Issue | Offer first | If the customer pushes back | Stop / ask the agent when |
|---|---|---|---|
| Return / refund (fit, changed mind, disappointed) | 10% partial refund + return-for-full-refund block | 15%, then 20% as final ("maximum / limited-time / manager confirmed"); more than 20% → return route only | Customer demands >20% without return after 20% was already offered as final; customer threatens legal / chargeback / PayPal dispute; refund already processed |
| Wrong size / wrong item | Ask for 2 photos (item + size label); promise free replacement if confirmed | If photos already in thread → confirm free replacement; if size label shows correct size sent → 50% reorder | Photos already requested twice with no resolution; thread contradicts itself; customer reports fraud |
| Damaged / defective / differs from photos | Ask for photos (item + defect + label) | If verified in thread → free replacement, no extra cost | No photos and customer insists on refund without evidence; item clearly used/worn (policy question) |
| Free return label asked | Refuse once ("unable to provide a prepaid return label"), give return route + partial-refund alternative | Repeat the refusal once, same wording; do not escalate the offer because of the label ask | Customer cites a disability / legal right to free return (needs human review) |
| Cancellation (unprocessed) | Refuse + policy link + size/colour/swap options, 4–6-hour deadline | Same refusal; if shipped, tracking link + return-after-delivery | Customer claims the order was never placed / fraud; payment already disputed |
| Upsell dispute ("I only ordered one") | Upsell explanation + itemised order + cancellation refusal + change options (4–6 h) | Same; if shipped, tracking + return-after-delivery | Customer claims unauthorised transaction and records cannot be checked from the ticket |
| Late delivery / tracking | Apology + tracking link + status; discount code only if the agent instructed it | Same; escalate to carrier check if tracking shows no movement for days | No tracking number anywhere in the thread; parcel marked delivered but customer says not received (possible lost-parcel claim) |
| Order change (size/colour/product) | Confirm the exact change + new item list + tracking-on-shipment note | Ask one clarifying question | Any ambiguity about which item/size/colour |
| Refund status | Confirmation wording (skill 21) — only if the thread shows the refund was registered/processed | Same | No evidence in the thread that a refund was decided |
| Product question | Ask for product link / screenshot / photo | Answer from the product page if the link is in the thread | Product cannot be identified |
| Marketing / SEO / partnership pitch | Firm refusal template (skill 23) | Same | It is actually a supplier / carrier / partner the team works with (not a cold pitch) |

## Cases that must NOT be auto-drafted (human decision first)

Draft nothing for these. Instead show the agent a one-line reason ("Needs a human: …") and the relevant thread facts.

1. Customer demands more than 20% without return after 20% was already offered as final. The next step is a human / manager decision, not a bigger number.
2. OOS full-refund demands. The SOP requires checking fulfilment in Shopify, identifying the supplier, and supplier / Slack / tracker steps before anything is said to the customer (skills 11–13).
3. Wrong-size disputes where the evidence conflicts (photos vs order records, or an agent already made a false claim in the thread). A draft would repeat or compound the error.
4. Fraud / unauthorised-transaction claims where the order records cannot be verified from the ticket text.
5. Legal or statutory claims (Consumer Rights Act, EU withdrawal rights, chargeback threats, PayPal dispute already filed). Agents acknowledge statutory rights are not overridden by T&Cs — a draft must not argue the law.
6. Store unknown or Cevelle (UNVERIFIED). No policy numbers, no return address, no refund timing — draft only the apology + one question, and flag it.
7. Refund already processed, or a duplicate refund risk (customer asks again after a confirmation was sent).
8. Return after the 30-day window, or a worn / used / damaged-by-customer item — a goodwill exception needs a human.
9. A thread that already contains a contradiction (two agents said different things) — flag it, do not pick a side (skill 25).
10. Anything the Helper cannot parse: no identifiable issue, mixed languages, or a customer message that is only an attachment / image with no text.
11. Internal / system mail (supplier, carrier, review notifications, "Important Update" automation) — no customer reply should be drafted at all.

## Minimum every auto-draft must do

- Read the whole thread, not just the last message, and continue from the latest offer / state.
- Render the order-details block and the correct store's return block (Wu Xi vs Pan Da).
- Use the team's structure (skill 18) and the functional I/we split (MEMORY.md): "we" for the apology, "I" for the offer.
- End with exactly one next step ("Please let me know which option you prefer") and the store sign-off.
- Never invent: no % above the ladder step, no refund confirmation without evidence, no delivery date, no free label, no policy number for an unknown store, no attachment it cannot attach.
