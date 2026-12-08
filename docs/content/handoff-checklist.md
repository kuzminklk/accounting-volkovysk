# Client handoff checklist & language policy

## Single-file client handoff (`src/content/office.ts`)

Because this website was built from scratch ahead of formal client onboarding in Volkovysk, all business-specific contact and legal fields are centralized in `src/content/office.ts`.

Before launching for a live accounting firm:

1. Open `src/content/office.ts` and replace:
   - `phoneDisplay` / `phoneHref` (real Belarusian mobile/landline number)
   - `email` / `emailHref`
   - `telegramHandle` / `telegramUrl` and `viberHref`
   - `unpPlaceholder` (real 9-digit Belarusian UNP)
   - `coordinates` and `maps.google` / `maps.yandex` (exact building entrance pin in Volkovysk)
   - `localizedOffice.{ru,be,en}` (`addressShort`, `addressFull`, `hoursShort`, `hoursDetail`, `unpLabel`)
   - Set `isDemoHandoff: false`
2. Optionally remove or update `common.demoBadge`, `common.demoNotice`, `footer.legal`, and `aboutPage.handoff*` in `messages/{ru,be,en}.json`.
3. Confirm base starting BYN rates in `src/content/services.ts`, `src/lib/calculator.ts`, and `pricingPage.plans` in `messages/{ru,be,en}.json`.
4. Run `pnpm check && pnpm build` to verify i18n parity, unit tests, and static prerendering.

## Translation policy & Belarusian accounting glossary

Russian (`messages/ru.json`) is the source catalogue. Belarusian (`messages/be.json`) and English (`messages/en.json`) mirror its exact structure, verified by `pnpm check:i18n`.

| Concept                  | Russian (`ru`)       | Belarusian (`be`)     | English (`en`)        |
| ------------------------ | -------------------- | --------------------- | --------------------- |
| Brand / Signboard        | Бухгалтерские услуги | Бухгалтарскія паслугі | Accounting Services   |
| Town                     | Волковыск            | Ваўкавыск             | Volkovysk             |
| LLC / Unitary Enterprise | ООО / ЧУП            | ТАА / ПУП             | LLC / UE              |
| Sole Proprietor          | ИП                   | ІП                    | Sole Proprietor (IP)  |
| Simplified Tax System    | УСН                  | ССП                   | Simplified Tax (USN)  |
| General Tax System       | ОСН                  | АСП                   | General Tax (OSN)     |
| Book of Income/Expenses  | КУДиР                | КУДіВ                 | KUDiR                 |
| Tax Inspectorate         | ИМНС                 | ІМПЗ                  | IMNS                  |
| Social Security Fund     | ФСЗН                 | ФСАН                  | FSZN                  |
| VAT E-Invoice            | ЭСЧФ (`vat.gov.by`)  | ЭРЧФ (`vat.gov.by`)   | VAT E-Invoice / ESChF |
| Foreign Trade / EAEU     | ВЭД / ЕАЭС           | ЗЭД / ЕАЭС            | EAEU Foreign Trade    |
| Studio credit            | «Цифровая Беларусь»  | «Цыфровая Беларусь»   | Digital Belarus       |
