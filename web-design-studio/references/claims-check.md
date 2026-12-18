# Claims check and reference-wording check

Run both during polish and before delivering to a client. Purpose: every promise or proof on the page must have a source the user or client supplied; otherwise delete it or ask.

## A. Claims check

Read **every visible word**, including `alt`, `aria-label`, `title`, placeholders, and text inside JS/JSON files. Mark each sentence that falls into these groups:

- **Medicine-like benefits and promised results** for skin, hair, health, weight ("cures", "treats", "clears acne", "erases wrinkles", "boosts collagen", "detox", "lose weight"...). For cosmetics, make no therapeutic claims.
- **Numbers and proof:** user counts, sales, reviews, stars, percentages, "clinically proven", "doctor recommended", before/after photos, testimonials from real people or experts.
- **Titles, absolutes, press:** "number 1", "best", "only", "award-winning", "as featured in ...".
- **Promotions, deadlines, scarcity:** discounts, "only 3 left", "last chance" (must match a real code and a real end date).
- **Delivery, returns, warranty, refunds, stock status.**
- **Earnings, income claims;** sentences that say something was sent or booked while the form does not truly submit.

Decision for each: if the brief or client material (`brief` file) contains the source, keep it and note the source. No source: remove it from the page, or list it under "Needed from the client" if the owner could confirm it.

Check against the **law of the market the page will run in** (advertising, consumer-protection, health-product and cosmetics rules there). Do not apply another country's rulebook by default, do not quote penalty amounts, and do not present this as legal advice. If the user keeps a legal summary for their market, use it. Sensitive sectors (cosmetics, food supplements, healthcare, aesthetics): say in the report that someone who knows the law should read it before it goes live.

Do it by hand: read all the page text, grep for the phrases above, record file:line. Open the report with counts ("5 sentences need confirmation, 2 must be deleted").

*A small command-line tool that scans a page folder (read-only, no network, prints file:line, group, excerpt, exit code 1 while sentences await confirmation) would help; it is not included here.*

## B. Reference-wording check

When the client gives a reference site, learn only structure, rhythm and ideas, never sentences, long phrases or headings.

1. Save the reference text to the brief folder (one sentence per line; if you fetched it from the web, that was a network action you asked about first).
2. After building, compare visible text and `alt`, `aria-label`, `placeholder`, `title` in the new page against it:
   - same whole line, or a shared run of **five or more words** (adapt the threshold for languages with short words: roughly 5 syllables for monosyllabic languages): rewrite in different words, not just one swapped word;
   - short common phrases ("contact us", "learn more", "order now") may be ignored;
   - a line that merely rearranges a few words but keeps the idea and rhythm of the sample: read it again and rewrite if it feels the same.
3. Report how many lines overlapped and were rewritten.

*A tiny script that prints identical lines and long shared phrases between a page folder and a reference-text file would help; it is not included here.*
