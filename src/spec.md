# Specification

## Summary
**Goal:** Improve the Data Entry form by enabling one-click geolocation autofill for the Location field and adding field-level info tooltips to clarify what each measurement means.

**Planned changes:**
- Add a “Use current location” button near the Location input that uses the browser’s Geolocation API to fill the Location value with a latitude/longitude string (at least 4 decimal places).
- Show visible English error messages on the Data Entry form when geolocation is unsupported, permission is denied, or the position request fails.
- Add an accessible “i” info icon next to each Data Entry field label (Location, Date & Time, pH, Turbidity, Dissolved Oxygen, Nitrate, Temperature, Total Coliform) that reveals brief, field-specific English help text aligned with the existing Methodology page terminology.

**User-visible outcome:** Users can click “Use current location” to autofill coordinates into the Location field, and can use info icons next to each field to understand what each entry represents.
