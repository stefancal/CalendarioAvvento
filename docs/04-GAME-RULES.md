# Game mechanics and invariants
Status: APPROVED.

1. The experience has exactly 24 dates, Dec 1–24, 2026. A day can be started only once its date has arrived in Europe/Rome and all preceding days have been completed. Overdue days remain available without a time limit. Previously completed days remain accessible even if older progress is out of sequence or the clock moves backwards. Dates do not solve puzzles or grant items.
2. One puzzle per day; unlimited attempts, no penalty. Exactly one optional subtle hint at most per day; no automatic solution. Target ~15 min expert, 4/5 typical.
3. Completing a puzzle requires its validator to accept the actual answer. Only then set day completed, reveal its authored success story, and award its configured items. Idempotent: reopening/completing again cannot duplicate objects.
4. An item is undiscovered until its awarding day is completed and active thereafter. An approved intentional use is recorded explicitly; an item is moved to a separate inspectable archive only after all its configured definitive uses have actually been recorded. Completing a day or reaching a date does not imply use. Completed historical days remain accessible without retroactive interactions; absent events are not fabricated and their items remain active. The ticket, watch and photograph remain active pending future approved uses.
5. Diary is chronological, authored, and spoiler-safe. Record only earned discoveries, not speculative future revelations.
6. Content and state are separate. Reset progress only via deliberate confirmed action. Export/import backup JSON is optional convenience, no account/cloud sync.
7. Date lock is UX, not security; client time can be altered and bundled content inspected. This is acceptable for private gift, not a hardened anti-cheat system.
8. Every finished puzzle must have unique tested solution, accurate clues and narrative reward. If content is missing, mark as draft, never invent placeholder answer or make a dummy puzzle completable.

**Cross-day inventory:** U-T01 uses the day-1 metal token on the day-3 folder; U-C01 uses the day-5 key on the day-6 door; U-G01 uses the day-8 cabin token on the day-9 panel. Each successful use is explicit and definitive for that item. The day-2 ticket is planned for day 18 and potentially day 24; the day-6 watch has a future role still to be approved; the day-7 photograph is planned for day 20. None of those future uses is implemented or causes archiving. No other objects are added.
