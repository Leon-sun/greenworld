# Methodology

Greenworld estimates greenhouse gas emissions by multiplying an activity quantity by an emission factor.

```text
activity quantity × emission factor = estimated kg CO2e
```

CO2e means carbon dioxide equivalent. It combines the warming impact of carbon dioxide, methane, nitrous oxide, and other greenhouse gases into one comparable unit.

## Gasoline Car

The gasoline-car calculator follows this sequence:

1. Convert distance to kilometres.
2. Convert vehicle efficiency to litres per 100 kilometres when needed.
3. Estimate litres consumed.
4. Multiply litres consumed by the selected fuel emission factor.
5. Divide by passenger count for the per-passenger result.

The total trip result is not divided by passenger count because the vehicle burns the same estimated fuel for the trip. Passenger count is used for the per-passenger interpretation.

## Boundaries

Emission factors can use different boundaries:

- Direct: emissions at the point of use.
- Well to wheel: fuel or energy production plus use.
- Full lifecycle: broader production, transport, use, and disposal.
- Estimated lifecycle: approximate lifecycle value used when detailed data is not yet entered.

## Regional Differences

Electricity and transport factors can vary widely by location. Later phases should add country, province, state, or utility-specific factors where appropriate.
