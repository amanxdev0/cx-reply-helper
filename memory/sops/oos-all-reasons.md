# SOP — Out of Stock, All Reasons (OOS)

Source: Freshdesk Solutions article 1060000156118, "OOS- ALL Reasons"
https://primeamsterdam.freshdesk.com/support/solutions/articles/1060000156118
Created by Harsh Aggarwal, modified Thu 5 Nov 2026.
This file is a structured summary for the CX Reply Helper's memory. For the exact wording, see the source article linked above.

## Golden rule — check the other supplier first
For every OOS reason, first check if the original item is in stock with the other supplier.
While waiting, note in the Size Sourcing Sheet, CS-Agent-Action column: waiting for other supplier to confirm.
- If the other supplier has it: ask them to fulfil and dispatch the original item, comment in Shopify which supplier fulfilled it and why, update the CS-Agent-Action note, do not draft the product.

## 1. Similar model / item / style available
Only send an outbound (OB) email for customer confirmation when ALL three are true:
1. Payment is PayPal
2. Total OOS amount is above €40 (add all OOS items together)
3. The similar model has a high / visible difference from the original

Otherwise dispatch without customer confirmation:
- Credit card, any amount, any difference: dispatch, write "send similar model", mark row orange, Shopify comment that supplier was asked to dispatch without confirmation due to CC, share with Ankit to change images to the similar model.
- PayPal, below €40: dispatch without confirmation, same notes, reason LV.
- PayPal, above €40, low difference: dispatch without confirmation, reason Low Difference.
- PayPal, above €40, high difference: send OB email, framed as a free upgrade (do NOT say the original is OOS), attach the upgraded product picture, ask if interested. Write "waiting for customer's confirmation", keep ticket Pending, add a ticket note, follow up after 2 days. Log in Shopify that OB was sent and is waiting. If the customer accepts, log again and notify the supplier. Share with Ankit to change images.

## 2. Different material (e.g. Polyester / PU)
- Always ask the supplier to dispatch, no matter the payment method or amount. Write "send different material".
- Notify Ankit to update the product description (material).
- Comment in Shopify, naming the material, that the supplier was asked to dispatch without customer confirmation and Ankit was informed.

## 3. Colour difference
- Credit card: dispatch immediately without confirmation, write "send similar color", Shopify comment, share with Ankit to change images.
- PayPal, below €40: dispatch without confirmation, reason LV.
- PayPal, above €40, low colour difference: dispatch without confirmation, reason Low Color Difference.
- PayPal, above €40, high colour difference: send OB email using the upgrade template, write "waiting for customer's confirmation", keep ticket Pending, follow up after 2 days, log in Shopify. Share with Ankit to change images to the actual colour.

## 4. A particular colour is completely OOS
- Always send an OB email asking the customer to confirm a different available colour, no matter whether paid by CC or PayPal.
- Also ask the original supplier which colours are available.
- Write "waiting for customer's confirmation", keep ticket Pending, follow up after 2 days, comment in Shopify naming the OOS colour, remove that colour from the product page.
- If the customer agrees to a different colour / product / change, log exactly what they agreed and what was done in Shopify.

## 5. Size OOS — minimum / maximum / a particular size unavailable
- Check the other supplier, and at the same time request the size chart and search for it in Slack or DayOne ERP (if the supplier is DayOne).
- If found, add the size chart as a Shopify comment. If not found, proactively request it from the original supplier.
- If the other supplier has the size: ask them to fulfil, log in Shopify, remove the original supplier's size chart from the earlier comment, update CS-Agent-Action.
- If neither has it: remove all unavailable sizes from the product page. Follow up for the size chart if still not provided.
- Once the size chart is available, share it with the customer by OB email, translated into the customer's language, and frame it as a cross-check ("did you select the correct size?") — do NOT tell the customer the size is OOS. Ask which size suits best.
- Write "size chart sent to cx for confirmation", keep ticket Pending, follow up after 2 days, act on the customer's reply.

## 6. One size fits all
- Ask the supplier to dispatch without customer confirmation (no size label in the product).
- Update the product page to one-size-fit and remove all size options.
- Comment in Shopify and write "send one size" under CS-Agent-Action.

## 7. Miscellaneous
- Children's clothing: share the actual size chart, get size confirmation, then dispatch. Update the size chart on the product page. Log in Shopify; if the customer confirms a size, log a second comment with that size and notify the supplier.
- Logo / no logo, and different buttons: below €40 total, dispatch without confirmation and log in Shopify; above €40, get customer confirmation first. Inform Ankit to change pictures accordingly.
- Infringement: inform the customer the order is not in stock, offer another product from the same range on the website and share the similar range URL, take the product offline, and comment in Shopify.

## Skills this SOP adds to the Helper
- OOS decision skill: payment method + €40 threshold + difference level decides dispatch vs. OB email.
- OB framing skill: present a swap as a free upgrade, never lead with "out of stock".
- Size-chart skill: find, translate, and share the chart as a cross-check, not as an OOS notice.
- Logging skill: every step gets a CS-Agent-Action note and a Shopify comment, in the exact wording the SOP uses.
- Follow-up skill: any ticket waiting for customer confirmation stays Pending, with a ticket note and a 2-day follow-up date.
