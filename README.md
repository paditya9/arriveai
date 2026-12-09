# ArriveAI

**From Freshmen to Financially Fluent.** A free, open-source credit roadmap built for international students in the US.

International students land with no US credit history, often no SSN, and advice written for people who already have both. ArriveAI asks three quick questions (your visa, whether you have an SSN or ITIN, and how long you've been here) and shows you exactly which step you're on and what to do next.

No sign-up. No accounts. No data leaves your browser.

## What's inside

- **Personal roadmap in three phases**
  - **Survive (0 to 3 months):** a first card that works without an SSN, autopay, keeping utilization low, starting your ITIN.
  - **Build (3 to 18 months):** adding no-fee cash back cards, credit limit increases, reaching a 700+ score, applying in the right order.
  - **Optimize (18+ months):** moving into travel and rewards cards once your profile can support them.
- **Card Discovery:** 18 student, starter, cash back and travel cards, filtered by what your visa and ID status can actually get approved for, with fees and credits laid out plainly.
- **My Wallet:** track the cards you hold and see where they put you on the roadmap.
- **Advisor chat:** ask questions like "is this annual fee worth it for me?" and get answers based on your phase. It runs entirely in the browser.
- **Campus resources:** links to the student services that help with money, starting with the University of Maryland (international student office, student jobs, emergency funding, financial literacy workshops, ITIN help).

## Run it

No build step and nothing to install.

```bash
git clone https://github.com/paditya9/arriveai.git
cd arriveai
open finpath.html   # or double-click it
```

## Project layout

| File | What it holds |
|---|---|
| `finpath.html` | The page: onboarding, tabs, layout |
| `finpath-app.js` | Roadmap logic, phase detection, card filters, wallet, advisor chat |
| `finpath-data.js` | Card data, campus resources and sample profiles. **Most contributions start here.** |
| `finpath.css` | Styles |

## Roadmap

ArriveAI starts with credit. The goal is a full, free financial companion for every student:

- [ ] Tests, plus card data moved into plain data files anyone can update through a pull request
- [ ] Budgeting built around student life: tuition due dates, rent, stipends, part-time pay
- [ ] First paycheck and tax explainer (W-2, 1042-S, state taxes, treaty benefits)
- [ ] Bank account setup and sending money home
- [ ] A simple format for any university or student group to add its own campus resources
- [ ] Translations for the most common home languages

## Contributing

Contributions are very welcome, especially from students who've been through this themselves.

- **Card or fee out of date?** Edit `finpath-data.js` and open a pull request with a link to the issuer's page.
- **Want your school added?** Open an issue with your campus's international student office, student jobs and emergency funding links.
- **Found a bug or have an idea?** Open an issue.

Please keep advice general and sourced. ArriveAI is educational and is not financial advice.

## Disclaimer

Card terms, fees and approval rules change often. Always confirm details on the issuer's website before applying. ArriveAI is not affiliated with any bank or card issuer.

## License

[MIT](LICENSE)
