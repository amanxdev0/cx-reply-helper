# Freshdesk Oct–Nov 2026 ticket analysis — how the team explains policy to customers

**Date:** 7 December 2026
**Analyst:** Nova (subagent), for Aman Singh, support agent at primeamsterdam.freshdesk.com
**Purpose:** Learn how the Prime Amsterdam support team explains store policy to customers in real tickets, so the CX Reply Helper can draft replies the same way — including the new goal of drafting automatically from the pasted conversation, without a master prompt.
**Scope:** Tickets updated 1 Oct – 30 Nov 2026. Read-only API access; nothing was sent, changed or closed in Freshdesk.
**Output file:** this document. Analysis only — the Helper, the web artifact, the repo and MEMORY.md were NOT edited.

> **A note on names:** the API does not reveal agent names (see §1.3). Reply authors are identified only by their Freshdesk user_id, shown as "Agent 1060…". Customer first names appear in a few short quotes only where the greeting itself is the pattern; no customer full names, emails, addresses or order numbers are reproduced except one order number that is part of a quoted refund-confirmation pattern (redacted here).

---

## 1. Method, counts and limitations

### 1.1 How the tickets were pulled

- `GET /tickets?per_page=100&page=N&updated_since=2026-10-01T00:00:00Z`, paginated with the team's Freshdesk API key (used transiently only, Basic Auth `key:X`; the stored custom.freshdesk connector cannot do Basic Auth and returns 401).
- For each sampled ticket: `GET /tickets/{id}/conversations?per_page=30` (per_page=100 for 3 retries). A "public agent reply" is a conversation entry with `private=false` and `user_id` different from the ticket's `requester_id`.
- The API is slow/flaky through this sandbox: frequent empty responses, dropped connections and HTTP 429 rate limits. Three tickets (436958, 459711, 457281) failed 6 retries each on first attempt and succeeded on a later retry — transient throttling, not ticket-specific. The ticket-list enumeration reached 22,184 unique tickets before rate limiting stopped it; the remaining gap and the resume command are in §1.2 and §9.

### 1.2 Population — most tickets are NOT customer conversations

**Enumerated (22,184 unique tickets fetched, created 6 Oct – 7 Dec 2026):**

- **Updated Oct–Nov 2026: 11,791 tickets enumerated** (Oct 4,227; Nov 7,564). Of these, 5,647 (48%) sat in the PayPal notification mailbox and 6,144 (52%) in the store mailboxes.
- **Created Oct–Nov 2026: 17,298 tickets enumerated**, mean 455/day (min 36 on partial edge days, max 961). Of those, 68% were also updated in Oct–Nov; 32% were still being worked in December.
- **Estimated true total updated Oct–Nov: ≈19,000–20,000.** The enumeration could not be completed in this session: Freshdesk rate-limited the API (HTTP 429) after ~22,000 tickets, and the remaining gap is 25 created-days (1–5 Oct and 21 Oct – 9 Nov, ≈11,000 tickets at the observed daily rate, of which ≈7,300 would have been updated in Oct–Nov at the observed 68% ratio) plus an unknown small tail of September-created tickets updated in October. The fetch is resumable — see §9 for the exact resume command. The estimate does not affect any pattern in this report, which rests on the 221 analysed replies.
- **Top store mailboxes by updated Oct–Nov tickets:** BRÜHNN 1,271; North Society 698; Aussie Vogue 681; Glamstadt 512; DRÜHNN 416; generic `support@` 413; Rose Malibu 279; Aussie Fashion 234; PayPal inquiries mailbox 198; Aussie Vogue (second mailbox) 184; Sophia Fashion 171.

What the slices show about the mix:

- **Roughly half of all tickets are automatic notifications, not customer mail.** In the 27–30 Nov slice (1,515 tickets), 1,130 (75%) sat in the PayPal notification mailbox (`gmailcomcustomerpaypalcontact@…`): "Notification of payment received", "PayPal case PP-R-…", "Your buyer has filed a case", "Here's a case update". Across the whole enumerated Oct–Nov set the PayPal mailbox is 48% — the late-Nov slice was a notification flood, not the norm. The rest of the noise is review notifications ("You've got a new 5-star review", Dutch "Je hebt een nieuwe 5-sterrenreview gekregen"), "Important Update regarding your order" automation mails (OOS notifications with empty conversation lists), "Your delivery is on its way", and marketing mail.
- **Real customer tickets are roughly half of the total** (6,144 store-mailbox tickets updated Oct–Nov, enumerated). They arrive at the store support mailboxes: North Society, DRÜHNN/BRÜHNN, Aussie Vogue/Fashion, Glamstadt, Elle Lane, Nora Monroe, Rose Malibu, Maison Avery, Stella Carolina, Sophia Fashion, Sophie By Mae/Velanora, Cilvella, Auvorae, Alora Studio, Celia Moda, Cevelle.
- **26 of 85 sampled Oct tickets (31%) and 16 of 62 Nov tickets (26%) had NO public agent reply at all** — they were notification/automation tickets resolved without a reply, or tickets containing only private notes. Any sample drawn from the raw ticket list without filtering is about one-third noise. The Helper's future training data must filter on the store mailbox + exclude the notification subjects listed above.
- **Responder is usually nobody:** `responder_id` is empty for 6,371 of the 11,791 Oct–Nov-updated tickets (54%) — mostly the auto-resolved notification tickets. The assigned agents (by numeric id only, §1.3) are 1060055758911 (826 tickets), 1060003659581 (798), 1060043987427 (573), 1060056910271 (549), 1060060591571 (529), 1060031258559 (469), 1060031258656 (431), 1060050018326 (424), 1060004304885 (419), 1060043987350 (208), 1060065167103 (172).

### 1.3 Limitation — Zahid, Sahil and Aman cannot be identified by name

Aman asked specifically for replies by Zahid, Sahil and himself to be read. **This is not possible from the API.** `GET /agents` and `GET /agents/{id}` return `403 access_denied` for this API key, so there is no name lookup. Conversations expose only a numeric `user_id` for each reply author, and every agent reply is sent from the store's support address (e.g. `support@bruhnn.de`), never from a personal address.

What I did instead, and what the numbers support:

