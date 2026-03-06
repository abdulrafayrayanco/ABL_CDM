# Allied Bank CDM (Cash Deposit Machine) - Professional React UI

A professionally designed React-based UI for Allied Bank's Cash Deposit Machine with universal card layout, gradient backgrounds, and full RTL/LTR support.

## Design System

### Color Palette
- **Primary Blue**: #002147 (Allied Bank Blue)
- **Accent Orange**: #F58220 (Allied Bank Orange)
- **Gradient Background**: #E6F0FA → #FFFFFF (Light blue to white)
- **Error Red**: #D32F2F
- **Success Green**: #00843D

### Typography
- **Font Family**: Arial, Helvetica (Clean sans-serif)
- **Headings**: 18-22px, bold
- **Body Text**: 14-16px
- **Contact Info**: 12px
- **Urdu Text**: RTL aligned with Noto Nastaliq Urdu font

### Universal Card Layout
All screens follow a consistent card-based design:
- **Card Width**: Max 600px, responsive
- **Padding**: 30px inside card
- **Border Radius**: 8px
- **Shadow**: 0 4px 16px rgba(0,0,0,0.1)
- **Background**: Pure white (#FFFFFF)
- **Centered**: Flexbox centering on gradient backdrop

### Button Specifications
- **Width**: 220-260px
- **Height**: 45-50px
- **Border Radius**: 6-8px
- **Primary**: Orange (#F58220)
- **Secondary**: Blue (#002147)
- **Hover**: Lighter shade with maintained contrast
- **Spacing**: 20-30px between buttons

### Input Fields
- **Width**: 280-320px (centered)
- **Padding**: 10-12px
- **Border**: 2px solid #E0E0E0
- **Focus**: Orange border (#F58220) with subtle shadow
- **Labels**: Left-aligned, 14px, bold
- **Placeholder**: Light gray (#BDBDBD)

## Project Structure

```
ABL_CDM/
├── public/
│   ├── index.html
│   └── abl-logo.png
├── src/
│   ├── components/
│   │   ├── Header.jsx              # Time, date, weather display
│   │   ├── Footer.jsx              # Contact information
│   │   ├── Keypad.jsx              # Numeric keypad with Del/OK
│   │   ├── WelcomeScreen.jsx       # Language selection (Card layout)
│   │   ├── CashDepositSelection.jsx # Deposit type selection (Card layout)
│   │   ├── DialPadCNIC.jsx         # CNIC + Mobile input (Card layout)
│   │   ├── FingerprintPrompt.jsx   # Fingerprint instruction
│   │   ├── FingerprintVerification.jsx # Loading animation
│   │   ├── DialPadAccount.jsx      # Account number input
│   │   ├── TransactionDetails.jsx  # Review transaction
│   │   ├── CashInsert.jsx          # Cash insertion with timer
│   │   ├── NotesSummary.jsx        # Notes breakdown table
│   │   ├── TransactionReceipt.jsx  # Success receipt
│   │   └── ErrorScreen.jsx         # Error handling
│   ├── styles/
│   │   ├── global.css              # Global styles + gradient
│   │   └── [Component].module.css  # Scoped component styles
│   ├── App.js                      # Routing configuration
│   └── index.js                    # Entry point
└── package.json
```

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Screen Flow

1. **Welcome Screen** → Language Selection (English/Urdu) in card
2. **Cash Deposit Selection** → ABL/Non-ABL options in card
3. **Dial Pad (CNIC)** → CNIC + Mobile number input in card
4. **Fingerprint Prompt** → Scanner instruction
5. **Fingerprint Verification** → Loading animation
6. **Dial Pad (Account)** → MOBILE/IBAN/ACCT input
7. **Transaction Details** → Review and confirm
8. **Cash Insert** → Insert notes with countdown
9. **Notes Summary** → Review deposited notes
10. **Transaction Receipt** → Print or exit

## Key Features

### Universal Card Layout
- All interactive screens use centered white cards
- Consistent 600px max-width for optimal readability
- 30px internal padding for comfortable spacing
- Subtle shadow for depth perception

### Gradient Background
- Professional light blue to white gradient
- Creates modern banking atmosphere
- Provides visual depth without distraction
- Consistent across all screens

### Responsive Design
- Flexbox-based centering
- Scales appropriately on different screen sizes
- Maintains aspect ratios and spacing
- No oversized or undersized elements

### Accessibility
- ARIA labels on all interactive elements
- Semantic HTML structure
- Keyboard navigation support
- Screen reader compatible
- High contrast text for readability

### Bilingual Support
- English (LTR) and Urdu (RTL)
- Automatic text direction switching
- Proper font rendering for Urdu script
- Consistent layout in both languages

## Design Decisions

### Why Card Layout?
- **Focus**: Draws attention to current task
- **Clarity**: Separates content from background
- **Professionalism**: Modern banking UI standard
- **Consistency**: Same pattern across all screens

### Why Gradient Background?
- **Brand Identity**: Reflects Allied Bank colors
- **Visual Interest**: Avoids plain white monotony
- **Depth**: Creates layered, professional appearance
- **Modernity**: Contemporary design trend in banking

### Why Centered Layout?
- **Usability**: Easy to focus on single task
- **Accessibility**: Reduces eye movement
- **Aesthetics**: Balanced, professional appearance
- **Consistency**: Predictable interaction pattern

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- Replace `/public/abl-logo.png` with actual Allied Bank logo
- Adjust timer durations in CashInsert component as needed
- Weather API integration can be added to Header component
- All colors follow Allied Bank brand guidelines

## License

Proprietary - Allied Bank Limited
