# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.


### Phase 2: React and TypeScript Setup

- Initialized React with TypeScript using Vite.
- Installed project dependencies using npm.
- Installed Lucide React for professional icons.
- Successfully launched the local development server.

### How to Run Locally

1. Clone the repository.
2. Open the project directory.
3. Install dependencies.

```bash
npm install
```

4. Start the development server.

```bash
npm run dev
```
- [x] Project setup


### Phase 3: Professional Folder Architecture

- Removed unnecessary Vite starter assets.
- Created a scalable project folder structure.
- Separated components, pages, data and types.
- Prepared folders for custom hooks and utilities.
- Added global CSS styling.
- Removed the default Vite interface.

### Project Architecture

- components/ - Reusable UI components
- pages/ - Application pages
- data/ - Sample contact data
- types/ - TypeScript definitions
- hooks/ - Custom React hooks
- utils/ - Helper functions
- styles/ - CSS stylesheets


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