- **13 distinct reply authors** wrote the 221 analysed replies. By volume: Agent 1060004304885 (40 replies), 1060056910271 (39), 1060043987427 (35), 1060031258656 (28), 1060060591571 (22), 1060055758911 (15), 1060031258559 (14), 1060050018326 (11), 1060056907042 (7), 1060065167103 (6), 1060003659581 (2), 1060014791248 (1), 1060043987350 (1).
- **Three names sign replies:** "Anna" signs 40 replies (18%), "Eric" signs 23 (10%), "Dale" signs 5 (2%, all refund confirmations from the finance/refunds team). Most replies are signed only with the store name or "Customer Support Team".
- **Per-author style differs measurably** (§4.4), so the "team style" below is a composite, not one person's voice. If Aman wants per-person patterns, the only reliable route is the Freshdesk web UI (where agent names are visible) or an API key with agent-read permission.

### 1.4 Sample analysed

| Slice | Tickets fetched | With ≥1 public agent reply | Public agent replies |
|---|---|---|---|
| Oct 13–20 (created), updated Oct | 86 | 60 | 131 |
| Nov 25–27 (created) | 18 | 12 | 24 |
| Nov 28–30 (created) | 62 | 46 | 66 |
| **Total** | **166** | **118** | **221** |

- Stores in the sample (by replies): BRÜHNN/DRÜHNN 58, North Society 49, Aussie Vogue/Fashion 30, Glamstadt 18, Riverstone/Ellie Lane 8, Madison Wear 7, Rose Malibu 4, Maison Avery 5, Sophie By Mae/Velanora 4, others 1–3 each.
- Languages of replies: English 123 (56%), German 97 (44%), Dutch 1 (<1%). German dominates BRÜHNN/DRÜHNN and Glamstadt; English dominates the rest.
- Issue mix in the sample: return/refund requests dominate Oct (35 of 125 Oct replies mention a % figure); late-Nov is dominated by cancellations and post-purchase-upsell disputes (26 of 65 Nov 28–30 replies mention cancel). OOS handling never appears in a public reply (see §5.5).

---

## 2. The standard reply structure (what the Helper must copy)

Nearly every substantive reply follows the same skeleton. The order matters — the team never opens with the policy; the policy comes after the empathy and the options are framed as help, not refusal.

### Step 1 — Greeting (first name, store voice)

- English: `Hello [First name],` — sometimes the full name on first contact.
- German: `Hallo [First name],` — formal `Sie` in most replies; a minority of authors use informal `du` (`Hallo Petra, … vielen Dank für deine Nachricht`).
- Then thanks: `Thank you for contacting us.` / `Thank you for your message.` / `Vielen Dank für Ihre Kontaktaufnahme.` / `Vielen Dank für Ihre Nachricht.`

### Step 2 — Order details block (always, before the offer)

Order number, purchase date, delivery date, items (product name, colour, size), and — in return cases — the computed last return day:

- `Bestellnummer: #18795 — Kaufdatum: 2. Oktober 2026 — Lieferdatum: Donnerstag, 15. Oktober 2026 — Letzter Tag für eine Rücksendung: Samstag, 14. November 2026.`
- `Order Number: 24159 — Order Date: 24 September 2026 — Items: … — Total Order Amount: $135.37 AUD`
- The last return day is delivery date + 30 days, stated as a weekday date. The Helper must compute it, not guess it.

### Step 3 — Empathy / apology (one sentence, "we" form)

- `We are sorry to hear that you experienced sizing issues with your product and would like to return your order.`
- `Es tut mir wirklich leid zu hören, dass die Artikel nicht ganz für Sie gepasst haben und Sie Ihre Bestellung zurücksenden möchten.`
- `I understand your frustration and sincerely regret that the product has not met your expectations.`
- `Ich verstehe Ihre Bedenken bezüglich der Größe und bedauere die Unannehmlichkeiten.`
- Note: apologies are usually "we" (`We are sorry`, `Es tut uns leid`); offers are usually "I" (`I can offer you…`, `ich kann Ihnen … anbieten`). See §4.4.

### Step 4 — Bridge sentence (reframes the return as expensive/inconvenient, then offers options)

- `Before you go through the time and expense of an international return, I'd like to give you a few options that may be easier for you.`
- `Bevor wir den Aufwand einer internationalen Rücksendung auf uns nehmen, habe ich ein paar verschiedene Optionen für Sie zusammengestellt, um zu sehen, ob wir eine schnellere und bessere Lösung für Sie finden können.`
- `To make this process easier, we have prepared a few alternatives for you:`
- Sometimes Step 4 is a question instead: `Before we proceed, could you please let me know the reason for your return? This will help me determine the best solution for you.` — the reason is asked when it is not already in the thread. Never ask for a reason the customer already gave.

### Step 5 — The options, in this fixed order (see §3 for the decision rules)

1. **Reorder in the correct size at 50%** (wrong-size cases only) — keep the current item.
2. **Partial refund, keep the item** — 10% first, then 15%, then 20% final (§3.1).
3. **Standard return for a full refund** — return address + "Important Return Information" bullets (§2.1).

### Step 6 — Return block (verbatim template, per store)

**Template-family address (Wu Xi, Dongguan)** — used by North Society, BRÜHNN/DRÜHNN, Aussie, Rose Malibu, Madison Wear, Stella Carolina, Elle Lane, Nora Monroe, Cilvella and the other template stores:

> Return Address: Name: Wu Xi — Address: Building 4, 4th Floor, 58 Baiye Road — City: Dongguan — Province: Guangdong — Postal Code: 523000 — Country: China — Phone: +86 19329021556

**Glamstadt / Sophie By Mae address (Pan Da, Ningbo):**

> Return Address: Name: Pan Da — Company: Ningbo Penta Tech Co., Ltd. — Warehouse address: 2nd Floor, Jun Super Electronic Technology (Jikai Car), Lane 225, Kaiyuan Road, Panda Li, Ningbo, Zhejiang, China 315033 — Mobile: 18072346674

Agents use the correct address per store in every reply checked — Glamstadt replies give Pan Da, the rest give Wu Xi. The Helper must never mix them.

**"Important Return Information" bullets (near-verbatim, all stores):**

