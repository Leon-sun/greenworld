# Data Sources

The current emission factors are development placeholders stored in `src/data/emission-factors.json`.

Placeholder records use:

```json
{
  "sourceName": "Development placeholder",
  "isPlaceholder": true
}
```

Before classroom, community, or public release, replace placeholder records with authoritative factors and add source details here.

## Canadian winter heating calculator

The Canadian winter-heating calculator uses published factors rather than the placeholder factor file:

- Environment and Climate Change Canada 2026 provincial electricity consumption intensities.
- Environment and Climate Change Canada 2026 marketable natural-gas, residential propane, and residential light-fuel-oil combustion factors.
- Natural Resources Canada typical Canadian city heating-load guidance for the Quick Estimate climate profiles.

The optional lifecycle value is an illustrative upstream uplift informed by the federal Fuel Life Cycle Assessment methodology. It has higher uncertainty and is kept separate from the operational result.

Recommended source documentation fields:

- Organization name
- Report or dataset title
- Publication year
- URL
- Region
- Factor unit
- Lifecycle boundary
- Notes on uncertainty or methodology

## Current Placeholder Groups

- Gasoline and diesel fuel combustion seed estimates
- Public-transport passenger-kilometre comparison seed estimates
- Bicycle and walking lifecycle comparison seed estimates
- Average electricity grid seed estimates
- Food lifecycle seed estimates
- Purchase lifecycle seed estimates
