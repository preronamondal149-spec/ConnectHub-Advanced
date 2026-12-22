# ContactHub — Contact Directory

A responsive React, TypeScript, and Vite contact directory for managing and discovering **Mentors**, **Judges**, and **Sponsors**, with persistent `localStorage` storage.

## Features

- Dashboard statistics cards (Total Contacts, Mentors, Judges, Sponsors)
- Interactive sidebar navigation (`Dashboard`, `Contacts`, `Favourites`)
- Real-time, case-insensitive search across name, email, organization, designation, and category
- Category and favourites filtering (combined with search)
- Add, edit, and delete contacts with confirmation and form validation
- Accessible contact modal (keyboard Escape, backdrop click, ARIA attributes)
- Automatic persistence using `localStorage` with safe validation

## How to Run Locally

1. Clone the repository and open the project directory.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

## Build & Deploy

Create a production build:

```bash
npm run lint
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The static production bundle is generated in `dist/` and can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or any static hosting provider:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** None required (uses browser `localStorage`)

---

### Project History

### Phase 2: React and TypeScript Setup

- Initialized React with TypeScript using Vite.
- Installed project dependencies using npm.
- Installed Lucide React for professional icons.
- Successfully launched the local development server.

- [x] Project setup


### Phase 3: Professional Folder Architecture

- Removed unnecessary Vite starter assets.
- Created a scalable project folder structure.
- Separated components, pages, data and types.
- Added global CSS styling.
- Removed the default Vite interface.

### Project Architecture

- `src/components/` - Reusable UI components
- `src/pages/` - Application pages
- `src/data/` - Sample contact data
- `src/types/` - TypeScript definitions
- `src/styles/` - CSS stylesheets


### Phase 4: Contact Data and TypeScript

- Created a strongly typed Contact interface.
- Defined Mentor, Judge and Sponsor categories.
- Added nine hardcoded sample contacts.
- Implemented unique contact IDs.
- Added favourite status and avatar colors.
- Tested contact rendering using React.


### Phase 5: Professional Dashboard UI

- Created a professional sidebar navigation.
- Integrated Lucide React icons.
- Created reusable statistics card components.
- Displayed dynamic contact statistics.
- Added responsive dashboard layouts.
- Implemented modern CSS styling.
- Added mobile-friendly media queries.


### Phase 6: Professional Contact Cards

- Created a reusable ContactCard component.
- Added dynamic avatar initials.
- Displayed contact names and designations.
- Added organization, email and phone details.
- Implemented colour-coded category badges.
- Added email and telephone links.
- Implemented hover animations.
- Created a responsive contact grid.
- Rendered all nine sample contacts dynamically.


### Phase 7: Advanced Search

- Created a reusable SearchBar component.
- Implemented real-time, case-insensitive search.
- Added search by name, email, organization, designation and category.
- Added a clear search button.
- Displayed the matching contact count.
- Added a no-results message.

## Phase 8 - Category Filtering

- Added category filter buttons.
- Filter contacts by Mentor, Judge and Sponsor.
- Added active category highlighting.
- Integrated category filtering with search.
- Improved directory navigation.

## Phase 9 - Add New Contact

- Implemented Add Contact modal.
- Added contact form validation.
- Added dynamic contact creation.
- Updated dashboard statistics.
- Integrated new contacts with search and filters.

## Phase 10 - Local Storage Integration

- Added persistent contact storage.
- Automatically saves contacts using localStorage.
- Restores contacts after page refresh.
- Preserves directory functionality.

## Phase 11 - Edit Contact

- Added edit contact functionality.
- Reused the existing contact form.
- Added pre-filled contact details.
- Updated contact statistics dynamically.
- Saved edited contacts using localStorage.

## Phase 12 - Delete Contact

- Added delete buttons to contact cards.
- Added deletion confirmation.
- Updated dashboard statistics after deletion.
- Persisted deleted contacts using localStorage.

## Phase 13 - Favourite Contacts

- Added functional favourite star buttons.
- Added favourite contact filtering.
- Integrated favourites with search and categories.
- Persisted favourite status using localStorage.