- `Return shipping costs are non-refundable.`
- `Refunds will only be issued after we have received the items in perfect condition.` / `…once the returned item has been received and inspected at our warehouse.`
- `Items must be in their original condition, with all tags attached and no signs of use.` (German: `Die Artikel müssen sich im Originalzustand befinden, alle Etiketten und Anhänger müssen unversehrt sein und dürfen keine Gebrauchsspuren aufweisen.`)
- `Returns showing damage or signs of use beyond our control may be refused.`
- `Please include a return form with the tracking number and the name of the shipping company in the package so we can track the return.` / `Please include a note inside the package with your order number, return tracking number, and the name of the shipping company.`
- `(Return form attached below)` — the form is attached to the email; the Helper cannot attach it, so it must say the form is attached / will be sent, never pretend to attach it.
- **Aussie only, always added:** `Please note that a 15% restocking fee will be charged once you initiate a return, meaning 85% of the returned item's value will be refunded.` (5 replies; matches the policy bible. No other store's replies mention a restocking fee.)
- **Return window:** `The return period is valid for 30 days from the date of delivery of the order.` — stated in 25 of 221 replies (11%); usually carried by the "Last day to return" date instead.
- **Refund timing is almost never quoted as "7 business days"** (3 of 221). What agents actually promise is in §3.5.

### Step 7 — Close (one clear next step + sign-off)

- `Please let me know which option you prefer.` / `Please let me know which option works best for you.`
- `Bitte lassen Sie mich wissen, ob Sie dieses Angebot annehmen möchten.`
- `Thank you for your patience and understanding.` / `Vielen Dank für Ihre Geduld und Ihr Verständnis.` (EN 17 replies, DE 15)
- Sign-off: `Best regards, [Store]` / `Mit freundlichen Grüßen, [Store]` / `Kind regards, Anna — [Store] Customer Support` / `Dale — Finance Team` / `Eric`. Never "we" in the sign-off line; the name (when used) is Anna, Eric or Dale.

---

## 3. Decision rules per issue type (for automatic drafting)

### 3.1 Return / refund request — the negotiation ladder (the most important pattern in the data)

**What the team actually does, measured across 221 replies:**

| Step | Offer | Wording (EN / DE) | When |
|---|---|---|---|
| 1 | 10% partial refund, keep item, no return | `I can offer you a 10% partial refund of your order amount to your original payment method. You would not need to return the items.` / `kann ich Ihnen eine direkte Teilrückerstattung von 10 % des Bestellwerts auf Ihre ursprüngliche Zahlungsmethode anbieten. Sie müssen nichts an uns zurückschicken.` | First reply to a return/refund request. 10% is the most common figure in the data (36 mentions). |
| 2 | 15% partial refund, keep item | `As a goodwill gesture, I can offer you a 15% partial refund while you keep the item, without needing to return it.` / `kann ich Ihnen als einmaliges Kulanzangebot eine Teilrückerstattung von maximal 15 % anbieten.` | Customer rejects 10% / asks for more. 15% appears 17 times. |
| 3 | 20% partial refund, keep item — FINAL | `As a goodwill gesture, I can offer you a 20% partial refund while you keep the product…` / `Als abschließendes Kulanzangebot kann ich Ihnen eine Teilrückerstattung von maximal 20 % anbieten, ohne dass Sie die Artikel zurücksenden müssen.` / `I can offer you a maximum 20% partial refund as a limited-time goodwill gesture, without requiring you to return the item.` | Customer rejects 15% / keeps pushing. 20% appears 16 times. Framed as "maximum", "final offer", "limited-time", and twice as "our Manager confirmed that 20% remains our final offer". |
| — | Return for full refund | Standard return block (§2 Step 6). | Always offered alongside, as the alternative to any partial refund. |

**Evidence the 20% cap is real team practice (not just the 7 Dec house rule):**

- Ticket 438294 (BRÜHNN, two dresses, customer asked for 70% without return, then 30%): agent 1 offered 15% ("maximal 15%"), agent 2 offered 20% as "abschließendes Kulanzangebot" (final goodwill offer, time-limited), agent 3 confirmed "unser Manager … bestätigt, dass die teilweise Rückerstattung von 20 % unser endgültiges Angebot bleibt" (manager confirmed 20% is our final offer) and refused 30%. The customer accepted 20% (PayPal).
- Ticket 438016 (Sophia Fashion): `I can offer you a maximum 20% partial refund as a limited-time goodwill gesture, without requiring you to return the item.`
- Ticket 437638 (Aussie): 15% offered, then 20% offered ("As a goodwill gesture, I can offer you a 20% partial refund while you keep the product").
- **No PayPal-vs-credit-card difference was found.** PayPal is named in only a handful of replies and credit card in none; the 20% cap was applied to a PayPal order (438294) and the amounts were refunded "to your original payment method" in every case. The 7 Dec rule (same 20% cap for PP and CC) matches observed practice.
- **One breach:** ticket 437638, agent 1060043987427 offered **25%** ("I can offer you a 25% partial refund while you keep the product") after 20% had already been offered by another agent in the same thread. This is the only observed offer above 20% (1 of 221 replies). It contradicts the cap and looks like an individual escalation, not a rule.
- **Do not confuse with the 20% discount code:** two replies offer a `20% discount code for a future/next purchase` as goodwill (cancellation and late-delivery cases). That is a code, not a refund — the Helper must never present it as a refund.
- **50% is the half-price reorder, not a refund:** 13 mentions, all "same product in the new size for just 50% of the original price" (wrong-size cases). Never a 50% refund.

**Auto-draft rule for returns/refunds:**

1. Detect the round from the thread: if no partial refund has been offered yet → offer 10% (+ 50% reorder if wrong size, + return block). If 10% was offered and refused → offer 15%. If 15% was offered and refused → offer 20% as final, using the "maximum / final / limited-time" wording, and state that more than 20% requires returning the item for a full refund.
2. Never offer a % the thread has already passed (e.g. do not re-offer 10% after the customer refused it twice).
3. Never offer above 20% as a direct refund. If the customer demands more than 20% without returning, draft the refusal + return route, and flag it for the agent (see §7).
4. Always include the return-for-full-refund option in the same reply.
5. Always quote the correct store's return address (Wu Xi vs Pan Da) and the Aussie 15% restocking fee only for Aussie.

### 3.2 Wrong size / wrong item received

**First reply — verify, then promise a free replacement:**

- `To verify this with our fulfillment team, could you please send us: a clear photo of the item you received, a clear photo of the size label/tag showing [size]. Once we receive the photos, I will forward them to our relevant department for verification. If it is confirmed that the incorrect size was sent, we can arrange a free replacement in the correct size [size] for you.`
- Wrong colour: `Since you are advising that you received the wrong color, please send me a clear photo of the item you received, including the color and, if possible, the product/size label. Once I receive the photos, I will forward them to our relevant team for verification and review the appropriate resolution for you.`
- **If the customer disputes the finding, agents escalate the evidence ask once:** photo of the item next to a measuring tape/ruler showing length in centimetres + size label. Only once — see the failure in §6.2.
- **If confirmed wrong:** free replacement in the correct size, no extra cost (`einen kostenlosen Ersatz … für Sie entstehen dabei keinerlei zusätzliche Kosten`). Also offered for items that differ from the website photos (ticket 437467, BRÜHNN: free replacement for both items).
- **If the correct size was delivered but does not fit:** the 50% reorder option (§3.1) — `We can send you the same product in the new size for just 50% of the original price` / `Sie können eine neue Größe zum halben Preis bestellen und den aktuellen Artikel behalten.` This applies only when the size label confirms the correct size was sent. Agents state that condition explicitly.
- **Auto-draft rule:** wrong size/item → ask for the two photos + promise free replacement if confirmed. Do NOT draft the replacement itself until photos arrive; do NOT draft a refund % in the first reply to a wrong-item claim (the team asks for photos first). If photos are already in the thread and the size label is visible, draft the free-replacement confirmation. If the thread already shows photos were sent and the team asked for more photos twice, stop and ask the agent (§7).

### 3.3 Free return label requested

- Refusal phrasings used (10 of 221 replies mention a prepaid label; all refuse it):
  - `Unfortunately, I'm unable to provide a prepaid return label. However, you may return the items for a full refund, provided they are in their original condition with all tags intact. Please note that return shipping costs are your responsibility.`
  - `We do not provide prepaid return labels.`
  - German equivalent pattern: state the return route + `Die Kosten für den Rückversand werden nicht erstattet` (return shipping costs are not refunded) / `Die Rücksendekosten sind vom Kunden zu tragen` (return costs are borne by the customer).
- **Auto-draft rule:** never offer a free/prepaid label. Refuse in one sentence, then give the return route (address + bullets) and the partial-refund alternative. Do not soften ("I might be able to…") — the team states it once, plainly. This matches the Helper's existing hard rule; the data confirms it is real practice, not just policy.

### 3.4 Cancellation (including post-purchase upsell disputes — the dominant Nov pattern)

**Standard cancellation refusal (59 of 221 replies mention cancel/stornieren):**

- `Unfortunately, we are unable to cancel your order at this stage, as it has already progressed through our fulfillment process. As outlined in our cancellation policy, cancellation is no longer possible once an order has been placed and processed.`
- `Sobald eine Bestellung in unser Bearbeitungssystem übergegangen ist, ist eine Stornierung … nicht mehr möglich.` / `Gemäß unseren Stornierungsbedingungen kann eine Bestellung nach deren Abschluss nicht mehr storniert werden.`
- Always with a policy link: cancellation policy page, or an FAQ quote (`"If your order has not yet been shipped, we may still be able to assist with certain changes. However, due to our fast order processing, we are unable to cancel an order once it has been placed."` + FAQ URL).
- **If not yet processed:** offer changes instead — `Change the size / Change the color / Choose other products` (equal value) — and a hard deadline: `Please share your change requests within the next 4–6 hours` (one case: 6–8 hours) `before the order is processed and shipped.`
- **If already shipped:** give the tracking number + tracking link and say the customer can return after delivery under the 30-day return policy.
- **If already delivered:** return route only.

**Post-purchase upsell dispute (3+ threads in late Nov, same template):**

- Order block lists the second item marked `(Sonderangebot nach dem Kauf)` / `(spezielles Angebot nach Abschluss des Kaufs)` / `(special offer after purchase)` at the reduced price, plus shipping protection/insurance (€4.95).
- Explanation: `The second [item] was added via our "Post-Purchase Upsell" offer — the same product offered at a reduced special price after the original order was completed. Since this offer was accepted after the payment process, both [items] became part of your confirmed order.`
- `Unfortunately, per our cancellation policy, we cannot cancel individual items from an order.`
- Unauthorised-transaction claim rebuttal: `This is not a hidden charge or an unauthorized transaction. The additional item and its discounted price are reflected in the order details and the total amount charged.` (North Society, agent "Anna".) One DRÜHNN reply also checked system records: order placed with the email on file, payment successfully authorised, no evidence of an unauthorised transaction.
- **Auto-draft rule:** cancellation → refuse + policy link + (if unprocessed) size/colour/swap options with the 4–6-hour deadline; (if shipped) tracking link + return-after-delivery. Upsell case → use the upsell explanation verbatim in structure, list both items with prices, then the same cancellation refusal. **Do not auto-draft if the customer claims fraud/unauthorised payment AND the order records cannot be checked from the ticket** — that needs a human to verify the system records first (§7).

### 3.5 Refund status — request received / refund processed (finance-team replies)

Two canned confirmations, signed "Dale" / finance team, no options, no negotiation:

- **Request received:** `I can confirm that your refund request for order [#…] has been successfully received by our refunds team. Our team will now review your case and process the refund. You will receive final confirmation within 1–3 business days.` / German: `Ich kann Ihnen bestätigen, dass Ihr Rückerstattungsantrag für die Bestellung […] erfolgreich bei unserem Rückerstattungsteam eingegangen ist. Unser Team wird Ihren Fall nun prüfen und die entsprechende Rückerstattung veranlassen. Sie erhalten innerhalb von 1–3 Werktagen eine abschließende Bestätigung über die Rückerstattung.`
- **Processed:** `I have just processed your partial refund of 20% (€18.47) for order #… The amount has been refunded to your original payment method. Depending on your payment provider, the credit should appear within 3–5 business days.` / German: `Hiermit bestätigen wir Ihnen, dass Ihre Teilrückerstattung in Höhe von [X] € für die Bestellung #… erfolgreich bearbeitet wurde. Der Betrag wird auf Ihre ursprüngliche Zahlungsmethode zurückerstattet. Bitte beachten Sie, dass es je nach Zahlungsanbieter … 3–5 Werktage dauern kann, bis die Gutschrift … erscheint.`
- **Auto-draft rule:** these two are safe to auto-draft ONLY when the agent's instruction (or the thread) confirms the refund was actually registered/processed. The Helper must never invent a refund confirmation. If the thread does not show a refund decision, draft the options reply (§3.1) instead, never a confirmation.

### 3.6 Late delivery / tracking / order status

- `I have already contacted our responsible department. We are working intensively with the shipping provider to speed up delivery. We are doing everything in our power to ensure your package arrives as soon as possible.` (+ 20% discount code for the next purchase as a goodwill gesture, in 2 cases.)
- Tracking link: store parcel-panel URL with the tracking number (`https://www.[store]/apps/parcelpanel?nums=[tracking]`), or the carrier link.
- **Auto-draft rule:** safe to auto-draft when the tracking number is in the ticket: give status + tracking link + apology + (optional) discount code only if the agent instructs it. Never invent a delivery date; if no tracking exists in the thread, ask the agent.

### 3.7 Damaged / defective / differs from website photos

- Ask for photos first (item + size label + the defect).
- Once verified: free replacement, no extra cost (§3.2). No partial-refund % is offered for defective items in the sample before verification.
- **Auto-draft rule:** first reply = photo request + apology. Do not draft a replacement or a refund until the photos/verification are in the thread.

### 3.8 Order changes (size / colour / product swap, pre-shipment)

- Confirm in one reply: `I have updated your order as requested. You will now receive: [new list]. The second [item] has been changed from [old] to [new], while keeping the same size. As soon as your order is shipped, you will receive the tracking details automatically by email.` Signed "Anna" in the observed case.
- **Auto-draft rule:** safe only when the customer has already confirmed the exact new size/colour/product in the thread. If anything is ambiguous (which item? which size?), ask one question instead of drafting the change.

### 3.9 Product questions (material, size chart, product identification)

- `Could you please send us the product link or a screenshot/photo of the [product] you are referring to? This helps us identify the exact product and give you precise information about the material.`
- **Auto-draft rule:** safe — one question, no promises.

### 3.10 Non-customer mail (marketing, SEO, partnerships)

- Firm refusal, signed "Anna": `I would like to inform you that we are not accepting any new marketing proposals, SEO services, or external partnerships at this time. Our current marketing strategy is managed entirely in-house, and our budget and provider list for the year are strictly finalized. I kindly request that you remove our contact details from your mailing list and refrain from sending further follow-up messages.`
- **Auto-draft rule:** safe to auto-draft for obvious marketing/SEO/partnership pitches. Do not draft replies to supplier, carrier or internal mail.

---

## 4. Tone, voice and phrasing — what the data actually shows

### 4.1 "I" vs "we" — the house rule is NOT what the team does

Combined (221 replies): "I" in 31%, "ich" in 29%, "we" in 36%, "wir" in 28%. The split is functional, not random:

- **Apology/empathy = "we":** `We are sorry to hear…`, `Es tut uns leid…`, `We understand your frustration…`
- **Offer/commitment = "I":** `I can offer you a 10% partial refund…`, `ich kann Ihnen … anbieten`, `I will arrange…`, `I have updated your order…`
- **Per-author variation is large:** Agent 1060004304885 uses "I" in 60% of replies; Agent 1060060591571 uses "I" in 0% and "wir" in 59%; Agent 1060031258559 uses "ich" in 57% and "wir" in 57%. There is no single team voice — the Helper's "always I, never We" rule is stricter than real practice. Recommendation: keep "I" for offers and commitments (the part the customer acts on), allow "we" for apologies and for the refunds-team confirmations (`Our team will review your case…`), and do not rewrite a "we" apology into "I" — it would stop sounding like the team.

### 4.2 German formality is inconsistent — pick one and hold it

- Most German replies use formal `Sie`. At least three authors switch to informal `du` in some threads (`vielen Dank für deine Nachricht`, `Dein Kundensupport-Team`, `dein Wunsch zur Größenänderung`), sometimes switching mid-thread (Sie in one reply, du in the next, same ticket 438294). The Helper should use `Sie` always in German unless the customer writes `du` first — and never switch mid-thread.

### 4.3 Sign-offs and names

- "Anna" signs 40 replies (18%) across stores; "Eric" signs 23 (10%, mostly DRÜHNN/BRÜHNN, including the data-protection reply); "Dale" signs 5 (2%, finance/refunds confirmations only). The rest sign with the store name or "Customer Support Team". The Helper should sign as the store by default and only use "Anna" for the OOS templates (where the SOP names her) — it must not invent a personal name for ordinary replies.

### 4.4 Recurring exact phrasings worth copying (verbatim, anonymised)

- `Before you go through the time and expense of an international return, I'd like to give you a few options that may be easier for you.`
- `You would not need to return the items.`
- `Please let me know which option you prefer.`
- `Return shipping costs are non-refundable.`
- `Refunds will only be issued after we have received the items in perfect condition.`
- `Items must be in their original condition, with all tags attached and no signs of use.`
- `I can offer you a maximum 20% partial refund as a limited-time goodwill gesture, without requiring you to return the item.`
- `Unfortunately, I'm unable to provide a prepaid return label.`
- `We do not provide prepaid return labels.`
- `Please note that a 15% restocking fee will be charged once you initiate a return, meaning 85% of the returned item's value will be refunded.` (Aussie only)
- `Once an order has entered our automated processing system, we are unable to cancel the order or remove individual items.`
- `Please share your change requests within the next 4–6 hours before the order is processed and shipped.`

---

## 5. Comparison with the Helper's current memory rules

### 5.1 Patterns the Helper should adopt (not currently in memory)

1. **The 10 → 15 → 20 negotiation ladder** (§3.1) — the single most valuable addition. Current memory has the 20% cap (skill 15) but no ladder: it does not say to start at 10%, nor that 15% is the middle step, nor the "maximum / final / limited-time / manager confirmed" framing for 20%.
2. **The 50% reorder option for wrong size** — "same product in the new size for just 50% of the original price, keep the current item", only when the size label confirms the correct size was sent. Appears in 10 replies; the Helper has no guidance on it at all.
3. **The standard return block as a verbatim template** — Wu Xi vs Pan Da addresses, the five "Important Return Information" bullets, the return-form + tracking-number instruction, the "Last day to return" date (delivery + 30 days), and the Aussie 15% restocking / 85% refund line. The Helper currently holds the policy facts but not the team's wording or the block structure.
4. **The order-details block at the top of every reply** (order no., purchase/delivery dates, items, last return day). The Helper already extracts customer/order/issue; it should also render this block.
5. **Cancellation + upsell templates** (§3.4): the refusal + policy link + 4–6-hour change window + tracking link; and the post-purchase-upsell explanation with the itemised order (including the "(special offer after purchase)" line and shipping protection). This is a large, recurring Nov pattern with no Helper guidance.
6. **Refund-status confirmations** (§3.5): the two Dale/finance wordings (request received → 1–3 business days; processed → 3–5 business days to appear). The Helper has no confirmation templates.
7. **Photo-request flow for wrong size/item/defective** (§3.2, §3.7): which photos, in which order, and the promise of a free replacement if confirmed. The Helper has no photo-request guidance.
8. **Free-replacement offer** for verified wrong/defective items (`kostenlosen Ersatz … keinerlei zusätzliche Kosten`).
9. **Marketing-proposal refusal** (§3.10) — a canned reply the Helper can use verbatim.
10. **Policy URL in the reply** (29% of replies include one) — the Helper should include the selected store's policy URL when it quotes the policy, not just the facts.
11. **"We" for apologies, "I" for offers** (§4.1) — soften the "always I" rule to match the team.

### 5.2 Contradictions — the team does things the Helper's rules forbid (flagged, NOT adopted silently)

1. **25% partial refund offered once** (ticket 437638, Aussie, agent 1060043987427) — above the 20% cap. Do not adopt; treat as an individual escalation. The Helper must hold 20% as the ceiling.
2. **"Issued" vs "registered":** the Helper's skill 13 says "Always say 'registered', never 'issued', in every customer reply." The team's own standard return template says `Refunds will only be issued after we have received the items in perfect condition` (8 replies), and agents write `a full refund … has already been issued`. "Registered" appears **0 times** in 221 replies. The SOP's "registered, never issued" wording belongs to the OOS full-refund workflow only — the Helper must scope it there and stop applying it to every reply.
3. **A 15% restocking fee mentioned for BRÜHNN** (ticket 438323: `Bitte beachten Sie außerdem, dass in diesem Stadium keine Wiedereinlagerungsgebühr von 15 % für Ihre Bestellung anfällt` — "no 15% restocking fee applies at this stage"). No BRÜHNN/DRÜHNN policy page states a restocking fee; the bible says none. The phrasing implies a fee could apply later, which no policy supports. Do not adopt; flag for the team to clarify. (For Aussie the 15% fee is real and correctly stated.)
4. **"We" everywhere in apologies and team confirmations** — contradicts the Helper's blanket "always I, never We" rule (§4.1). Adopt the functional split instead.
5. **Informal "du" in German replies** by some authors (§4.2) — contradicts a consistent formal tone. Do not adopt; standardise on `Sie`.
6. **Refund timing told to customers (1–3 days confirmation, 3–5 days for the credit) vs the policy bible's 7 business days / 1–2 business days.** Agents almost never quote the policy timing (3 of 221 replies). The two numbers describe different things (confirmation vs money arriving), but the Helper currently has no guidance on which number to give when. Adopt the agents' two-step wording (§3.5) for confirmations; keep the policy timing for the return block only if the store policy states it.
7. **Agents sometimes re-offer a lower % after a higher one was refused, and re-ask for photos already sent** (§6.2) — process failures, not rules. The Helper must not copy them (see §6.2 and §7).

### 5.3 Gaps — the Helper has no guidance at all

- OOS customer-facing language: **zero** occurrences of "out of stock", "free upgrade" or "store credit" in 221 public replies. The OOS SOPs (skills 11–13) cannot be validated against live public replies — OOS is handled through "Important Update" automation mails (empty conversation lists) and private notes. The Helper's OOS templates are SOP-accurate but unproven in live threads; do not auto-draft OOS replies from public-reply patterns alone (§7).
- PayPal vs credit-card handling in replies: no observable difference (§3.1). The OOS SOP's PP/CC/€40 decision tree never surfaces in public replies.
- No guidance on: the 50% reorder, the 4–6-hour change window, the "Last day to return" date, refund-status confirmations, photo requests, free replacement, upsell disputes, marketing refusals, or when to escalate to a manager (the "manager confirmed" step in the 20% ladder).
- No guidance on detecting the round of negotiation from thread history (the ladder depends on it).

---

## 6. What the team does badly (the Helper must NOT copy)

### 6.1 The wrong-size loop (ticket 436958, Madison Wear — the worst thread in the sample)

A customer received size 8 instead of ordered size 11 and sent photos proving it. Across 6 agent replies in 5 days:

1. Agent 1 asked for photos of the item + size label, promising a free replacement in size 11 if confirmed.
2. Agent 2 asked for *another* photo (measurement photo "similar to the reference photo below").
3. Agent 3 said "unable to identify a clear sizing issue" and asked for measuring-tape photos + label — the customer replied that he felt accused of dishonesty.
4. Agent 4 falsely claimed "the correct-size product has been delivered to you" and offered the 50% reorder.
5. Agent 5 offered 10% or return ("We do not provide prepaid return labels").
6. Agent 6 asked for measuring-tape photos **again** — restarting the loop.

**Lessons for the Helper:** never ask for evidence the thread already contains; never state a delivery/replacement as fact unless the thread proves it; if two photo requests have already been made, stop and ask the agent instead of drafting a third. A draft that re-asks for photos is worse than no draft.

### 6.2 Other failure modes observed

- **Contradictory statements in one thread:** "correct size delivered" (false) vs "wrong size sent" (true). The Helper must check the thread for contradictions before drafting and flag them.
- **Re-offering a refused option:** 10% re-offered after the customer had already rejected it and asked for a replacement. The ladder (§3.1) exists precisely to prevent this.
- **Mid-thread "du"/"Sie" switching** and **different agents giving different answers** (15% then 20% then 25% in one thread). The Helper's job is to be the consistent voice the thread lacks — it must read the whole thread and continue from the *latest* offer, not restart.

---

## 7. Making the Helper automatic — decision rules, and what must NOT be auto-drafted

Aman's goal: paste the whole ticket conversation, the Helper works out the store, the issue and what the customer wants, and drafts a ready reply in the team's own structure, framed in our favour — no master prompt needed.

### 7.1 What the Helper must work out from the conversation alone (no master prompt)

1. **Store** — from the support mailbox / domain / brand in the thread; if it cannot be identified with confidence, draft with no policy numbers at all (existing rule).
2. **Language** — English, German or Dutch from the customer's messages; reply in that language. German defaults to formal `Sie`.
3. **Issue type** — return/refund, wrong size/item, damaged/defective, cancellation, upsell dispute, late delivery/tracking, order change, product question, refund status, marketing mail. Keywords + the customer's explicit ask, not the subject line (subjects are usually generic or auto-generated).
4. **Negotiation round** — scan the thread for % figures already offered (10/15/20) and whether the customer refused them; the next offer follows the ladder (§3.1). If a % was already offered and the customer accepted it, draft the confirmation (§3.5), not a new offer.
5. **Order facts** — order number, purchase/delivery dates, items, sizes, colours, tracking number, payment method if stated. Render the order-details block (§2 Step 2). Compute "Last day to return" = delivery date + 30 days.
6. **What the customer wants** — the latest customer message governs, but the whole thread governs the offer: a customer who already refused 10% and 15% gets 20% as final, not a fresh 10%.

### 7.2 Auto-draft decision rules (summary table)

| Issue | Offer first | If customer pushes back | Stop / ask the agent when |
|---|---|---|---|
| Return / refund (fit, changed mind, disappointed) | 10% partial refund + return-for-full-refund block | 15%, then 20% as final ("maximum / limited-time / manager confirmed"); more than 20% → return route only | Customer demands >20% without return after 20% was already offered as final; customer threatens legal/chargeback/PayPal dispute; refund already processed |
| Wrong size / wrong item | Ask for 2 photos (item + size label); promise free replacement if confirmed | If photos already in thread → confirm free replacement; if size label shows correct size sent → 50% reorder | Photos already requested twice with no resolution; thread contradicts itself (agent said delivered, customer says not); customer reports fraud |
| Damaged / defective / differs from photos | Ask for photos (item + defect + label) | If verified in thread → free replacement, no extra cost | No photos and customer insists on refund without evidence; item clearly used/worn (policy question) |
| Free return label asked | Refuse once ("unable to provide a prepaid return label"), give return route + partial-refund alternative | Repeat the refusal once, same wording; do not escalate the offer because of the label ask | Customer cites a disability / legal right to free return (needs human review) |
| Cancellation (unprocessed) | Refuse + policy link + size/colour/swap options, 4–6-hour deadline | Same refusal; if shipped, tracking link + return-after-delivery | Customer claims the order was never placed / fraud; payment already disputed |
| Upsell dispute ("I only ordered one") | Upsell explanation + itemised order + cancellation refusal + change options (4–6 h) | Same; if shipped, tracking + return-after-delivery | Customer claims unauthorised transaction and records cannot be checked from the ticket |
| Late delivery / tracking | Apology + tracking link + status; discount code only if agent instructed it | Same; escalate to carrier check if tracking shows no movement for days | No tracking number anywhere in the thread; parcel marked delivered but customer says not received (possible lost-parcel claim) |
| Order change (size/colour/product) | Confirm the exact change + new item list + tracking-on-shipment note | Ask one clarifying question | Any ambiguity about which item/size/colour |
| Refund status | Confirmation wording (§3.5) — only if the thread shows the refund was registered/processed | Same | No evidence in the thread that a refund was decided |
| Product question | Ask for product link / screenshot / photo | Answer from the product page if the link is in the thread | Product cannot be identified |
| Marketing / SEO / partnership pitch | Firm refusal template (§3.10) | Same | It is actually a supplier/carrier/partner the team works with (not a cold pitch) |

### 7.3 Cases that must NOT be auto-drafted (human decision first)

1. **Customer demands more than 20% without return after 20% was already offered as final.** The next step is a human/manager decision, not a bigger number.
2. **OOS full-refund demands.** The SOP requires checking fulfilment in Shopify, identifying the supplier, and supplier/Slack/tracker steps before anything is said to the customer. No public reply in the sample shows this being done by email alone.
3. **Wrong-size disputes where the evidence conflicts** (photos vs order records, or an agent already made a false claim in the thread, e.g. ticket 436958). A draft would repeat or compound the error.
4. **Fraud / unauthorised-transaction claims** where the order records cannot be verified from the ticket text.
5. **Legal or statutory claims** (Consumer Rights Act, EU withdrawal rights, chargeback threats, PayPal dispute already filed). Agents acknowledge statutory rights are not overridden by T&Cs — a draft must not argue the law.
6. **Store unknown or Cevelle (UNVERIFIED).** No policy numbers, no return address, no refund timing — draft only the apology + one question, and flag it.
7. **Refund already processed, or a duplicate refund risk** (customer asks again after a confirmation was sent).
8. **Return after the 30-day window, or a worn/used/damaged-by-customer item** — a goodwill exception needs a human.
9. **A thread that already contains a contradiction** (two agents said different things) — the Helper must flag it, not pick a side.
10. **Anything the Helper cannot parse:** no identifiable issue, mixed languages, or a customer message that is only an attachment/image with no text.
11. **Internal/system mail** (supplier, carrier, review notifications, "Important Update" automation) — no customer reply should be drafted at all.

### 7.4 Minimum the auto-draft must always do

- Read the whole thread, not just the last message, and continue from the latest offer/state.
- Render the order-details block and the correct store's return block (Wu Xi vs Pan Da).
- Use the team's structure (§2) and the functional I/we split (§4.1): "we" for the apology, "I" for the offer.
- End with exactly one next step ("Please let me know which option you prefer") and the store sign-off.
- Never invent: no % above the ladder step, no refund confirmation without evidence, no delivery date, no free label, no policy number for an unknown store, no attachment it cannot attach.
- If any §7.3 case applies, draft nothing — instead show the agent a one-line reason ("Needs a human: …") and the relevant thread facts.

---

## 8. Concrete Helper updates to make (from this analysis)

1. **New skill — the negotiation ladder (10 → 15 → 20, final).** Include the exact EN/DE wordings, the "maximum / limited-time / manager confirmed" framing for 20%, the rule to detect the round from thread history, and the ban on re-offering a refused %. Note the single 25% breach as a forbidden example.
2. **New skill — the 50% reorder option.** Wrong size only, only when the size label confirms the correct size was sent; keep the current item.
3. **New skill — the standard reply structure (§2).** Greeting → order-details block (with computed last-return-day) → apology → bridge → options in fixed order → return block → close. Include the verbatim return block for Wu Xi and Pan Da, the five "Important Return Information" bullets, the Aussie 15%/85% line, and the return-form + tracking-number instruction.
4. **New skill — cancellation + upsell disputes.** Refusal + policy link + 4–6-hour change window + tracking link; the upsell explanation with itemised order; the unauthorised-transaction rebuttal.
5. **New skill — photo requests and free replacement.** Which photos, in which order, the free-replacement promise, and the hard stop after two photo requests (§6.1).
6. **New skill — refund-status confirmations.** The two Dale/finance wordings (1–3 days confirmation; 3–5 days for the credit), with the rule never to invent a confirmation.
7. **New skill — automatic drafting (no master prompt).** The §7.1 detection list, the §7.2 decision table and the §7.3 do-not-draft list. This is the behaviour Aman asked for: paste the conversation, get a ready reply.
8. **Fix skill 13 (OOS full refund):** scope "registered, never issued" to OOS full-refund confirmations only. The team's standard template uses "issued" everywhere else.
9. **Fix the "always I, never We" rule (MEMORY.md + skill 1/house style):** adopt the functional split — "we" for apologies and team confirmations, "I" for offers and commitments. Per-author data shows no agent writes "I" throughout.
10. **Fix German formality:** standardise on formal `Sie`; never switch to `du` mid-thread.
11. **Add the Aussie restocking-fee line to the return block** (15% fee → 85% refunded) and warn that a BRÜHNN agent once mentioned a 15% restocking fee that no policy states — do not reproduce it for BRÜHNN/DRÜHNN.
12. **Add the marketing-refusal template** (§3.10) and the "Anna / Eric / Dale" sign-off rules (store name by default; "Anna" for OOS templates; "Dale" for finance confirmations only).
13. **Add a "do not re-ask" rule:** never ask for information or photos already present in the thread; if two photo requests have already been made, stop and flag for the agent.
14. **Add a thread-contradiction check:** if two agents said different things (e.g. different % offers, or "delivered" vs "not delivered"), flag it and do not draft over it.
15. **Regenerate `desktop/src/memory.js` from `memory/` before the next .exe build** (already noted 7 Dec — still outstanding; the new skills above must be in it, or the .exe ships without them).

---

## 9. Method notes and open items

- **Attribution:** agent names could not be verified from the API (§1.3). If Aman, Zahid or Sahil want their own reply patterns separated, the reliable route is a Freshdesk key with agent-read permission, or reading named threads in the web UI.
- **OOS:** no public-reply evidence exists in this sample for the OOS SOPs. Before the Helper auto-drafts OOS replies, the team should confirm the OOS templates against real OOS threads (including the "Important Update" automation mails, whose bodies are not in the conversation API).
- **Cevelle Fashion:** 3 tickets in the Oct sample; policy pages remain UNVERIFIED (per the policy bible). Nothing in the replies quoted a Cevelle policy — correct behaviour, keep it.
- **Dutch:** only 1 Dutch reply in 221 (Sophie By Mae). Dutch drafting quality cannot be validated from this sample.
- **Counts:** enumeration stopped at 22,184 unique tickets (created 6 Oct – 7 Dec) because Freshdesk rate-limited the API (HTTP 429) after ~22,000 requests; the remaining gap is pages 174–249 (created ≈21 Oct – 9 Nov) and pages 295 to the end (created 1–5 Oct plus a September-created tail). Resume with the transient key (same pattern as §1.1): `FD_KEY='…' python3 ~/workspace/fd-analysis-scratch/bin/fd_fetch.py list --out ~/workspace/fd-analysis-scratch/fd_tickets.jsonl --start-page 174 --end-page 249` and then `… --out ~/workspace/fd-analysis-scratch/fd_tickets_p250.jsonl --start-page 295 --end-page 520`. The script dedups by ticket id, so re-running is safe. Estimated true total updated Oct–Nov ≈19,000–20,000 (§1.2).
- **Raw data:** ticket lists and conversation extracts used for this analysis are in `~/workspace/fd-analysis-scratch/` (NOT in the repo, NOT in `your_files/`). They contain customer data and should be deleted after this analysis is accepted. The API key was used transiently only and is not stored anywhere in this report, in any file, or in memory.

---

## Appendix — numbers used in this report (221 public agent replies)

- Languages: EN 123 (56%), DE 97 (44%), NL 1.
- "I" 31%, "ich" 29%, "we" 36%, "wir" 28%; "Anna" 18%, "Eric" 10%, "Dale" 2%.
- % figures mentioned: 10% ×36, 15% ×17, 20% ×16, 50% ×13 (half-price reorder), 85% ×5 (Aussie restocking), 70% ×2 (customer asks), 30% ×1 (customer asks), 25% ×1 (agent offer — the cap breach).
- Partial refund mentioned 45 (20%); full refund 29 (13%); policy URL included 63 (29%); tracking link 27 (12%); photo requested 16 (7%); "cancel"/"stornieren" 59 (27%).
- "out of stock" / "free upgrade" / "store credit" / "registered": 0 each. "issued": 8 (all in the standard return template).
- Reply authors: 13 distinct user_ids; top four wrote 40, 39, 35 and 28 replies.
