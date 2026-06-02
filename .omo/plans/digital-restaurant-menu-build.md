# Plan: Build Digital Restaurant Menu

## Metadata
- **Project**: `C:\Users\Admin\Github_Projects\Digital_Restaurant_Menu`
- **Branch**: `main`
- **Stack**: React 19 + Vite 6 + Tailwind CSS v3 (darkMode: "class")
- **IDs**: `crypto.randomUUID()`
- **Persistence**: localStorage (keys: `menuItems`, `darkMode`, `isAdminMode`)
- **Auth**: None (local-only manager mode)
- **Test strategy**: Tests after implementation (Vitest + @testing-library/react)
- **Date**: 2026-06-02

---

## Scope

### IN
- Build foundational config (package.json, vite, tailwind, postcss, index.html, index.css)
- Build data layer (seedMenu, useLocalStorage, storage, validation)
- Build all UI components (Header, CategoryTabs, MenuCard, EmptyState, MenuItemModal, SettingsDrawer, AdminToolbar)
- Rewrite 2 broken files (MenuItemModal, SettingsDrawer)
- Polish 1 file (AdminToolbar — add dark mode)
- Build entry points (main.jsx, App.jsx with full CRUD + state management)
- Install dependencies and verify dev server starts
- Write tests for validation + storage utilities + key component behavior
- Commit all working code

### OUT
- No backend API
- No authentication/authorization
- No image upload (URL-based images only)
- No shopping cart / ordering system
- No QR code generation
- No analytics dashboard
- No multi-language support
- No production deployment

---

## Git Context
All files in this repo are already tracked in git (most are 0 bytes, committed). When subagents write to them, git sees modifications. When we delete the broken files, git sees deletions. This is intentional.

## Pre-Flight: Delete Broken Admin Files
> Before any build work, remove the 2 broken admin components. Use PowerShell commands:
```powershell
Remove-Item -LiteralPath "src/components/admin/MenuItemModal.jsx"
Remove-Item -LiteralPath "src/components/admin/SettingsDrawer.jsx"
```
- (AdminToolbar.jsx is kept at 280 bytes, will be polished in place — do NOT delete it)

---

## Wave 1: Foundation (parallel)
> Create all config/entry files simultaneously. These have zero interdependencies.

### 1a. `package.json`
```json
{
  "name": "digital-restaurant-menu",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "autoprefixer": "^10.0.0",
    "postcss": "^8.0.0",
    "tailwindcss": "^3.4.0",
    "vite": "^6.0.0"
  }
}
```
- **Verification**: `npm install` succeeds (runs in Wave 5)

### 1b. `vite.config.js`
```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```
- **Verification**: Wave 5 `npm run dev` starts without errors

### 1c. `tailwind.config.js`
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
};
```

### 1d. `postcss.config.js`
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

### 1e. `index.html`
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    <title>Digital Restaurant Menu</title>
  </head>
  <body class="bg-gray-50 dark:bg-gray-950 min-h-screen">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### 1f. `src/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 1g. `src/main.jsx`
