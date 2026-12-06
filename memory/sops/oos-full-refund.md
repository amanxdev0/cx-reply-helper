# SOP — OOS: When the Customer Demands a Full Refund

Source: Freshdesk Solutions article 1060000156179, "SOP: Out-of-Stock Orders When the Customer Demands a Full Refund"
https://primeamsterdam.freshdesk.com/support/solutions/articles/1060000156179
Created by Harsh Aggarwal, modified Thu 19 Nov 2026. Resolvify Global Business Solutions, Customer Support Team, v1.0.
This file is a structured summary for the CX Reply Helper's memory. For the exact wording, see the source article linked above.

## When to use this SOP
Only when all three are true:
- The order / product is out of stock.
- All alternatives from the OOS SOP have already been offered.
- The customer has refused every option and clearly demands a full refund.
If alternatives have not been offered yet, go back to the OOS SOP first.

## Golden rules
- Check first, confirm later. Never confirm anything to the customer until the fulfilment status is checked.
- Say "registered", never "issued". The refund is registered with the refunds team, never already issued.
- Use the right supplier's channels: Dayone orders in Dayone channels, Panda orders in Panda channels. Never mix them.
- Update every place: size sourcing sheet, Slack, refund tracker sheet, and the ticket. Missing one is a common error.
- Slack: search the order number first, reply in the existing thread if there is one. Start with the order number (no #), then store name, then the message, then tag the right people.

## Step 1 — Check fulfilment in Shopify
- Unfulfilled: follow Scenario A.
- Fulfilled, but has not moved from the supplier's warehouse: follow Scenario B.
- Fulfilled and already left the warehouse / in transit: this SOP does not cover it. Ask the team lead before replying.

## How to identify the supplier
Method 1 — store list (current name / old name / supplier):
- Falken Mode (BergwaltMode / Alpiner Stil) — Dayone, no supplier currently assigned, Panda asked
- Glamstadt — Dayone up to order #42940, Panda from #42941
- Cilvella, Sophia Fashion, Aussie Fashion (Aussie Vogue), Maison Avery / Cevelle Fashion, DRÜHNN (BRÜHNN), Rose Malibu (Celia Moda) — Dayone
- Sophie By Mae / Prime Amsterdam — Dayone, last order #Prime Amsterdam62279, no supplier currently assigned
- Stella Carolina (Alora Studio), Maison Avery / Madison Wear, North Society, Elle Lane, Nora Monroe (Auvorae) — Dayone
- Sophie By Mae / Velanora — Panda
- Check both current and old store names; for stores marked "see note", confirm with Method 2.
Method 2 — search the order number on both sheets:
- Backend - Size Sourcing sheet = Dayone
- CS - Order Size sheet = Panda

## Scenario A — Order is UNFULFILLED
Goal: cancel with the supplier before they bill us.
- A1: Identify the supplier.
- A2: Notify the supplier in both places — size sourcing sheet (order cancelled, do not bill us) and the supplier's Slack size sourcing channel (Dayone: dayone-size-sourcing, tag Arin and Chenny; Panda: panda-size-sourcing, tag Winter and Early). Message format: order number (no #), store name, message.
- A3: Refund tracker entry: supplier confirms refund? No. Amount confirmed? 0.
- A4: Notify Harsh in accepted-refund with refund percentage (100%), reason, and ticket ID.
- A5: Only after A2–A4, reply to the customer: the refund is registered, it will be issued within 1–3 business days. Never say issued or processed.

## Scenario B — Order is FULFILLED, but not moved from the warehouse
Goal: recover our cost from the supplier. Runs over about two days.
- B1: Ask the supplier to refund 100% of COGS, on the size sourcing sheet and on Slack.
- B2: Tell the customer a confirmation is coming in 24 hours, and they may contact us after 24 hours for an update.
- B3: Set the ticket to Pending, add a private note: "Waiting for supplier to refund us for OOS product or order".
- B4: Check the next day for the supplier's reply / refund screenshot. If no reply after 24 hours, follow up in the same Slack thread (do not start a new message). If still no reply, tell the team lead.
- B5: Refund tracker entry: supplier confirms refund? Yes, amount = the amount the supplier refunded.
- B6: Notify Harsh in accepted-refund, same as A4.
- B7: Tell the customer the refund is registered and approved, it will be issued within 1–3 business days, then resolve the ticket.

## Customer wording — use "registered", in the customer's language
- Scenario A: refund registered, will be issued within 1–3 business days.
- Scenario B, step B2: applied for the refund, will confirm within 24 hours.
- Scenario B, step B7: refund registered and approved, will be issued within 1–3 business days.
- German versions are in the source article, section 9.

## Do / Don't
Do: check fulfilment in Shopify first; identify the supplier correctly; update sheet, Slack, tracker and Harsh; use "registered" wording; keep the ticket Pending with the private note while waiting (Scenario B).
Don't: tell the customer the refund has been issued; mark "Yes" in the tracker before the supplier actually confirms; post a Dayone order in a Panda channel or vice versa; skip the "do not bill us" notice for unfulfilled orders; use this SOP before offering all OOS alternatives.
If a case does not fit, do not guess — ask the team lead.
