/* Nova CX Reply Helper — Freshdesk v1.1.0
   Reads the open ticket, takes your master prompt / instruction,
   and drafts a customer-ready reply. Read-only drafting only.
   Nothing is sent in Freshdesk without you pressing Send yourself.
   Your API key (if you add one) is stored only in this browser
   (chrome.storage.local) and is never sent to Nova / Muse.

   STRICT STORE POLICIES — v1.1.0
   Source: STORE_POLICIES.md, checked 4 Dec 2026 from the exact
   policy URLs Aman Singh listed. The helper quotes ONLY the
   selected store's policy. No free return label is offered as
   policy by any readable store. If a fact is NOT STATED or
   UNVERIFIED for that store, the AI must not state it as policy.
   The 15% template and the Sophia 10% template are AGENT OFFERS,
   not policy terms, and are never auto-applied.
*/
(function () {
  if (window.__novaCxLoaded) return;
  window.__novaCxLoaded = true;

  /* ---------- STORE POLICIES (from STORE_POLICIES.md, 4 Dec 2026) ---------- */
  var STORE_POLICIES = {
    "cilvella": {
      brand: "Cilvella", domain: "cilvella.com", language: "English", supportEmail: "support@cilvella.com",
      returnWindow: "30 days from the delivery date to request a return.",
      condition: "Unused and unworn, in original condition, with all original packaging. FAQ adds: in new, unworn condition with all original tags attached; worn or washed items not accepted.",
      returnStart: "Email support@cilvella.com with the order number; the team guides you through each step. No online return form.",
      returnAddress: "Provided exclusively via email after submitting the request — do NOT quote an address in a reply; tell the customer the address will be sent by email. Do not send items before written confirmation.",
      whoPays: "Customer pays return shipping. Whether return shipping is refundable is NOT STATED — do not state it either way.",
      freeLabel: "No — no free return label is offered anywhere in the policy.",
      refundTiming: "Within 7 business days to the original payment method, once the return arrives and passes inspection; the bank/provider may take a few additional days.",
      restocking: "No restocking fee ('We never charge restocking fees').",
      partial: "Partial refund NOT stated in the policy — do not offer a partial % as policy. A % is only an agent goodwill offer, if the agent explicitly instructs it.",
      cancellation: "CONTRADICTORY wording — quote as written, do not smooth it: 'we are unable to cancel an order once it has been placed', but also 'Cancellations depend on whether the order has already entered processing — once dispatched, we are unable to cancel it', and 'If your order has not yet been shipped, we may still be able to assist with certain changes.' Colour/variant changes can often still be made after confirmation. Contact support@cilvella.com as soon as possible, ideally within the first few hours.",
      exchange: "Exchanges possible within 30 days if unworn / in original condition, via email. Defective/damaged: email photo/video, team validates, free replacement shipped, tracking provided.",
      tracking: "Trackable shipping method recommended (not stated as required).",
      returnForm: "No online return form; start by email.",
      damagedDeadline: "No separate damaged-report deadline stated.",
      policyLinks: ["https://cilvella.com/", "https://cilvella.com/pages/refund-return-policy", "https://cilvella.com/pages/shipping-policy", "https://cilvella.com/pages/faq"],
      notes: "Shipping: processing 1-3 business days, transit 3-7, total 4-10 business days per the shipping policy; the FAQ says 4-8 — internal conflict, do not present one figure as certain. Free outbound shipping, no minimum."
    },
    "auvorae": {
      brand: "Nora Monroe", domain: "auvorae.com", language: "English", supportEmail: "support@nora-monroe.com",
      returnWindow: "30 days from the day the order is delivered to request a return.",
      condition: "Unused, in original condition, returned with all packaging included. No restocking fees.",
      returnStart: "Email support@nora-monroe.com with the order number; the team guides you through each step. No online return form.",
      returnAddress: "Wu Xi, Building 4, 4th Floor, 58 Baiye Road, Dongguan, Guangdong 523000, China — provided exclusively via email in the return form; do NOT paste this address into a customer reply unless the agent already gave it in the thread.",
      whoPays: "Customer pays return shipping. Whether return shipping is refundable is NOT STATED — do not state it either way.",
      freeLabel: "No — no free return label is offered anywhere in the policy.",
      refundTiming: "Within 7 business days to the original payment method, once the return arrives and is inspected; the bank/provider may take extra time.",
      restocking: "No restocking fee.",
      partial: "Partial refund NOT stated in the policy — do not offer a partial % as policy.",
      cancellation: "If the order has not yet been shipped, the store may still be able to assist with certain changes. However, due to fast order processing, 'we are unable to cancel an order once it has been placed.' Contact as soon as possible after placing the order.",
      exchange: "Exchanges for another size/style via email. Defective: email photo/video, validation, free replacement, tracking provided.",
      tracking: "Trackable shipping method recommended (not stated as required).",
      returnForm: "No online return form; start by email.",
      damagedDeadline: "No separate damaged-report deadline stated.",
      policyLinks: ["https://auvorae.com/", "https://auvorae.com/policies/refund-policy", "https://auvorae.com/policies/shipping-policy", "https://auvorae.com/pages/frequently-asked-questions-faq"],
      notes: "Brand on site is Nora Monroe, not Auvorae; use the brand name and support@nora-monroe.com in replies. Shipping: processing 1-3 business days (FAQ says 1-2), transit 3-7, total 4-10 business days. Free shipping, no minimum, to US, UK, Canada, Australia, Germany, France, Italy only — do not quote the homepage 'FREE SHIPPING WORLDWIDE' over the policy."
    },
    "north-society": {
      brand: "North Society", domain: "north-society.com", language: "English", supportEmail: "support@north-society.com",
      returnWindow: "30 days from the day the order is delivered.",
      condition: "Unused, in original condition, returned with all packaging included. No restocking fees.",
      returnStart: "Email support@north-society.com with the order number. No online return form.",
      returnAddress: "Wu Xi, Building 4, 4th Floor, 58 Baiye Road, Dongguan, Guangdong 523000, China — provided exclusively via email in the return form; do NOT paste this address into a customer reply unless the agent already gave it in the thread.",
      whoPays: "Customer pays return shipping. Whether return shipping is refundable is NOT STATED — do not state it either way.",
      freeLabel: "No — no free return label is offered anywhere in the policy.",
      refundTiming: "Within 7 business days to the original payment method, once the return arrives and is inspected; the bank/provider may take extra time.",
      restocking: "No restocking fee.",
      partial: "Partial refund NOT stated in the policy — do not offer a partial % as policy.",
      cancellation: "May assist with certain changes if not yet shipped; 'unable to cancel an order once it has been placed.' Contact as soon as possible.",
      exchange: "Exchanges for size/style via email; defective products follow the 4-step free-replacement process (photo/video, validation, free replacement, tracking).",
      tracking: "Trackable shipping method recommended (not stated as required).",
      returnForm: "No online return form; start by email.",
      damagedDeadline: "No separate damaged-report deadline stated.",
      policyLinks: ["https://north-society.com/", "https://north-society.com/policies/refund-policy", "https://north-society.com/policies/shipping-policy", "https://north-society.com/pages/frequently-asked-questions-faq"],
      notes: "Policy text is word-for-word identical to Auvorae / Madison Wear, including the same return address. Shipping: processing 1-3 business days (FAQ says 1-2), transit 3-7, total 4-10 business days. Free shipping to US, UK, Canada, Australia, Germany, France, Italy only."
    },
    "madison-wear": {
      brand: "Maison Avery", domain: "madison-wear.com", language: "English", supportEmail: "support@maison-avery.com",
      returnWindow: "30 days from the day the order is delivered.",
      condition: "Unused, in original condition, returned with all packaging included. No restocking fees.",
      returnStart: "Email support@maison-avery.com with the order number. No online return form.",
      returnAddress: "Wu Xi, Building 4, 4th Floor, 58 Baiye Road, Dongguan, Guangdong 523000, China — provided exclusively via email in the return form; do NOT paste this address into a customer reply unless the agent already gave it in the thread.",
      whoPays: "Customer pays return shipping. Whether return shipping is refundable is NOT STATED — do not state it either way.",
      freeLabel: "No — no free return label is offered anywhere in the policy.",
      refundTiming: "Within 7 business days to the original payment method, once the return arrives and is inspected; the bank/provider may take extra time.",
      restocking: "No restocking fee.",
      partial: "Partial refund NOT stated in the policy — do not offer a partial % as policy.",
      cancellation: "May assist with certain changes if not yet shipped; 'unable to cancel an order once it has been placed.' Contact as soon as possible.",
      exchange: "Exchanges for size/style via email; defective products follow the 4-step free-replacement process (photo/video, validation, free replacement, tracking).",
      tracking: "Trackable shipping method recommended (not stated as required).",
      returnForm: "No online return form; start by email.",
      damagedDeadline: "No separate damaged-report deadline stated.",
      policyLinks: ["https://madison-wear.com/", "https://madison-wear.com/policies/refund-policy", "https://madison-wear.com/policies/shipping-policy", "https://madison-wear.com/pages/frequently-asked-questions-faq"],
      notes: "Brand on site is Maison Avery, not Madison Wear; use the brand name and support@maison-avery.com in replies. Policy text is word-for-word identical to North Society / Auvorae. Shipping: processing 1-3 business days (FAQ says 1-2), transit 3-7, total 4-10 business days."
    },
    "riverstone-wear": {
      brand: "Elle Lane", domain: "riverstone-wear.com", language: "English", supportEmail: "support@elle-lane.com",
      returnWindow: "30 days from the day the order is delivered to request a return.",
      condition: "Unused, in original condition, returned with all packaging included. 'Tags intact' is NOT explicitly stated in the policy — do not quote it as policy.",
      returnStart: "Email support@elle-lane.com with the order number; the team guides you through each step.",
      returnAddress: "Wu Xi, Building 4, 4th Floor, 58 Baiye Road, Dongguan, Guangdong 523000, China — provided exclusively via email in the return form; do NOT paste this address into a customer reply unless the agent already gave it in the thread.",
      whoPays: "Customer pays return shipping. Whether return shipping is refundable is NOT STATED — do not state it either way.",
      freeLabel: "No — no free return label is offered anywhere in the policy.",
      refundTiming: "Within 7 business days to the original payment method, after the return arrives and is inspected; the bank/provider may take extra time.",
      restocking: "No restocking fee ('We never charge restocking fees').",
      partial: "Partial refund NOT offered anywhere in the policy — do not offer a partial % as policy.",
      cancellation: "If the order has not yet been shipped, the store may still be able to assist with certain changes. However, 'we are unable to cancel an order once it has been placed.' Contact as soon as possible after placing the order. Wording is internally contradictory — quote it as written.",
      exchange: "Exchanges offered. Defective: email photos/video, validation, free replacement, tracking provided.",
      tracking: "Trackable shipping method recommended (not stated as required).",
      returnForm: "No online return form; start by email. Return address is provided via email in the return form.",
      damagedDeadline: "No separate damaged-report deadline stated.",
      policyLinks: ["https://riverstone-wear.com/", "https://riverstone-wear.com/policies/refund-policy", "https://riverstone-wear.com/policies/shipping-policy", "https://riverstone-wear.com/pages/frequently-asked-questions-faq"],
      notes: "Brand on site is Elle Lane, not Riverstone; use the brand name and support@elle-lane.com in replies. Shipping: processing 1-3 business days (FAQ says 1-2), transit 3-7, total 4-10 business days. Free delivery to US, UK, Canada, Australia, Germany, France, Italy only."
    },
    "alora-studio": {
      brand: "Stella Carolina", domain: "alora-studio.com", language: "English", supportEmail: "support@stella-carolina.com",
      returnWindow: "30 days from the day the order is delivered.",
      condition: "Unused, in original condition, returned with all packaging included. 'Tags intact' is NOT explicitly stated — do not quote it as policy.",
      returnStart: "Email support@stella-carolina.com with the order number.",
      returnAddress: "Wu Xi, Building 4, 4th Floor, 58 Baiye Road, Dongguan, Guangdong 523000, China — provided exclusively via email in the return form; do NOT paste this address into a customer reply unless the agent already gave it in the thread.",
      whoPays: "Customer pays return shipping. Whether return shipping is refundable is NOT STATED — do not state it either way.",
      freeLabel: "No — no free return label is offered anywhere in the policy.",
      refundTiming: "Within 7 business days to the original payment method, after the return arrives and is inspected.",
      restocking: "No restocking fee.",
      partial: "Partial refund NOT offered anywhere in the policy — do not offer a partial % as policy.",
      cancellation: "Changes may be possible if not yet shipped, but 'we are unable to cancel an order once it has been placed.' Contact as soon as possible.",
      exchange: "Exchanges offered; defective products follow the 4-step free-replacement process (photo/video, validation, free replacement, tracking).",
      tracking: "Trackable shipping method recommended (not stated as required).",
      returnForm: "No online return form; start by email.",
      damagedDeadline: "No separate damaged-report deadline stated.",
      policyLinks: ["https://alora-studio.com/", "https://alora-studio.com/policies/refund-policy", "https://alora-studio.com/policies/shipping-policy", "https://alora-studio.com/pages/frequently-asked-questions-faq"],
      notes: "Brand on site is Stella Carolina, not Alora Studio; use the brand name and support@stella-carolina.com in replies. Policy text is word-for-word identical to Elle Lane (Riverstone), including the same China return address. Shipping: processing 1-3 business days (FAQ says 1-2), transit 3-7, total 4-10 business days."
    },
    "sophia-fashion": {
      brand: "Sophia Fashion", domain: "sophia-fashion.co", language: "English", supportEmail: "info@sophia-fashion.com",
      returnWindow: "30 days from the day the order is delivered to request a return.",
      condition: "Unused, in original condition, returned with all packaging included. 'Tags intact' is NOT in the policy — the word 'tags' does not appear on the refund-policy page. Do NOT quote tags as policy.",
      returnStart: "Email info@sophia-fashion.com (note: .com, not .co) with the order number.",
      returnAddress: "Wu Xi, Building 4, 4th Floor, 58 Baiye Road, Dongguan, Guangdong 523000, China — provided exclusively via email in the return form; do NOT paste this address into a customer reply unless the agent already gave it in the thread.",
      whoPays: "Customer pays return shipping ('Return shipping costs are the responsibility of the customer'). Whether return shipping is refundable is NOT explicitly stated — do not state that it is non-refundable as policy.",
      freeLabel: "No — no free return label is offered anywhere in the policy.",
      refundTiming: "Within 7 business days to the original payment method, after the return arrives and is inspected.",
      restocking: "No restocking fee.",
      partial: "Partial refund NOT in the policy — no partial refund of any percentage appears on the refund-policy page. The 10% partial refund in ticket #450596 was an AGENT OFFER ONLY, not a policy term. Do not present any % as policy for Sophia Fashion.",
      cancellation: "An order 'cannot be canceled after it has been placed, regardless of the reason.' Changes (not cancellations) may in some cases be possible provided the order has not yet been shipped: changing size or colour, updating the shipping address, minor modifications. Contact as soon as possible; no guarantee all changes are possible.",
      exchange: "Exchanges offered; defective products follow the 4-step process (email photos/video, validation, free replacement, tracking).",
      tracking: "Trackable shipping method is only RECOMMENDED, not required. Do NOT say tracking is required for Sophia Fashion.",
      returnForm: "A return form is referenced only for the address ('provided exclusively via email in the return form'); the stated start step is emailing with the order number. Do not describe a form the customer must fill in as a requirement.",
      damagedDeadline: "No separate damaged-report deadline stated.",
      policyLinks: ["https://sophia-fashion.co/", "https://sophia-fashion.co/policies/refund-policy", "https://sophia-fashion.co/policies/shipping-policy", "https://sophia-fashion.co/pages/cancellation-policy"],
      notes: "Shipping: free to US, UK, Canada, Australia, Germany and Italy — France is NOT listed, unlike Elle Lane / Stella Carolina. Processing 1-3 business days, transit 3-7, total 4-10 business days. Ticket #450596 (Order #4180) verification: 30 days CONFIRMED; original condition CONFIRMED; tags NOT in policy; tracking required NOT confirmed; return shipping non-refundable NOT explicitly in policy; 10% partial refund NOT in policy."
    },
    "cevelle-fashion": {
      brand: "Cevelle Fashion", domain: "cevelle-fashion.com", language: "Italian (homepage; policy-page language UNVERIFIED)", supportEmail: "UNVERIFIED",
      returnWindow: "UNVERIFIED — policy pages could not be loaded on 4 Dec 2026 (network/DNS error). Do NOT state a return window.",
      condition: "UNVERIFIED — do not state any condition.",
      returnStart: "UNVERIFIED — do not state how to start a return.",
      returnAddress: "UNVERIFIED — do not quote any return address.",
      whoPays: "UNVERIFIED — do not state who pays return shipping.",
      freeLabel: "UNVERIFIED — do not promise or deny a free return label.",
      refundTiming: "UNVERIFIED — do not state any refund timing or method.",
      restocking: "UNVERIFIED — do not state any restocking fee.",
      partial: "UNVERIFIED — do not offer any partial refund % as policy.",
      cancellation: "UNVERIFIED — do not state any cancellation terms.",
      exchange: "UNVERIFIED — do not offer an exchange as policy.",
      tracking: "UNVERIFIED — do not state any tracking requirement.",
      returnForm: "UNVERIFIED — do not state any return-form requirement.",
      damagedDeadline: "UNVERIFIED.",
      policyLinks: ["https://cevelle-fashion.com/", "https://cevelle-fashion.com/policies/refund-policy", "https://cevelle-fashion.com/policies/shipping-policy", "https://cevelle-fashion.com/pages/politica-di-cancellazione"],
      notes: "ALL policy pages UNREAD on 4 Dec 2026 — browser.open failed with 'Page not found … (network error (DNS, timeout, or connection refused))' for all three policy URLs. Homepage (Italian, crawled 68 days earlier) loaded only. The helper must say the policy is unverified and ask / check instead of quoting any numbers."
    },
    "celia-moda": {
      brand: "Rose Malibu", domain: "celia-moda.co", language: "English", supportEmail: "Support@rose-malibu.com",
      returnWindow: "30 days from the delivery date.",
      condition: "Unused, in original condition, returned with all original packaging. 'Tags intact' is NOT explicitly stated — do not quote it as policy.",
      returnStart: "Email Support@rose-malibu.com with the order number; the team guides you through each step. No return form is mentioned on the refund-policy page.",
      returnAddress: "Wu Xi, Building 4, 4th Floor, 58 Baiye Road, Dongguan, Guangdong 523000, China — provided exclusively via email in the return form; do NOT paste this address into a customer reply unless the agent already gave it in the thread.",
      whoPays: "Customer pays return shipping. Whether return shipping is refundable is NOT STATED — do not state it either way.",
      freeLabel: "No — no free return label is offered; customer pays.",
      refundTiming: "Within 7 business days after the return arrives and passes inspection, to the original payment method; the bank/provider may take a few extra days.",
      restocking: "No restocking fee.",
      partial: "Partial refund NOT stated anywhere on the page — do not offer a partial % as policy.",
      cancellation: "An order cannot be canceled after it has been placed, regardless of the reason. Minor changes may be possible if the order has not yet shipped (size/colour, shipping address, minor modifications); contact as soon as possible, no guarantee.",
      exchange: "Exchanges: mention the exchange when contacting. Defective: 4-step process — email photos/short video, team validates, free replacement sent, tracking provided.",
      tracking: "Trackable shipping method recommended (not stated as mandatory).",
      returnForm: "No return form mentioned on the refund-policy page.",
      damagedDeadline: "No separate damaged-report deadline stated.",
      policyLinks: ["https://celia-moda.co/", "https://celia-moda.co/policies/refund-policy", "https://celia-moda.co/policies/shipping-policy", "https://celia-moda.co/pages/cancellation-policy"],
      notes: "Brand on site is Rose Malibu, not Celia Moda; prices in GBP, ships from Ireland to your door per About Us. Shipping: free to UK, US, Canada, Australia, Germany and Italy. Processing 1-3 business days, transit 3-7, total 4-10 business days."
    },
    "glamstadt": {
      brand: "Glamstadt", domain: "glamstadt.com", language: "German", supportEmail: "support@glamstadt.com",
      returnWindow: "30 days from the delivery date (30 Tage ab Lieferdatum).",
      condition: "Unused (unbenutzt), in original condition (im Originalzustand), with complete original packaging (mit vollständiger Originalverpackung). 'Tags intact' is NOT explicitly stated — do not quote it as policy.",
      returnStart: "Contact support@glamstadt.com with the order number (Bestellnummer); the team explains each step. No return form mentioned.",
      returnAddress: "Pan Da, Ningobo Penta Tech Co Ltd, Kaiyuan Road 225 lane, Jun super Electronic Technology, Jikai car second-floor Panda Li, Ningbo, Zhejiang 315033, China — given exclusively by email in the return form; do NOT paste this address into a customer reply unless the agent already gave it in the thread. Different recipient/city from the Dongguan stores.",
      whoPays: "Customer bears the return costs (Rücksendekosten trägt der Kunde). Whether return shipping is refundable is NOT STATED — do not state it either way.",
      freeLabel: "No — no free return label is offered; customer pays.",
      refundTiming: "Within 7 business days (7 Werktagen) after the return is received and checked, via the original payment method; the bank/provider may need a few extra days.",
      restocking: "No restocking fee (keine Wiederauffüllungsgebühren).",
      partial: "Partial refund NOT stated anywhere on the page — do not offer a partial % as policy.",
      cancellation: "Cannot be cancelled after placing, regardless of reason (nach der Aufgabe nicht mehr storniert werden kann, unabhängig vom Grund). Small changes may be possible if not yet shipped (size/colour, delivery address, smaller changes); contact as soon as possible, no guarantee.",
      exchange: "Exchanges: mention on contact. Defective: 4-step process — email photos/short video, team checks, free replacement (kostenloses Ersatzprodukt) sent, tracking provided.",
      tracking: "Tracking (Sendungsverfolgung) recommended so the parcel arrives safely — not stated as mandatory.",
      returnForm: "No return form mentioned.",
      damagedDeadline: "No separate damaged-report deadline stated.",
      policyLinks: ["https://www.glamstadt.com/", "https://www.glamstadt.com/policies/refund-policy", "https://www.glamstadt.com/policies/shipping-policy", "https://www.glamstadt.com/pages/stornierungsbedingungen"],
      notes: "German on all pages. Shipping: free within Germany, Austria, Switzerland, Canada, UK, US and Australia. Processing 1-3 Werktage, transit 3-7 Werktage, total 4-10 Werktage. Cut-off 17:00 CET (Berlin), Monday to Saturday."
    },
    "bruhnn": {
      brand: "DRÜHNN", domain: "bruhnn.de / druhnn.de", language: "German", supportEmail: "support@druhnn.de",
      returnWindow: "30 days after receipt of the delivery.",
      condition: "New, unworn condition (neuwertigem, ungetragenem Zustand), in original packaging WITH ALL LABELS/TAGS (mit allen Etiketten) — tags ARE explicitly required here, unlike most other stores. Products that cannot be returned for hygiene/safety reasons are clearly marked non-returnable in the product description.",
      returnStart: "Register the return WITHIN 30 days of receipt via the return form (Rückgabeformular); after registration, detailed return instructions arrive by email. This is a form-based process — do not tell the customer to 'just email'.",
      returnAddress: "DRÜHNN, Building 4, 4th Floor, 58 Baiye Road, Dongguan, Guangdong 523000, China — stated openly on the policy page (not email-only), so it may be quoted. Returns go via a central logistics centre outside the EU, which may mean higher shipping costs and longer times.",
      whoPays: "For regular returns the customer bears the immediate costs of return. Whether return shipping is refundable is NOT STATED. The homepage FAQ (not the policy page) says return costs are borne by the customer 'except for defective or wrongly delivered items' — the policy page does not repeat that exception, so do not quote it as policy.",
      freeLabel: "No — no free return label is offered for regular returns.",
      refundTiming: "Generally WITHIN 1-2 BUSINESS DAYS after the return is received and checked; depending on the payment provider up to 5 business days until credited; repayment via the same payment method as the original transaction. Do NOT quote 7 business days for DRÜHNN.",
      restocking: "No restocking fee (keine Wiederauffüllungsgebühren).",
      partial: "Partial refund NOT stated anywhere on the page — do not offer a partial % as policy.",
      cancellation: "Cannot be cancelled UNDER ANY CIRCUMSTANCES (unter keinen Umständen storniert werden kann). Minor adjustments may be possible if not yet shipped (size/colour, delivery address, small adjustments); contact as soon as possible, no guarantee.",
      exchange: "Exchanges for defective items only: email support@druhnn.de with clear photos/short video + description, team checks/confirms the defect, free replacement organised, tracking provided.",
      tracking: "Tracking is NOT explicitly required or recommended on the return-policy page — UNVERIFIED / not stated. Do not state a tracking requirement.",
      returnForm: "Return form (Rückgabeformular) REQUIRED — register within 30 days of receipt.",
      damagedDeadline: "No separate damaged-report deadline stated on the pages read.",
      policyLinks: ["https://bruhnn.de/", "https://bruhnn.de/pages/ruckgabe-und-widerrufsbelehrung", "https://bruhnn.de/pages/versandrichtlinie", "https://bruhnn.de/pages/stornierungsrichtlinie", "https://druhnn.de/pages/ruckgabe-und-widerrufsbelehrung", "https://druhnn.de/pages/stornierungsrichtlinie"],
      notes: "bruhnn.de and druhnn.de serve the same DRÜHNN store; policy texts are verbatim identical. bruhnn.de shipping: DE/AT only, free, processing 1-2 business days, transit 6-8 business days, total 7-10 business days — do NOT quote 4-10 days for DRÜHNN. druhnn.de shipping was NOT fetched (not in the URL list) — do not import bruhnn.de shipping figures for druhnn.de. Policy dates: Stand 23 Aug 2025, last update 3 Nov 2025."
    },
    "sophie": {
      brand: "Sophie By Mae", domain: "velanora-fashion.com / sophiebymae.com", language: "Dutch", supportEmail: "support@sophiebymae.com",
      returnWindow: "30 days after arrival (30 dagen na aankomst).",
      condition: "Unused, in the same state as received, and in original packaging. 'Tags intact' is NOT stated on the page — do not quote it. Gift cards and some health / personal-care items are non-returnable.",
      returnStart: "Contact customer service by email at support@sophiebymae.com. No general return form required.",
      returnAddress: "Pan Da, Ningobo Penta Tech Co Ltd, Kaiyuan Road 225 lane, Ningbo, Zhejiang, China 315033 — given in the policy; do not send the purchase back to the manufacturer.",
      whoPays: "Customer pays return shipping, EXPRESSLY INCLUDING defective items. Return shipping is NOT refundable — return costs are deducted from the refund.",
      freeLabel: "A return label IS offered (download/print, or sent digitally by email) but it is NOT FREE — its cost is deducted from the refund. NEVER promise a free / prepaid label for Sophie By Mae.",
      refundTiming: "Within 7 DAYS (not business days) to the original payment method, once the return is received and approved.",
      restocking: "No restocking fee stated.",
      partial: "Partial refunds YES, in defined cases only: item not in original state or damaged; item with missing parts not due to the store's fault; item returned more than 30 days after delivery. In those cases only a partial refund is given, or the refund is refused. No % is stated in the policy — do not invent one.",
      cancellation: "Cancellation is NOT possible. Small pre-shipment adjustments only (change size or colour, update delivery address, small order adjustments), provided the order has not yet been shipped. Contact as soon as possible; not all changes are guaranteed.",
      exchange: "NO EXCHANGE OFFERED — 'Wij bieden helaas niet de optie om producten te ruilen'. Return, then place a new order. Do NOT offer an exchange to a Sophie By Mae / Velanora customer.",
      tracking: "Return tracking is NOT stated as required.",
      returnForm: "No general return form required; email customer service.",
      damagedDeadline: "Damaged / incorrect items: email support@sophiebymae.com with a photo + description + order number WITHIN 7 DAYS OF DELIVERY. Do not quote 14 days for Sophie.",
      policyLinks: ["https://www.velanora-fashion.com/", "https://www.velanora-fashion.com/policies/refund-policy", "https://www.velanora-fashion.com/policies/shipping-policy", "https://www.sophiebymae.com/policies/refund-policy", "https://www.sophiebymae.com/policies/shipping-policy"],
      notes: "Velanora Fashion serves Sophie By Mae content verbatim; sophiebymae.com pages are verbatim identical. Operator: Sophie by Mae, managed by NEW GLOBAL VISION – FZCO, Dubai. Shipping: processing 1-2 working days (Mon-Fri), transit usually 4-6 working days, free shipping, countries NL, BE, DE, IT, UK, CA, FR, ES, CH only. Refused/uncollected (usually 5-7 days) = no refund."
    },
    "aussie": {
      brand: "Aussie Fashion", domain: "aussie-vogue.co / aussie-fashion.com", language: "English", supportEmail: "support@aussie-fashion.com",
      returnWindow: "30 days of receiving the product.",
      condition: "Unused, undamaged, in original packaging; liquids (e.g. certain beauty products) must not be opened or used; include the original receipt / purchase invoice. Customised / made-to-measure items cannot be returned. 'Tags intact' is NOT stated explicitly — do not quote it as policy.",
      returnStart: "Email support@aussie-fashion.com to request a return form, complete it, and include it with the package. You MUST contact the store before sending the return, as the return address may differ.",
      returnAddress: "Wu Xi, Building 4, 4th floor, 58 Baiye road, Dongguan, Guangdong, China 523000. Return form must be included with the package. Contact the store before sending, as the address may differ.",
      whoPays: "Customer pays all return shipping. The store is not responsible for lost returns. Whether return shipping is refundable is NOT stated as refundable — do not state it is refunded.",
      freeLabel: "No — no free return label is offered or stated; the customer arranges and pays for the return shipment.",
      refundTiming: "INTERNAL CONFLICT on the same page — quote both parts and do not present one as certain: the 4-step section says the purchase amount is refunded to the bank account WITHIN 5 DAYS once the package is received; the FAQ says most financial institutions take an average of 3-5 business days to process the refund, after receipt, inspection and confirmation. Refund is to the original payment method.",
      restocking: "15% RESTOCKING FEE on ALL approved returns (inspection, processing, inventory handling) — including unopened packages, parcels refused on delivery, and parcels left unclaimed and automatically returned. Waived ONLY if the item arrived damaged or defective; each case reviewed individually. Do NOT quote a 15% fee for any other store — this is Aussie only.",
      partial: "Partial refund IN EFFECT via the 15% restocking fee: approved returns are not refunded in full except for damaged/defective items (fee waived). Do not offer an additional partial % on top of this.",
      cancellation: "Cannot be cancelled UNDER ANY CIRCUMSTANCES once placed/confirmed. Minor adjustments only, if not yet shipped/dispatched (size/colour, shipping address, small adjustments); contact as soon as possible, not guaranteed.",
      exchange: "Exchanges YES. Size exchange: email order number + desired size, receive the exchange form, send with tracking; the correct size is sent at no additional cost once received. Defective: email photos/short video + description; if validated, free replacement with tracking provided.",
      tracking: "Tracking REQUIRED: ensure the package has a tracking number, and contact the store after returning the package and provide the tracking details so the refund can be processed. Do not omit this for Aussie.",
      returnForm: "Return form MANDATORY: email to request it, complete it, include it with the package.",
      damagedDeadline: "Damaged/defective: contact WITHIN 14 DAYS OF RECEIPT; attach a photo (flat surface, logo and defect clearly visible) or, for a defective exchange, photos/video. Do not quote 7 days for Aussie.",
      policyLinks: ["https://www.aussie-vogue.co/", "https://www.aussie-vogue.co/pages/return-and-refund-policy", "https://www.aussie-vogue.co/pages/shipping-policy", "https://www.aussie-vogue.co/pages/cancellation-policy", "https://www.aussie-fashion.com/pages/return-and-refund-policy", "https://www.aussie-fashion.com/pages/cancellation-policy"],
      notes: "aussie-vogue.co serves Aussie Fashion content verbatim; aussie-fashion.com return/cancellation pages are verbatim identical. Shipping (aussie-vogue.co only): free, processing 1-3 business days, transit 4-9, total 5-12 business days; AU, UK, US, CA. Shipping for aussie-fashion.com was NOT read (no URL supplied) — do not import aussie-vogue.co shipping figures for that domain. Refused/unclaimed (usually 5-7 days) will not be reshipped or refunded."
    }
  };

  /* Store detection: longest / most specific phrases first. */
  var STORE_DETECT = [
    [["sophie by mae", "sophiebymae", "velanora"], "sophie"],
    [["nora monroe", "auvorae"], "auvorae"],
    [["maison avery", "madison-wear", "madison wear"], "madison-wear"],
    [["elle lane", "riverstone"], "riverstone-wear"],
    [["stella carolina", "alora-studio", "alora studio"], "alora-studio"],
    [["north society", "north-society"], "north-society"],
    [["sophia-fashion", "sophia fashion", "sophia-fashion.co", "info@sophia-fashion"], "sophia-fashion"],
    [["rose malibu", "celia-moda", "celia moda"], "celia-moda"],
    [["glamstadt"], "glamstadt"],
    [["cevelle"], "cevelle-fashion"],
    [["cilvella"], "cilvella"],
    [["aussie"], "aussie"],
    [["druhnn", "drühnn", "bruhnn"], "bruhnn"]
  ];
  function detectStore(text) {
    var t = (text || "").toLowerCase();
    for (var i = 0; i < STORE_DETECT.length; i++) {
      var keys = STORE_DETECT[i][0];
      for (var j = 0; j < keys.length; j++) {
        if (t.indexOf(keys[j]) !== -1) return STORE_DETECT[i][1];
      }
    }
    return "unknown";
  }
  function policyBlock(storeKey) {
    if (!storeKey || storeKey === "unknown") {
      return [
        "STORE POLICY — UNKNOWN / NOT SELECTED:",
        "No store has been selected, or the ticket does not name a store. DO NOT state any policy numbers, deadlines, fees, return addresses, refund timings, or free-label promises. Do not guess a store's policy from another store.",
        "Instead, ask the customer for the store / order details needed to identify the store, or ask the agent to confirm the store, and keep the reply to what the ticket itself already states."
      ].join("\n");
    }
    var p = STORE_POLICIES[storeKey];
    if (!p) return policyBlock("unknown");
    if (storeKey === "cevelle-fashion") {
      return [
        "STORE POLICY — " + p.brand + " (" + p.domain + ") — UNVERIFIED:",
        "ALL policy pages for this store could not be loaded on 4 Dec 2026 (network/DNS error for the refund, shipping and cancellation pages). The return window, condition, return address, who pays return shipping, free label, refund timing, partial refund, cancellation terms and fee are ALL UNVERIFIED.",
        "DO NOT state any policy numbers, deadlines, fees, return addresses, refund timings, or free-label promises for Cevelle Fashion. Say the policy is unverified and that the agent will check it, and ask the customer for the details needed — do not invent a policy."
      ].join("\n");
    }
    return [
      "STORE POLICY — " + p.brand + " (" + p.domain + "), policy language: " + p.language + ", support: " + p.supportEmail + ".",
      "Use ONLY this store's policy below. Do not import figures from any other store.",
      "- Return window: " + p.returnWindow,
      "- Condition: " + p.condition,
      "- How to start a return: " + p.returnStart,
      "- Return address: " + p.returnAddress,
      "- Who pays return shipping: " + p.whoPays,
      "- Free return label: " + p.freeLabel,
      "- Refund timing/method: " + p.refundTiming,
      "- Restocking fee: " + p.restocking,
      "- Partial refund: " + p.partial,
      "- Cancellation: " + p.cancellation,
      "- Exchange: " + p.exchange,
      "- Return form: " + p.returnForm,
      "- Tracking: " + p.tracking,
      "- Damaged/defective report deadline: " + p.damagedDeadline,
      "- Notes: " + p.notes,
      "Policy links: " + p.policyLinks.join(", ")
    ].join("\n");
  }
  function policySummary(storeKey) {
    if (!storeKey || storeKey === "unknown") return "Store: Auto / unknown — do not quote a specific policy. Select the store above.";
    var p = STORE_POLICIES[storeKey];
    if (!p) return "Store: unknown.";
    if (storeKey === "cevelle-fashion") return "Store: Cevelle Fashion — UNVERIFIED. Policy pages could not be loaded. Do not quote any policy numbers.";
    return "Store: " + p.brand + " (" + p.domain + ", " + p.language + ") · Return: " + p.returnWindow + " · Return shipping: " + p.whoPays + " · Free label: " + (p.freeLabel.indexOf("No") === 0 ? "No" : p.freeLabel) + " · Refund: " + p.refundTiming;
  }

  var TEMPLATES = {
    "15% goodwill refund — Agent offer, NOT in any store policy": "I understand you are unsatisfied with the product you received and it doesn't meet your expectations. As per our store return policy, if you want a full refund, you have to send the product back to us. We don't offer any free return label or service, and to save you from all this hassle, I am offering you a direct refund of 15% of your order amount. NOTE: this 15% is an AGENT goodwill offer, NOT a term in any store policy — present it as 'I am offering you' / a goodwill offer, never as store policy.",
    "Sophia 10% — agent offer already made in thread #450596, NOT in policy": "Offer a 10% partial refund if the customer keeps the product, as already offered in this thread. This 10% is an AGENT OFFER ONLY — it does NOT appear in the Sophia Fashion refund policy. Do not present it as store policy; present it as the offer already made in this thread.",
    "Out of stock / delayed order": "Apologise for the delay, explain the item is out of stock / delayed, give the honest status, and offer the customer a clear choice: wait for restock, choose a replacement, or cancel for a full refund. Do not promise a date you do not have. Cancellation is only as the selected store's policy states it — never promise a cancellation.",
    "Cancellation / upsell": "Acknowledge the cancellation request, confirm what will happen next and by when, and politely mention the alternative / upsell only once, without pressuring the customer. Use ONLY the selected store's cancellation rule — most stores cannot cancel an order once placed; offer a pre-shipment change (size/colour/address) only if the order has not shipped and the store's policy allows it.",
    "Damaged / wrong item received": "Apologise, ask for a photo only if it is genuinely needed, and offer a replacement or a refund after return, following the selected store's policy exactly. Be warm and take ownership. Do not promise free return shipping — only a free replacement (after validation) is in the policies.",
    "Refund status / PayPal dispute": "Explain the refund status clearly, give the realistic timeframe for it to appear (bank / PayPal) using ONLY the selected store's refund timing, and ask the customer to let you know if it has not arrived by then.",
    "Short, firm policy reply": "Be short, polite and firm. State the selected store's policy once, clearly, in plain language, using only the facts in the STORE POLICY block. Do not repeat the apology three times. End with one clear next step for the customer."
  };

  var state = { ticketId: "", subject: "", convo: "", lang: "auto", store: "unknown" };

  /* ---------- ticket reading ---------- */
  function ticketIdFromUrl() {
    var m = location.pathname.match(/tickets\/(\d+)/) || location.href.match(/tickets\/(\d+)/);
    return m ? m[1] : "";
  }
  function cleanText(t) {
    return (t || "").replace(/\u00a0/g, " ").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  }
  function scrapeTicket() {
    state.ticketId = ticketIdFromUrl();
    var h = document.querySelector("h1") || document.querySelector('[class*="subject" i] h1, [data-testid*="subject" i]');
    state.subject = cleanText(h ? h.innerText : document.title.replace(/ - Freshdesk.*$/i, "").replace(/ \|.*$/, ""));
    var selectors = [
      '[data-testid*="conversation" i]', '[class*="conversation" i]', '[class*="ticket-conversation" i]',
      '[id*="conversation" i]', '[class*="timeline" i]', 'main', '[role="main"]', '#root', 'body'
    ];
    var best = "";
    for (var i = 0; i < selectors.length; i++) {
      var el = document.querySelector(selectors[i]);
      if (!el) continue;
      var txt = cleanText(el.innerText || "");
      if (txt.length > 200) { best = txt; break; }
      if (txt.length > best.length) best = txt;
    }
    state.convo = best.slice(0, 14000);
    state.store = detectStore(state.subject + "\n" + state.convo);
    return state;
  }
  function detectLang(text) {
    var t = (text || "").toLowerCase();
    var de = ["und", "die", "der", "ihre bestellung", "vielen dank", "bitte", "nicht", "wichtige"];
    var nl = ["uw bestelling", "bedankt", "alstublieft", "verzending"];
    var score = function (words) { return words.reduce(function (n, w) { return n + (t.indexOf(w) !== -1 ? 1 : 0); }, 0); };
    if (score(de) >= 2) return "German";
    if (score(nl) >= 2) return "Dutch";
    return "English";
  }

  /* ---------- prompt building ---------- */
  function buildPrompt(convo, instruction, tone, lang, storeKey) {
    var language = lang === "auto" ? detectLang(convo) : lang;
    var key = storeKey || state.store || "unknown";
    var memBlock = "";
    try {
      if (typeof window !== "undefined" && window.CX_MEMORY && window.CX_MEMORY.main) {
        memBlock = "LONG-TERM MEMORY — follow these instructions (from /memory in the repo; a rebuild picks up edits):\n" + window.CX_MEMORY.main + "\n\nSKILLS — apply the ones relevant to this ticket:\n" + window.CX_MEMORY.skills.map(function (s) { return s.content; }).join("\n\n");
      }
    } catch (e) { memBlock = ""; }
    return [
      "You are a senior customer support agent for Prime Amsterdam, writing a customer-ready reply.",
      "",
      memBlock,
      "Read the FULL ticket conversation below carefully — the customer's problem, what they already said, what was already offered, and any order number, dates and amounts. Do not contradict anything already said in the thread, and do not ask for information the customer already gave.",
      "",
      "AGENT'S INSTRUCTION (the master prompt — follow this exactly, including any refund % or policy stated here. This is the decision, not a suggestion):",
      instruction.trim(),
      "",
      "STRICT STORE POLICY — READ FIRST, FOLLOW EXACTLY:",
      policyBlock(key),
      "",
      "HARD RULES (these override any generic wording in the instruction):",
      "- NEVER promise a free / prepaid return label unless the STORE POLICY block above offers one. No readable store offers a free label as policy; Sophie By Mae's label is offered but NOT free (its cost is deducted from the refund). A prepaid label is only an agent/manager authorisation for that ticket, never a policy quote.",
      "- Use ONLY the selected store's refund timing: 7 business days for the template family (Cilvella, Nora Monroe, North Society, Maison Avery, Elle Lane, Stella Carolina, Sophia Fashion, Rose Malibu, Glamstadt); 1-2 business days (up to 5 to credit) for DRÜHNN; within 7 days for Sophie By Mae; within 5 days to the bank account (banks 3-5 business days) for Aussie Fashion — and flag that Aussie timing is internally conflicting on the same page.",
      "- Return window is 30 days at every readable store (wording varies: from delivery / receipt / arrival). Do not quote a different window.",
      "- Quote a return address ONLY as the STORE POLICY block states it. For stores whose policy says the address is provided exclusively via email, do NOT paste an address into the reply. For Cilvella, no address is printed at all — say it will be sent by email.",
      "- Offer a partial refund % ONLY where the policy allows it: Sophie By Mae — partial refunds in defined cases only, with NO % stated (do not invent one); Aussie Fashion — the 15% restocking fee is a FEE on approved returns (waived only if damaged/defective), not a refund offer. For every other store, a % is an AGENT goodwill offer only: present it explicitly as 'I am offering you' / a goodwill offer, never as store policy, and only if the agent's instruction explicitly offers it.",
      "- Cancellation ONLY as the selected store states it. Most stores cannot cancel an order once placed; offer a pre-shipment change (size/colour/address) only if the order has not shipped and that store's policy allows it. Never promise a cancellation. Cilvella's cancellation wording is contradictory — quote it as written, do not smooth it.",
      "- Do NOT quote 'tags intact' as policy except for DRÜHNN (tags explicitly required) and Cilvella's FAQ. For Sophia Fashion, Riverstone/Elle Lane, Alora/Stella Carolina, Celia/Rose Malibu, Glamstadt, Sophie By Mae and Aussie, tags are NOT stated in the policy.",
      "- Do NOT say tracking is required except for Aussie Fashion (tracking required + provide tracking details after posting). For Sophia Fashion, tracking is only recommended. For DRÜHNN and Sophie By Mae, no tracking requirement is stated.",
      "- Do NOT offer an exchange to a Sophie By Mae / Velanora customer — exchanges are not offered there. Do not tell a template-store customer they must fill in a return form, and do not tell an Aussie or DRÜHNN customer to 'just email' — the form is part of their process.",
      "- If the store is Cevelle Fashion or unknown, do NOT state any policy numbers at all. Say the policy is unverified / the store needs confirming, and ask for the details needed instead.",
      "- If a fact in the STORE POLICY block is marked NOT STATED or UNVERIFIED, do not state it to the customer as policy.",
      "",
      "TICKET:",
      "Subject: " + (state.subject || "(no subject)") + (state.ticketId ? "  |  Ticket #" + state.ticketId : ""),
      "Store selected: " + key,
      "---",
      convo.trim(),
      "---",
      "",
      "Now write the final reply to the customer.",
      "Rules:",
      "- Reply in " + language + " (the customer's language), unless the instruction says otherwise.",
      "- Tone: " + tone + ". Warm, professional, human — never robotic or template-sounding.",
      "- Keep it short enough to send as-is. No internal notes, no [placeholders], no 'Dear Sir/Madam' if a name is in the thread — use the customer's name if known.",
      "- State the policy / offer exactly as the agent instructed it and as the STORE POLICY block states it. Do not invent a free return label, a different refund %, or a delivery date.",
      "- If the instruction offers a partial refund to avoid a return, explain that choice clearly: full refund needs a return, partial refund is immediate and needs nothing from them — and label it as an agent goodwill offer, not policy, unless the policy itself states it.",
      "- End with one clear next step and a polite close.",
      "- Output ONLY the reply itself. No explanation, no preamble, no 'Here is a draft:'."
    ].join("\n");
  }

  /* ---------- LLM calls (key stays in this browser) ---------- */
  async function callGemini(key, prompt) {
    var url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(key);
    var res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
    var data = await res.json();
    if (!res.ok) throw new Error((data.error && data.error.message) || ("Gemini error " + res.status));
    var text = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts.map(function (p) { return p.text || ""; }).join("");
    if (!text) throw new Error("Gemini returned no text.");
    return text.trim();
  }
  async function callOpenAI(key, prompt) {
    var res = await fetch("https://api.openai.com/v1/chat/completions", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key }, body: JSON.stringify({ model: "gpt-4o-mini", messages: [{ role: "user", content: prompt }], temperature: 0.4 }) });
    var data = await res.json();
    if (!res.ok) throw new Error((data.error && data.error.message) || ("OpenAI error " + res.status));
    return (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "").trim();
  }

  /* ---------- Freshdesk reply box ---------- */
  function insertIntoReply(text) {
    var candidates = [
      function () { return document.querySelector('iframe[src*="reply"], iframe[title*="Reply" i]'); },
      function () { return document.querySelector('[contenteditable="true"]'); },
      function () { return document.querySelector('textarea[name*="reply" i], textarea[placeholder*="Reply" i], textarea'); }
    ];
    for (var i = 0; i < candidates.length; i++) {
      try {
        var el = candidates[i]();
        if (!el) continue;
        if (el.tagName === "IFRAME") {
          var doc = el.contentDocument;
          var body = doc && doc.body;
          if (body) { body.focus(); doc.execCommand("insertText", false, text); return true; }
          continue;
        }
        if (el.isContentEditable) { el.focus(); document.execCommand("insertText", false, text); return true; }
        el.focus();
        var setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
        setter.call(el, text);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        return true;
      } catch (e) { /* try next */ }
    }
    return false;
  }

  /* ---------- UI ---------- */
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  var STORE_OPTIONS = [
    ["unknown", "Auto / unknown — do not quote a specific policy"],
    ["cilvella", "Cilvella (cilvella.com)"],
    ["auvorae", "Nora Monroe (auvorae.com)"],
    ["north-society", "North Society (north-society.com)"],
    ["madison-wear", "Maison Avery (madison-wear.com)"],
    ["riverstone-wear", "Elle Lane (riverstone-wear.com)"],
    ["alora-studio", "Stella Carolina (alora-studio.com)"],
    ["sophia-fashion", "Sophia Fashion (sophia-fashion.co)"],
    ["cevelle-fashion", "Cevelle Fashion — UNVERIFIED, do not quote policy"],
    ["celia-moda", "Rose Malibu (celia-moda.co)"],
    ["glamstadt", "Glamstadt (glamstadt.com) — German"],
    ["bruhnn", "DRÜHNN (bruhnn.de / druhnn.de) — German"],
    ["sophie", "Sophie By Mae (velanora-fashion.com / sophiebymae.com) — Dutch"],
    ["aussie", "Aussie Fashion (aussie-vogue.co / aussie-fashion.com)"]
  ];

  function buildPanel() {
    if (document.getElementById("nova-cx-panel")) return;
    var wrap = el("div", "nova-cx-wrap");
    wrap.id = "nova-cx-panel";

    var head = el("div", "nova-cx-head");
    head.innerHTML = '<strong>Nova CX Reply Helper</strong><span class="nova-cx-sub">reads ticket &middot; you pick the store &middot; policy-checked reply ready to send</span>';
    var close = el("button", "nova-cx-x", "×"); close.title = "Hide panel (button stays)";
    close.onclick = function () { wrap.classList.add("nova-cx-hidden"); toggleBtn.style.display = "flex"; };
    head.appendChild(close);

    var body = el("div", "nova-cx-body");
    var ticketLine = el("div", "nova-cx-ticket", "Open a ticket, then press “Read ticket”.");
    var readBtn = el("button", "nova-cx-btn", "↻  Read ticket");
    var storeLabel = el("label", "nova-cx-label", "Store — policy used (auto-detected, check it before generating):");
    var storeSel = el("select", "nova-cx-sel nova-cx-store"); storeSel.id = "nova-cx-store";
    STORE_OPTIONS.forEach(function (opt) { var o = document.createElement("option"); o.value = opt[0]; o.textContent = opt[1]; storeSel.appendChild(o); });
    var storeNote = el("div", "nova-cx-policy", "Store: Auto / unknown — do not quote a specific policy. Select the store above.");
    storeNote.id = "nova-cx-store-note";
    var convoLabel = el("label", "nova-cx-label", "Ticket conversation (auto-read — edit if anything is missing):");
    var convo = el("textarea", "nova-cx-area"); convo.id = "nova-cx-convo"; convo.rows = 6; convo.placeholder = "Ticket conversation will appear here… or paste it yourself.";
    var tplLabel = el("label", "nova-cx-label", "Master prompt — your instruction (pick a template or paste your own):");
    var tplRow = el("div", "nova-cx-chips");
    var instr = el("textarea", "nova-cx-area"); instr.id = "nova-cx-instr"; instr.rows = 4;
    instr.placeholder = "Example: offer a 10% partial refund if the customer keeps the product — this is an agent offer, not store policy.";
    Object.keys(TEMPLATES).forEach(function (name) {
      var chip = el("button", "nova-cx-chip", name); chip.type = "button";
      chip.onclick = function () { instr.value = TEMPLATES[name]; instr.focus(); };
      tplRow.appendChild(chip);
    });
    var row = el("div", "nova-cx-row");
    var toneSel = el("select", "nova-cx-sel"); toneSel.id = "nova-cx-tone";
    ["Empathetic and polite", "Firm but polite", "Short and direct", "Warm and apologetic"].forEach(function (t) { var o = document.createElement("option"); o.textContent = t; toneSel.appendChild(o); });
    var langSel = el("select", "nova-cx-sel"); langSel.id = "nova-cx-lang";
    [["auto", "Language: Auto (from ticket)"], ["English", "English"], ["German", "German"], ["Dutch", "Dutch"]].forEach(function (pair) { var o = document.createElement("option"); o.value = pair[0]; o.textContent = pair[1]; langSel.appendChild(o); });
    row.appendChild(toneSel); row.appendChild(langSel);
    var row2 = el("div", "nova-cx-row");
    var provSel = el("select", "nova-cx-sel"); provSel.id = "nova-cx-prov";
    [["gemini", "AI: Gemini (free key)"], ["openai", "AI: OpenAI"], ["none", "No key — copy prompt for Nova"]].forEach(function (pair) { var o = document.createElement("option"); o.value = pair[0]; o.textContent = pair[1]; provSel.appendChild(o); });
    var keyInput = el("input", "nova-cx-input"); keyInput.id = "nova-cx-key"; keyInput.type = "password"; keyInput.placeholder = "API key — stored only in this browser";
    row2.appendChild(provSel); row2.appendChild(keyInput);
    var genBtn = el("button", "nova-cx-btn nova-cx-generate", "✦  Generate reply");
    var status = el("div", "nova-cx-status", "");
    var outLabel = el("label", "nova-cx-label", "Customer-ready reply (review it, then copy or insert):");
    var out = el("textarea", "nova-cx-area nova-cx-out"); out.id = "nova-cx-out"; out.rows = 7; out.placeholder = "Your reply will appear here.";
    var outRow = el("div", "nova-cx-row");
    var copyBtn = el("button", "nova-cx-btn", "⧉  Copy reply");
    var insertBtn = el("button", "nova-cx-btn", "↓  Insert into Freshdesk reply");
    var copyPromptBtn = el("button", "nova-cx-btn nova-cx-ghost", "Copy full prompt for Nova");
    outRow.appendChild(copyBtn); outRow.appendChild(insertBtn); outRow.appendChild(copyPromptBtn);
    var linksBox = el("div", "nova-cx-links", "");
    linksBox.id = "nova-cx-links";
    var foot = el("div", "nova-cx-foot", "Strict policy mode (v1.1.0): the reply uses ONLY the selected store's policy, checked 4 Dec 2026. No free return label is offered as policy by any readable store. Drafting only — nothing is sent in Freshdesk until you press Send yourself.");

    body.append(ticketLine, readBtn, storeLabel, storeSel, storeNote, convoLabel, convo, tplLabel, tplRow, instr, row, row2, genBtn, status, outLabel, out, outRow, linksBox, foot);
    wrap.append(head, body);
    document.body.appendChild(wrap);

    var toggleBtn = el("button", "nova-cx-toggle", "✦ Nova Reply");
    toggleBtn.id = "nova-cx-toggle"; toggleBtn.style.display = "none";
    toggleBtn.onclick = function () { wrap.classList.remove("nova-cx-hidden"); toggleBtn.style.display = "none"; };
    document.body.appendChild(toggleBtn);

    function updateStoreUI() {
      var key = storeSel.value;
      state.store = key;
      storeNote.textContent = policySummary(key);
      storeNote.classList.toggle("nova-cx-warn", key === "unknown" || key === "cevelle-fashion");
      linksBox.innerHTML = "";
      if (key && key !== "unknown" && STORE_POLICIES[key]) {
        var title = el("strong", null, "Check this store's policy: ");
        linksBox.appendChild(title);
        STORE_POLICIES[key].policyLinks.forEach(function (url, i) {
          if (i) linksBox.appendChild(document.createTextNode(" · "));
          var a = document.createElement("a");
          a.href = url; a.target = "_blank"; a.rel = "noopener";
          a.textContent = url.replace(/^https?:\/\//, "");
          linksBox.appendChild(a);
        });
      }
    }
    storeSel.addEventListener("change", updateStoreUI);

    try {
      chrome.storage.local.get(["novaCxKey", "novaCxProv"], function (r) {
        if (r.novaCxKey) keyInput.value = r.novaCxKey;
        if (r.novaCxProv) provSel.value = r.novaCxProv;
      });
    } catch (e) {}
    keyInput.addEventListener("change", function () { try { chrome.storage.local.set({ novaCxKey: keyInput.value.trim() }); } catch (e) {} });
    provSel.addEventListener("change", function () { try { chrome.storage.local.set({ novaCxProv: provSel.value }); } catch (e) {} });

    readBtn.onclick = function () {
      scrapeTicket();
      convo.value = state.convo || "";
      storeSel.value = state.store || "unknown";
      updateStoreUI();
      ticketLine.textContent = (state.ticketId ? "Ticket #" + state.ticketId + " — " : "") + (state.subject || "Ticket read") + (state.convo ? "  ·  " + state.convo.length + " chars read" : "  ·  nothing found — paste the conversation above");
      status.textContent = state.convo
        ? (state.store !== "unknown" ? "Ticket read. Store auto-detected: " + (STORE_POLICIES[state.store] ? STORE_POLICIES[state.store].brand : state.store) + " — check the Store selector above, then press Generate." : "Ticket read, but no store was detected — select the store above before generating, or no policy will be quoted.")
        : "Could not find the thread automatically — paste the conversation into the box above.";
    };
    function currentPrompt() {
      return buildPrompt(convo.value, instr.value, toneSel.value, langSel.value, storeSel.value);
    }
    copyPromptBtn.onclick = async function () {
      if (!convo.value.trim()) { status.textContent = "Read the ticket first, or paste the conversation."; return; }
      if (!instr.value.trim()) { status.textContent = "Add your instruction / master prompt first."; return; }
      var prompt = currentPrompt();
      try { await navigator.clipboard.writeText(prompt); status.textContent = "Full prompt copied (with " + storeSel.value + " policy). Paste it into your Nova chat and I will write the reply."; }
      catch (e) { status.textContent = "Copy failed — select the prompt manually. (Clipboard blocked on this page.)"; }
    };
    copyBtn.onclick = async function () {
      if (!out.value.trim()) { status.textContent = "No reply yet — press Generate first."; return; }
      try { await navigator.clipboard.writeText(out.value); status.textContent = "Reply copied."; } catch (e) { status.textContent = "Copy failed — select the text manually."; }
    };
    insertBtn.onclick = function () {
      if (!out.value.trim()) { status.textContent = "No reply yet — press Generate first."; return; }
      status.textContent = insertIntoReply(out.value) ? "Inserted into the Freshdesk reply box. Review it before you press Send." : "Could not find the reply box — click Reply in Freshdesk first, then use Copy reply.";
    };
    genBtn.onclick = async function () {
      if (!convo.value.trim()) { status.textContent = "Read the ticket first, or paste the conversation."; return; }
      if (!instr.value.trim()) { status.textContent = "Add your instruction / master prompt first."; return; }
      var prompt = currentPrompt();
      var prov = provSel.value;
      if (prov === "none") { try { await navigator.clipboard.writeText(prompt); status.textContent = "No AI key set — full prompt copied. Paste it into your Nova chat."; } catch (e) { status.textContent = "No AI key set — use “Copy full prompt for Nova”."; } return; }
      var key = keyInput.value.trim();
      if (!key) { status.textContent = "Add your API key above (Gemini key is free from Google AI Studio), or choose “No key — copy prompt for Nova”."; return; }
      genBtn.disabled = true; status.textContent = "Generating…"; out.value = "";
      try {
        out.value = prov === "gemini" ? await callGemini(key, prompt) : await callOpenAI(key, prompt);
        status.textContent = "Done — review it against the policy links below, then Copy or Insert. Nothing has been sent.";
      } catch (e) {
        status.textContent = "Generation failed: " + (e.message || e) + " — you can still use “Copy full prompt for Nova”.";
      } finally { genBtn.disabled = false; }
    };

    updateStoreUI();
    setTimeout(function () { if (ticketIdFromUrl()) readBtn.click(); }, 1200);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", buildPanel);
  else buildPanel();
})();