```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

---

## Wave 2: Data Layer (parallel)
> No interdependencies between these files.

### 2a. `src/data/seedMenu.js`
Export a `seedMenu` array of 8-10 menu items across 3+ categories (e.g., Appetizers, Mains, Desserts, Drinks).
Each item follows:
```js
{
  id: crypto.randomUUID(),
  name: string,
  description: string,
  price: number,
  category: string,
  image: string,
  createdAt: ISO string,
  updatedAt: ISO string,
}
```
- **Must cover**: At least 3 categories, some with empty `image` to test fallback
- **Must not use**: Backtick fences, template literals with code blocks

### 2b. `src/hooks/useLocalStorage.js`
Custom hook:
```js
function useLocalStorage(key, initialValue) => [value, setValue]
```
- Reads from localStorage on mount
- Writes to localStorage on every change
- Handles JSON parse errors gracefully (falls back to initialValue)
- Handles SSR/undefined localStorage (try/catch)
- **Must be idempotent** under React StrictMode double-render (writes should not cause loops)
- **No external dependencies** beyond React (useState, useEffect)
- **MUST NOT** use any external libraries or storage abstractions

### 2c. `src/utils/storage.js`
CRUD wrapper functions using localStorage:
- `getMenuItems()` → `menuItem[]`
- `saveMenuItems(items)` → void
- `addMenuItem(item)` → updated items
- `updateMenuItem(id, updates)` → updated items
- `deleteMenuItem(id)` → updated items
- `seedIfEmpty(seedData)` → called on app init, populates localStorage if empty

### 2d. `src/utils/validation.js`
Form validation:
- `validateMenuItem(formData)` → `{ isValid: boolean, errors: Record<string, string> }`
- Rules: name required + non-empty, description required + non-empty, price required + > 0, category required + non-empty
- Returns error messages keyed by field name

---

## Wave 3: Components (parallel)
> All components are independent and can be built simultaneously.

### 3a. `src/components/Header.jsx`
- Displays restaurant name (e.g., "Menu") or branding
- Settings gear/cog button (opens settings drawer)
- Dark mode: `dark:text-white` on text, `dark:bg-gray-800` on background
- Responsive: padding adjusts for mobile vs desktop

### 3b. `src/components/CategoryTabs.jsx`
Props: `categories: string[]`, `activeCategory: string`, `onCategoryChange: (cat: string) => void`
- Horizontal scrollable tabs
- "All" as first tab (shows everything)
- Active tab: filled/colored background
- Inactive tabs: outline/border style
- Dark mode support
- Touch-friendly tap targets (min 44px)

### 3c. `src/components/MenuCard.jsx`
Props: `item: menuItem`, `isAdmin: boolean`, `onEdit: (item) => void`, `onDelete: (id) => void`
- Card with rounded corners, shadow, padding
- **Image with fallback**:
  - If `item.image` is truthy → render `<img>` with `onError` handler that hides the img and shows a placeholder div
  - If `item.image` is falsy → render a gray placeholder div with a food icon (emoji or SVG)
- Name (bold), description (line-clamp-2), price (formatted to 2 decimal places as `$X.XX`), category badge
- Admin mode: shows Edit and Delete buttons
- Delete shows a confirm step (use `window.confirm('Delete this item?')`)
- Dark mode card bg: `dark:bg-gray-800`, text: `dark:text-white`
- MUST NOT import anything from admin/ or App — receives all callbacks via props
- MUST NOT use backtick code fences in JSX

### 3d. `src/components/EmptyState.jsx`
Props: `title: string`, `description?: string`, `actionLabel?: string`, `onAction?: () => void`
- Centered layout with icon/emoji, title text, optional description, optional action button
- Reusable for empty menu, empty category filter, etc.
- Dark mode support

### 3e. `src/components/admin/MenuItemModal.jsx` **(REWRITE — file was deleted in pre-flight, create fresh)**
Props: `isOpen`, `onClose`, `onSave`, `editingItem` (null for create, object for edit)
- **Must NOT have**: backtick code fences (```) inside JSX, floating expressions outside the component function
- **Must NOT have**: `import React` (React 19 auto JSX transform)
- **DO**: Import validation from `../../utils/validation` (or appropriate relative path)
- Form fields: name (text), description (textarea), price (number, step="0.01"), category (text), image (URL text)
- Initializes from `editingItem` when editing, empty form when creating
- Runs `validateMenuItem()` on submit, shows field-level error messages below each field in red text
- Overlay (`fixed inset-0 bg-black/50 z-40` onClick=onClose) + centered modal card (`fixed z-50 ...`)
- Save + Cancel buttons with full-width dark styling
- Dark mode: modal card `dark:bg-gray-900 dark:text-white`
- Export: `export default function MenuItemModal(...)`

### 3f. `src/components/admin/SettingsDrawer.jsx` **(REWRITE — file was deleted in pre-flight, create fresh)**
Props: `isOpen`, `onClose`, `darkMode`, `setDarkMode`, `isAdminMode`, `setIsAdminMode`
- **MUST NOT**: `import React` (React 19 auto JSX transform)
- **MUST NOT**: Use backtick code fences inside JSX
- **MUST FIX from original**:
  - Two toggle rows MUST be separate `<div>` elements, NOT on the same row
  - Overlay `fixed inset-0` MUST be a sibling of the drawer div, NOT nested inside a toggle row
  - "Dark Mode" label MUST exist next to its toggle (original was missing it)
- Structure: overlay (fixed inset-0, z-40, bg-black/50, onClick=onClose) → drawer panel (fixed bottom-0, z-50, rounded-t-3xl, bg-white dark:bg-gray-900, p-6)
- Drawer header: "Settings" title + X close button (flex justify-between)
- Setting row 1: `<span>Dark Mode</span>` + checkbox/switch input
- Setting row 2: `<span>Manager Workspace</span>` + checkbox/switch input
- Each row: `flex items-center justify-between` layout
- Props: `darkMode` (boolean), `setDarkMode` (function), `isAdminMode` (boolean), `setIsAdminMode` (function)
  - Note: setDarkMode and setIsAdminMode are passed as toggle FUNCTIONS from App (e.g. `() => setDarkMode(prev => !prev)`), NOT raw setState. Call them with no args.
- Export: `export default function SettingsDrawer(...)`

### 3g. `src/components/admin/AdminToolbar.jsx` **(POLISH)**
- Add dark mode button variant (`dark:bg-white dark:text-black`)
- Keep single button "Add New Item" that calls `onAddItem`

---

## Wave 4: App Shell
> Depends on all components + data layer being ready.
> MUST import everything with correct relative paths:
> - `./hooks/useLocalStorage`
> - `./data/seedMenu`
> - `./components/Header`, `./components/CategoryTabs`, `./components/MenuCard`, `./components/EmptyState`
> - `./components/admin/AdminToolbar`, `./components/admin/MenuItemModal`, `./components/admin/SettingsDrawer`

### 4a. `src/App.jsx`
**State** (managed via hooks):
- `menuItems` via useLocalStorage('menuItems', seedMenu)
- `darkMode` via useLocalStorage('darkMode', false)
- `isAdminMode` via useLocalStorage('isAdminMode', false)
- `activeCategory` via useState('All')
- `isModalOpen` via useState(false)
- `editingItem` via useState(null)
- `isSettingsOpen` via useState(false)

