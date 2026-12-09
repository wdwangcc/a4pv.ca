---
name: zh-i18n-sync
description: Use this skill whenever adding, editing, or removing visible content on this site — a page's text, a new page/route, nav or footer links, card/section copy, metadata titles/descriptions, or image alt text. It keeps the English (en) and Chinese (zh) versions in sync, since this is a bilingual site with no separate "content missing a translation" state allowed. Trigger on any change under app/[locale]/**, components/Header.tsx, components/Footer.tsx, components/TopicNav.tsx, or lib/i18n.ts.
---

# Keep English and Chinese content in sync

This site (Action for Public Voice / 民声行动会) is bilingual at `/en/*` and
`/zh/*`. There is no "add it in English and translate later" — every content
change ships both languages in the same commit.

## How this codebase does i18n

There is no separate translation-message-file system. Instead, each page file
under `app/[locale]/**/page.tsx` is a single React component that branches on
`locale`:

```tsx
export default async function SomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  if (locale === "zh") {
    return ( /* full Chinese JSX tree */ );
  }

  return ( /* full English JSX tree */ );
}
```

Shared UI chrome (nav labels, footer links, topic-nav tabs) instead uses the
dictionary in `lib/i18n.ts` (`ui.en` / `ui.zh`).

## Rules to follow on every content change

1. **Never edit only one branch.** If you add, change, or remove a paragraph,
   card, link, or section in the English `return (...)` block, make the
   equivalent change in the `zh` block (and vice versa) in the same edit pass.
   The same applies to a page's `generateMetadata` — both the `locale === "zh"`
   and default title/description must be updated together.

2. **New page = both locales, immediately.** A new route under
   `app/[locale]/...` is not done until it renders real, locale-branched
   content for both `en` and `zh` and has `generateStaticParams` returning
   `locales.map((locale) => ({ locale }))` (see any existing page for the
   pattern). Do not ship an English-only page "for now."

3. **New nav/footer/topic-nav entry = update `lib/i18n.ts` and
   `components/TopicNav.tsx` labels for both locales**, not just the English
   label.

4. **No language mixing within one locale's branch.** The English branch must
   read as English only (aside from the "中文" language-switch button label,
   which is intentionally shown in Chinese so a Chinese reader recognizes it).
   The Chinese branch must read as natural Chinese, not English-with-Chinese-
   glosses. Don't write `<Card title="爱心互助 Mutual Aid">` — write separate
   `爱心互助` (zh) and `Mutual Aid` (en) titles in their own branches.

5. **Translate meaning, not just words, and prefer source material.** When a
   Chinese source document already exists for the content (e.g. the org's
   charter docx, an event poster), use that original Chinese text for the zh
   branch rather than machine-translating the English summary back into
   Chinese. Write an idiomatic English rendering for the en branch, not a
   literal word-for-word translation.

6. **Sensitive/fast-moving topics** (e.g. the Jacky Liang case pages): keep
   both branches' facts, dates, and figures consistent with each other — if
   you update a figure in one language because of new reporting, update the
   other immediately too so the two languages never silently disagree.

## Self-check after any content change

Rebuild and scan both exported locales for leakage in either direction:

```bash
npm run build

# No Chinese should remain in English pages, except the "中文" button:
cd out && for f in $(find en -name "*.html"); do
  leftover=$(grep -oP '[一-龥]+' "$f" | sort -u | grep -v '^中文$')
  [ -n "$leftover" ] && echo "$f: $leftover"
done

# Spot-check the zh counterpart of whatever you just changed still renders
# (replace the path with the page you touched):
grep -c '<expected zh phrase>' zh/<path>.html
```

Also run `npm run lint` — it must stay clean.

If the self-check prints anything for an `en/*.html` file, go fix that page's
English branch before calling the work done.
