# Specification

## Summary
**Goal:** Clean up duplicate Bismillah display, enforce mandatory GPS location access, add Google Maps navigation links, implement multi-language support (English, Urdu, Telugu), and make push notifications mandatory with eco-friendly optimization.

**Planned changes:**
- Remove duplicate Bismillah display, keeping only one instance at the top of the home page with beautiful Arabic calligraphy styling
- Remove all manual latitude/longitude input fields from regular user interface, making GPS permission mandatory
- Display error message and show no mosques when GPS permission is denied
- Preserve coordinate input fields in super-admin interface for adding new mosques
- Add "Get Directions" button for each mosque that opens Google Maps for navigation using mosque coordinates
- Implement language selector on home page with English, Urdu (اردو), and Telugu (తెలుగు) options
- Translate all UI strings, labels, buttons, and prayer names in selected language with localStorage persistence
- Remove notification enable/disable toggle from settings, making push notifications always active
- Optimize notification scheduling to be battery-efficient and eco-friendly

**User-visible outcome:** Users will see a single Bismillah on the home page, must grant GPS permission to view mosques, can select their preferred language (English/Urdu/Telugu) for the entire interface, can navigate to any mosque using Google Maps via a "Get Directions" button, and will automatically receive prayer time notifications 10 minutes before each prayer without the option to disable them.
