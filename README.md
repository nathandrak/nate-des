# RideShare App - Profile Completion & Arabic Language Support

A modern ride-sharing application that requires users to complete their profile before requesting a ride. Features full Arabic language support with RTL (Right-to-Left) layout.

## Features

✨ **Profile Completion Requirement**
- Users must complete their profile before requesting rides
- Profile includes: Full Name, Phone Number, Email, and Address
- Data persists in browser's localStorage
- Beautiful modal dialog for profile completion

🌐 **Bilingual Support**
- Full English and Arabic language support
- Easy language switching with one click
- Automatic RTL layout for Arabic
- Language preference saved in localStorage

🎨 **Modern UI/UX**
- Beautiful gradient background
- Responsive design
- Smooth animations and transitions
- Tailwind CSS styling
- Accessible and user-friendly

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Storage**: localStorage

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Run the development server:**
```bash
npm run dev
```

3. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
/workspace/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with LanguageProvider
│   │   ├── page.tsx            # Main application page
│   │   └── globals.css         # Global styles and animations
│   ├── components/
│   │   ├── ProfileCompletionModal.tsx  # Profile completion dialog
│   │   └── LanguageSwitcher.tsx        # Language toggle button
│   ├── context/
│   │   └── LanguageContext.tsx         # Language state management
│   └── lib/
│       └── i18n.ts                     # Translations and i18n config
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## How It Works

### Profile Completion Flow

1. **New User Experience:**
   - User lands on the app without a completed profile
   - Ride request form is disabled
   - User sees a prompt: "Profile Incomplete"
   - Clicking "Complete Profile" or "Request a Ride" opens the modal

2. **Profile Modal:**
   - Beautiful dialog with form fields
   - All fields are required
   - Form validation ensures completeness
   - Data is saved to localStorage on submission

3. **Completed Profile:**
   - Ride request form becomes enabled
   - User can enter pickup location and destination
   - Profile information is displayed
   - User can request rides freely

### Language Switching

1. **Language Toggle:**
   - Click the language switcher button in the header
   - Switches between English and Arabic instantly
   - All text updates immediately

2. **RTL Support:**
   - Arabic automatically applies RTL layout
   - Text alignment adjusts appropriately
   - Form inputs mirror for RTL
   - Professional right-to-left experience

3. **Persistence:**
   - Language preference saved to localStorage
   - Automatically loads saved language on return visits

## Customization

### Adding More Languages

Edit `src/lib/i18n.ts`:

```typescript
export type Language = 'en' | 'ar' | 'fr'; // Add new language

export const translations: Record<Language, Translations> = {
  en: { /* English translations */ },
  ar: { /* Arabic translations */ },
  fr: { /* Add French translations */ },
};
```

### Styling Changes

- Modify `src/app/globals.css` for global styles
- Update `tailwind.config.ts` for theme customization
- Edit component files for specific component styling

### Adding Profile Fields

1. Update the `ProfileData` interface in components
2. Add translation keys in `src/lib/i18n.ts`
3. Add form fields in `ProfileCompletionModal.tsx`
4. Update validation logic

## Build for Production

```bash
npm run build
npm start
```

## Features Demo

### English Version
- Clean, modern interface
- Left-to-right text flow
- English labels and messages
- Profile completion requirement enforced

### Arabic Version (العربية)
- Automatic RTL layout
- Right-aligned text
- Arabic translations
- Same functionality with cultural consideration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## localStorage Data

The app stores two pieces of data:
- `language`: User's language preference ('en' or 'ar')
- `userProfile`: Complete profile information (JSON)

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for your own purposes.

---

**Created by**: nate-des (motion and graphic designer)

**Note**: This is a demonstration/prototype application. For production use, consider:
- Backend API integration
- Real database storage
- Authentication system
- Actual ride booking functionality
- Payment processing
- Driver matching system
