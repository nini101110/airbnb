# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assennent2_Airbnb-UI-Kit
- Mood words: Modern, minimal, bright

### Token intent

- Main action: Primary buttons and interactive elements (from Figma tokens)
- Text: Headings, body, and muted text (from Figma tokens)
- Notes from the documents: Colors and fonts come from the Figma file through the kit's tokens.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation | Header with logo, search, user actions | FR-001, FR-005 |
| Button | Search button, Reserve button, action buttons | FR-002, FR-006 |
| Card | Stay cards, reservation cards, booking card | FR-003, FR-004 |
| Tabs | Service tabs (All, Homes, Hotels, Experience, Services) | Story 1 |
| Tag | Chips (Hotels, Motel, Guesthouse, Resort) | Story 1 |
| Search | Search bar in hero section | FR-002 |
| TextInput | Where, Check-in, Check-out, Who fields | FR-002 |
| Icon | Globe, heart, search icon, menu | FR-001, FR-005 |
| IconButton | Heart toggle, share, save | Story 1, Story 4 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Showing the search bar, my reservations and stays in Seoul | Story 1, 2, 3 |
| ListingDetail | /stay | Detail | Showing full details and booking card for "Kalani's guesthouse TAHAA" | Story 4 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation | Logo, "Become a Host", globe icon, menu button with profile picture |
| Hero | Tabs, Search, TextInput, Button | "Start Your Trip with Airbnb", tabs: "All", "Homes", "Hotels", "Experience", "Services", search: "Where", "Check-in", "Check-out", "Who" |
| Your reservations | Card | "Your reservation", "CANCELED", stay name, reservation code (4 cards in a row) |
| Stay in Seoul | Tag, Card, IconButton | "Stay in Seoul", chips: "Hotels", "Motel", "Guesthouse", "Resort", stay cards with heart (12 cards, 3 rows × 4 columns) |
| Inspiration for future getaways | Tabs, Card | "Inspiration for future getaways", tabs: "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments", destination cards with city and rental type, "Show more" |
| Footer | Text | Support: "Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern". Hosting: "Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co-host", "Refer a host". Airbnb: "2026 Summer Release", "Newsroom", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays". Bottom: "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩ KRW" |

#### ListingDetail (/stay)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation, Search, Button | "airbnb" logo, search pill: "Anywhere", "Any week", "Add guests", "Become a Host", globe icon, menu/avatar button |
| Title & actions | Text, IconButton | "Kalani's guesthouse TAHAA", "공유하기", "저장" |
| Photo gallery | Button | "사진 모두 보기" |
| Listing details | Text, Card | "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms", "Guest favourite", "4.98", "487 Reviews", "Top 10% of homes", "Near Anmok Beach", "Roomy home with a full kitchen", "Guests praise the cleanliness", "Hosted by 준구", "Superhost · 6 years hosting", "Learn more about summaries", "Show original", "Show more", "Where you'll sleep", "Bedroom 1", "1 queen bed", "Bedroom 2" |
| Booking card | Card, Button, Text | "$500" (strikethrough), "$440 night", "★ 4.99 · 337 reviews", "CHECK-IN", "2/6/2023", "CHECKOUT", "2/11/2023", "GUESTS", "1 guest", "Reserve", "You won't be charged yet", "500 x 5 nights", "$2,500", "Long stay discount", "-$300", "Cleaning fee", "$200", "Service fee", "$0", "Total before taxes", "$2,400", "리스팅 신고하기" |
| Inspiration for future getaways | Tabs, Card | "Inspiration for future getaways", tabs: "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments", destination cards with city and rental type, "Show more" |
| Footer | Text | Support: "Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern". Hosting: "Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co-host", "Refer a host". Airbnb: "2026 Summer Release", "Newsroom", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays". Bottom: "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩ KRW" |

### Data and actions

- Home, service tabs: when clicked, the tab becomes selected. Nothing else changes.
- Home, chips: when clicked, the chip becomes selected.
- Home, heart on stay card: toggles full/empty when clicked. Not saved after page reloads.
- Home, search button: filters or shows matching stay cards if applicable.
- ListingDetail, "Reserve" button: shows "Thanks! This is a demo — no booking was made."
- All other buttons, links, inputs: nothing, just show them.