**Effects**:
- Apply/remove `dark` class on `document.documentElement` when `darkMode` changes

**Handlers**:
- `handleSaveItem(item)` → if item has an `id` that exists, update it; else assign `crypto.randomUUID()`, createdAt, updatedAt and add to array → close modal
- `handleDeleteItem(id)` → `window.confirm(() => ...)` then filter out from menuItems
- `handleToggleDarkMode()` → toggle boolean (passed to SettingsDrawer as a callback, NOT raw setState)
- `handleToggleAdminMode()` → toggle boolean (passed to SettingsDrawer as a callback, NOT raw setState)
- `filteredItems` → `activeCategory === 'All' ? menuItems : menuItems.filter(i => i.category === activeCategory)` — maintain insertion order (no sort needed)
- `categories` → unique categories from menuItems, sorted alphabetically

**Render**:
```
<Header onOpenSettings={() => setIsSettingsOpen(true)} isDark={darkMode} />
{isAdminMode && <AdminToolbar onAddItem={() => { setEditingItem(null); setIsModalOpen(true); }} />}
<CategoryTabs categories={['All', ...categories]} activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
{filteredItems.length > 0 ? (
  <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
    {filteredItems.map(item => (
      <MenuCard key={item.id} item={item} isAdmin={isAdminMode}
        onEdit={() => { setEditingItem(item); setIsModalOpen(true); }}
        onDelete={() => handleDeleteItem(item.id)} />
    ))}
  </div>
) : (
  <EmptyState title="No items found" description="..." />
)}
<MenuItemModal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditingItem(null); }}
  onSave={handleSaveItem} editingItem={editingItem} />
<SettingsDrawer isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)}
  darkMode={darkMode} setDarkMode={handleToggleDarkMode}
  isAdminMode={isAdminMode} setIsAdminMode={handleToggleAdminMode} />
```
- Wraps everything in a fragment or div
- Dark mode: container bg inherits from html/body

---

## Wave 5: Install + Verify
> Sequential (npm install then npm run dev).

### 5a. Install dependencies
```
npm install
```
- Expected: exit 0, no errors

### 5b. Verify dev server starts
```
npm run dev
```
- Kill after confirming server starts on http://localhost:5173 or similar
- Expected: Vite dev server running, no compilation errors

---

## Wave 6: Tests
> Install test dependencies, write tests.

### 6a. Install test dependencies
```
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

### 6b. Rewrite `vite.config.js` to add test config (full file overwrite)
```js
/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});
```
- The `test` script is already in `package.json` from Wave 1a
- MUST install vitest first (6a) before this file references it

### 6c. Create `src/setupTests.js`
```js
import '@testing-library/jest-dom';
```

### 6d. Write tests
- **`src/utils/validation.test.js`**: Test validateMenuItem with valid data, missing name, missing price, negative price, empty fields
- **`src/utils/storage.test.js`**: Test getMenuItems, saveMenuItems, addMenuItem, updateMenuItem, deleteMenuItem (using localStorage mocking)
- **Component tests** (optional but recommended): MenuItemModal open/close behavior, SettingsDrawer toggle behavior

### 6e. Verify tests pass
```
npm test
```
- Expected: exit 0, all tests pass

---

## Wave 7: Git Commit
> Commit all working code.

```
git add -A
git commit -m "feat: full restaurant menu application with React, Vite, Tailwind CSS

Complete build from skeleton including:
- Vite + Tailwind CSS v3 configuration
- Seed data, localStorage persistence, validation
- Header, CategoryTabs, MenuCard, EmptyState components
- Admin workspace: MenuItemModal, SettingsDrawer, AdminToolbar
- Full CRUD, dark mode, category filtering
- Vitest + RTL test suite
- Mobile-first responsive design"
```

---

## Execution Order

```
Wave 1:   Index.html, package.json, vite, tailwind, postcss, index.css, main.jsx   → 7 files (parallel)
Wave 2:   seedMenu.js, useLocalStorage.js, storage.js, validation.js               → 4 files (parallel)
Wave 3:   7 components                                                             → 7 files (parallel)
Wave 4:   App.jsx                                                                  → 1 file
Wave 5:   npm install + npm run dev                                                → verify
Wave 6:   Test deps + test files + npm test                                        → write + verify
Wave 7:   git commit                                                               → done
```

---

## Acceptance Criteria
1. `npm run dev` starts without errors
2. App shows seed menu items with category tabs filtering
3. Can add, edit, delete menu items in admin mode
4. Dark mode toggle works and persists across refresh
5. Admin mode toggle works and persists across refresh
6. Empty states render when no items exist for a category
7. SettingsDrawer has separate rows for each toggle + proper overlay
8. MenuItemModal has no backtick fences, validates correctly
9. All form fields validate before save
10. Images show fallback when URL is empty
11. All tests pass with `npm test`
12. Responsive grid (1 col mobile, 2 col tablet, 3 col desktop)
