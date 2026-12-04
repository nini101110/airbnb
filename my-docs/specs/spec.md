# Spec: Airbnb-style Listing Site

## User stories

### Story 1 — Browse stays on Home page (Priority: P1)

As a visitor, I want to see available stays in Seoul so that I can find a place to book.

Why P1: This is the main purpose of the Home page.

Acceptance scenarios:

1. Given I am on the Home page, When I look at the "Stay in Seoul" section, Then I see a grid of stay cards with photos, location, dates, price and rating.
2. Given I am on the Home page, When I click a service tab (All, Homes, Hotels, Experience, Services), Then that tab becomes selected.
3. Given I am on the Home page, When I click a chip (Hotels, Motel, Guesthouse, Resort), Then that chip becomes selected.
4. Given I am on the Home page, When I click the heart on a stay card, Then the heart toggles between full and empty.

### Story 2 — View my reservations (Priority: P1)

As a visitor, I want to see my reservations so that I can check their status.

Why P1: The Home page shows a "Your reservations" section.

Acceptance scenarios:

1. Given I am on the Home page, When I look at the "Your reservations" section, Then I see reservation cards showing stay name, status (CANCELED), and reservation code.

### Story 3 — Search for stays (Priority: P2)

As a visitor, I want to search for a place so that I can filter stays.

Acceptance scenarios:

1. Given I am on the Home page, When I type a place in "Where" and press the search button, Then matching stay cards are shown if applicable.
2. Given no stays match my search, When I press the search button, Then nothing else extra happens unless needed.

### Story 4 — View listing details (Priority: P1)

As a visitor, I want to see full details of a listing so that I can decide whether to book.

Why P1: This is the purpose of the Listing detail page.

Acceptance scenarios:

1. Given I am on the Listing detail page, When I look at the page, Then I see the listing title, photo gallery, listing details (description, highlights, host info, bedrooms), and a booking card with price breakdown.
2. Given I am on the Listing detail page, When I click the "Reserve" button, Then a demo confirmation message is shown.

## Edge cases

- Search with no matching results: nothing else extra happens unless needed.
- Heart toggle: not saved after page reloads.

## Functional requirements

- FR-001: The Home page MUST show a header with logo, navigation, and user actions.
- FR-002: The Home page MUST show a hero section with search bar and service tabs.
- FR-003: The Home page MUST show a "Your reservations" section with reservation cards (4 cards in a row).
- FR-004: The Home page MUST show a "Stay in Seoul" section with stay cards in a grid (12 cards, 3 rows × 4 columns).
- FR-005: The Listing detail page MUST show a header with logo, search pill, and user actions.
- FR-006: The Listing detail page MUST show listing details in the left column and a booking card in the right column.
- FR-007: Users MUST be able to toggle the heart icon on stay cards.
- FR-008: Users MUST be able to select service tabs and chips.
- FR-009: Both pages MUST show an "Inspiration for future getaways" section with tabs and a destination grid.
- FR-010: Both pages MUST show a footer with Support, Hosting, and Airbnb columns.

## Key entities

- Stay card: location, dates, price per night, rating, photo, heart status
- Reservation card: stay name, status, reservation code
- Listing: title, description, highlights, host info, bedrooms, price breakdown

## Success criteria

- SC-001: Home page shows 4 stay cards in one row on desktop.
- SC-002: Listing detail page shows all sections as described in the Figma design.
- SC-003: Service tabs and chips can be selected by clicking.
- SC-004: Heart icons toggle on click.
- SC-005: Both pages show "Inspiration for future getaways" section with tabs and destination grid.
- SC-006: Both pages show footer with Support, Hosting, and Airbnb columns.

## Clarifications

### Session 2026-12-03

- Q: What is the name of your project/website? → A: Airbnb Clone (chosen in chat)
- Q: Who is this website for? → A: Travelers (chosen in chat)
- Q: What route should the listing detail page use? → A: /stay (chosen in chat)
- Q: How should the website talk? → A: Friendly and casual (chosen in chat)
- Q: What mood words describe the look? → A: Modern, minimal, bright (chosen in chat)
