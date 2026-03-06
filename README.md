# ABL CDM (Cash Deposit Machine) - React Application

A complete React-based UI for ABL Bank's Cash Deposit Machine with full RTL/LTR support for Urdu and English.

## Features

- 10 Complete Screens (Welcome, Deposit Selection, CNIC Input, Fingerprint, Account Input, Transaction Details, Cash Insert, Notes Summary, Receipt, Error)
- Bilingual Support (English LTR / Urdu RTL)
- ABL Bank Official Theme Colors
- Modular Component Architecture
- CSS Modules for Scoped Styling
- Accessibility Compliant (ARIA labels, semantic HTML)
- Responsive Design
- Smooth Animations & Transitions

## Project Structure

```
ABL_CDM/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Keypad.jsx
│   │   ├── WelcomeScreen.jsx
│   │   ├── CashDepositSelection.jsx
│   │   ├── DialPadCNIC.jsx
│   │   ├── FingerprintPrompt.jsx
│   │   ├── FingerprintVerification.jsx
│   │   ├── DialPadAccount.jsx
│   │   ├── TransactionDetails.jsx
│   │   ├── CashInsert.jsx
│   │   ├── NotesSummary.jsx
│   │   ├── TransactionReceipt.jsx
│   │   └── ErrorScreen.jsx
│   ├── styles/
│   │   ├── global.css
│   │   ├── Header.module.css
│   │   ├── Footer.module.css
│   │   ├── Keypad.module.css
│   │   ├── WelcomeScreen.module.css
│   │   ├── CashDepositSelection.module.css
│   │   ├── DialPadCNIC.module.css
│   │   ├── FingerprintPrompt.module.css
│   │   ├── FingerprintVerification.module.css
│   │   ├── DialPadAccount.module.css
│   │   ├── TransactionDetails.module.css
│   │   ├── CashInsert.module.css
│   │   ├── NotesSummary.module.css
│   │   ├── TransactionReceipt.module.css
│   │   └── ErrorScreen.module.css
│   ├── assets/
│   │   └── icons/
│   ├── App.js
│   └── index.js
└── package.json
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm start
```

3. Build for production:
```bash
npm run build
```

## Screen Flow

1. **Welcome Screen** → Language Selection (English/Urdu)
2. **Cash Deposit Selection** → ABL-to-ABL or Non-ABL-to-ABL
3. **Dial Pad (CNIC)** → Enter CNIC and Mobile Number
4. **Fingerprint Prompt** → Place finger on scanner
5. **Fingerprint Verification** → Loading animation
6. **Dial Pad (Account)** → Enter Mobile/IBAN/Account Number
7. **Transaction Details** → Review and Confirm
8. **Cash Insert** → Insert notes with countdown timer
9. **Notes Summary** → Review deposited notes
10. **Transaction Receipt** → Print or Exit

## Theme Colors (ABL Bank)

- Primary: #00843D (Green)
- Secondary: #004B23 (Dark Green)
- Accent: #FFB81C (Gold)
- Error: #D32F2F (Red)
- Success: #00843D (Green)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility

- ARIA labels on all interactive elements
- Semantic HTML structure
- Keyboard navigation support
- Screen reader compatible

## Notes

- Add ABL logo image to `/public/abl-logo.png`
- Icons can be added to `/src/assets/icons/`
- Customize weather API integration in Header component
- Adjust timer durations in CashInsert component as needed

## License

Proprietary - ABL Bank
