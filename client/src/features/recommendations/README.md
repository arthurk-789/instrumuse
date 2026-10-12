# Recommendation engine (v1)

`calculateRecommendations(preferences)` is a deterministic, UI-independent utility model. Its score is an internal compatibility measure from 0 to 1, **not** a probability that someone will enjoy an instrument. `confidence` separately describes how much useful preference information was provided; it is not statistical certainty.

The catalog in `../../data/instruments.js` contains manually curated, provisional product assumptions. Costs are approximate USD beginner-setup amounts, while other attributes use 0–1 values. They should be reviewed with music educators and instrument specialists, then improved using user research, recommendation acceptance, retention, and instrument-change behavior. No initial value is scientifically validated.

The canonical catalog currently covers electric guitar, steel-string acoustic guitar, digital keyboard, bass guitar, acoustic drums, standard acoustic violin, and beginner alto saxophone. Violin and saxophone are ordinary profiles with the same schema and ranking rules, not instrument-specific exceptions. Both are acoustic and have no native headphone-practice support; practice mutes do not change that assumption. Rounded violin ($250 minimum / $500 typical) and alto saxophone ($500 / $1,000) setup costs are provisional planning inputs, not current retailer quotes or price guarantees. Lower `ongoingCost` values represent lower ongoing affordability, not cheaper upkeep.

## Preference contract

The engine accepts domain attributes, not the current Discovery Quiz's answer text. A future quiz adapter should translate answer IDs to this shape:

```js
calculateRecommendations({
  genres: { rock: 1, metal: 0.8 },
  musicalRoles: { melodicRole: { desired: 1, importance: 0.7 } },
  practical: {
    startingCost: { maximum: 400, importance: 0.9 },
    volumeControl: { desired: 1, importance: 1 },
    headphoneSupport: { desired: 1, importance: 1, required: true },
  },
  goals: { playInBand: { desired: 1, importance: 0.9 } },
});
```

Numeric genre shorthand expresses interest/importance and assumes desired compatibility of 1. Other numeric shorthand expresses `desired` with default importance 1. Explicit preferences keep desire (what the user wants) separate from importance (how strongly it matters). A missing or zero-importance preference is omitted, not scored as an unfavorable answer. Budget remains in USD until compared with an instrument's minimum and typical setup costs.

A quiz answer such as “noise does not matter” should map to zero importance or no quiet-practice preference, **not** `volumeControl.desired: 0`; zero desire would actively favor poor volume control. The same rule applies to other “not important” answers.

Setting `headphoneSupport.required` marks a near-hard requirement; its normalized importance is never below the high-priority threshold, even if an adapter supplies a lower value. If an input simultaneously requires and rejects headphone support, the requirement wins for ranking and the contradiction lowers confidence.

Only categories with answers participate in the weighted base fit. Within each category, importance weights individual attributes; the highest stated importance also controls how far that category moves the result from neutral. This avoids a lone low-priority answer becoming full-strength simply because it is the only answer in its category. Unanswered categories never create a negative match. Hard and near-hard constraint adjustments, then small bounded interaction adjustments, are applied after base fit.

Related catalog attributes such as `volumeControl`, `apartmentSuitability`, and `sharedSpaceSuitability` are distinct descriptors, but should **not** all be inferred from a single quiz answer. Only explicit domain preferences are scored. Genres and musical roles share one musical category weight, and practical and lifestyle have separate bounded category weights. `lowFrictionPractice` is a deliberately derived catalog descriptor of setup, tuning, equipment, and preparation time; it should not be added automatically alongside all of those inputs from one answer.

The result includes category scores (`null` when unanswered), structured strengths and tradeoffs, constraint conflicts, all explanation factors, confidence metadata, and a separate debug breakdown. Tuning values live in `../../data/recommendationConfig.js`. Data validation fails clearly on incomplete or malformed catalog entries.

Logic tests use Node's built-in test runner and can be run manually with `npm test` from `client/`. They do not require a browser, React rendering, or new dependencies.
