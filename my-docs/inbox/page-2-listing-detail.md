# My website plan

# Note for the AI: Text inside <!-- --> is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

# <!--

# HOW TO USE THIS FILE

# 1\. Put this file in my-docs/inbox/.

# 2\. Write your answers after the colons ( : ) and on the empty lines. One thing per line.

# 3\. Not sure? Leave it empty. The AI will ask you.

# 4\. In the Qwen chat, ask: "Organize my documents into specs."

# 

# 

# ANOTHER WAY: ONE FILE PER PAGE

# You can also make one file for each page, for example page-1-home.md and later page-2-stay.md.

# \- Write only the pages that are ready. Delete the empty blocks of the other pages

# &#x20; (empty lines become questions, and the website waits until no questions are left).

# &#x20; If the AI asks about other pages, choose "Leave it out for now".

# \- When the Figma of the next page is ready, copy this file, fill in only that page,

# &#x20; put it in my-docs/inbox/ and ask in a new chat: "I changed my documents. Update my specs."

# &#x20; The AI reads only the new or changed files.

# \- Then ask: "Make my website from my specs." The AI adds the new page and keeps the pages you already have.

# \- Use a new page name and address. Don't use one you already have.

# 

# 

# The grey boxes like this one are help and examples. You can leave them. The AI doesn't use them.

# The examples are a made-up site called "Weekend Stays", made with the class Figma file (Airbnb UI Kit).

# Don't write real names, phone numbers or passwords. Your site can become public.

# \-->

# 

# 1\. What pages are you building?

# <!--

# Make 3–4 pages. Change "Page 1" to the page name. Need a 4th page? Copy the 4 lines of a page.

# 

# 

# EXAMPLE

# \- Home

# &#x20; - Address: /

# &#x20; - Tab title: Weekend Stays

# &#x20; - For: showing stays you can book this weekend

# \- Stay details

# &#x20; - Address: /stay

# &#x20; - Tab title: Stay details · Weekend Stays

# &#x20; - For: showing one stay with its price and rating

# \-->

# 

# - Page 1:
  - Address:
  - Tab title:
  - For:
- Page 2: Listing detail
  - Address:
  - Tab title: Detail
  - For: showing full details and booking card for "Kalani's guesthouse TAHAA"
- Page 3:
  - Address:
  - Tab title:
  - For:


# 2\. Do you have a Figma link for each page?

# <!--

# Paste the link to the WHOLE PAGE FRAME, not to one part.

# In Figma: select the page frame → right-click → Copy/Paste as → Copy link to selection.

# No link for a page? Write: none

# 

# 

# EXAMPLE

# \- Home: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000

# \- Stay details: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000

# \- About: none

# \-->

# 

- Page 1:
- Page 2: https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=1336-3056&m=dev
- Page 3:

# 3\. What sections does each page have?

# <!--

# Write the sections from top to bottom. Put the EXACT WORDS you want on the page in quotes.

# 

# 

# EXAMPLE

# Home

# 1\. Header: logo text "Weekend Stays", links "Home" and "About"

# 2\. Hero: big title "Find a quiet weekend", small text "Small stays, two hours from the city.", a search box, a "Dates" button

# 3\. Stay list: 4 stay cards (picture, place, dates, price, rating, heart)

# 4\. Footer: "© 2026 Weekend Stays"

# \-->

# 

**Page 2**

1. Header: Navigation component with "airbnb" logo on the left, compact search pill ("Anywhere", "Any week", "Add guests", search button) in the center, and "Become a Host", globe icon, and menu/avatar button on the right.
2. Title & actions: Heading "Kalani's guesthouse TAHAA" with share ("공유하기") and save ("저장") actions on the right.
3. Photo gallery: Large left image and 4 smaller right images (2x2 grid) with "사진 모두 보기" button.
4. Listing details (left column): "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms", "Guest favourite" banner ("4.98", "487 Reviews"), highlights ("Top 10% of homes", "Near Anmok Beach", "Roomy home with a full kitchen", "Guests praise the cleanliness"), host info ("Hosted by 준구", "Superhost · 6 years hosting", "Learn more about summaries"), translation notice ("Show original"), description text and "Show more" button, and "Where you'll sleep" cards ("Bedroom 1" - "1 queen bed", "Bedroom 2" - "1 queen bed").
5. Booking card (right column): Strikethrough "$500", "$440 night", "★ 4.99 · 337 reviews", "CHECK-IN" ("2/6/2023"), "CHECKOUT" ("2/11/2023"), "GUESTS" ("1 guest"), "Reserve" button, "You won't be charged yet", itemized breakdown ("500 x 5 nights" "$2,500", "Long stay discount" "-$300", "Cleaning fee" "$200", "Service fee" "$0"), "Total before taxes" "$2,400", and "리스팅 신고하기" below.

# Things the pages show (stays, menu items, products…)

# <!--

# Write each item on one line. The AI uses only these and never makes up items.

# Pictures go in my-assets/images with exactly the names you write. A missing picture → the item is made without it.

# 

# 

# EXAMPLE

# \- Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91 · picture stay-1.jpg

# \- Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78 · picture stay-2.jpg

# \-->

- Placeholder/static listing content as shown in the Figma frame

# 4\. What does each section do?

# <!--

# For each thing people can click or type in, write what happens: "section, thing: what it does".

# "Nothing, just shows it" is a fine answer. Going to another page is a LINK, not a button.

# A demo action only shows a message. Nothing is really booked or sent.

# 

# 

# EXAMPLE

# Home

# \- Header, "About" link: goes to /about

# \- Hero, search box: shows only the cards whose place has the typed word. If nothing matches, shows "No stays found."

# \- Hero, "Dates" button: (left empty on purpose → the AI asks about it)

# \- Stay list, a stay card: goes to /stay

# \- Stay list, heart: turns full or empty when clicked. Not saved after the page reloads.

# Stay details

# \- Book, "Reserve" button: shows "Thanks! This is a demo — no booking was made."

# \-->

# 

**Page 2**

- Header, logo: goes to /
- Booking card, "Reserve" button: shows "Thanks! This is a demo — no booking was made."
- Header, search pill, "Become a Host", globe icon, menu/avatar button: nothing, just show them.
- Title & actions, "공유하기", "저장": nothing, just show them.
- Photo gallery, "사진 모두 보기": nothing, just show them.
- Listing details, "Show more", "Show original": nothing, just show them.
- Listing details, "Where you'll sleep" cards: nothing, just show them.
- Booking card, "CHECK-IN", "CHECKOUT", "GUESTS": nothing, just show them.
- Booking card, "리스팅 신고하기": nothing, just show them.

# Rule for the AI: If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, don't guess. Write it as a question (\[NEEDS CLARIFICATION]) and ask me with choices before building it. "Leave it out for now" is a fine choice.

# 5\. Do you have design rules?

# <!--

# Write only the rules you care about. Leave the rest empty: the AI follows your Figma design.

# The kit uses spaces in multiples of 4px (like 24px, 64px, 80px). If a value doesn't fit, the AI asks you first.

# 

# 

# EXAMPLE

# \- Left and right page margin: 80px on a computer, 24px on a phone

# \- Space between sections: 64px

# \- Space between cards (gap): 24px

# \- Widest content: 1120px

# \- Cards in one row: 4 on a computer, 2 on a tablet, 1 on a phone

# \-->

# 

# Left and right page margin:

# Space between sections:

# Space between cards (gap):

# Widest content:

# Cards in one row:

# Other rules:

# Rule for the AI: For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.

