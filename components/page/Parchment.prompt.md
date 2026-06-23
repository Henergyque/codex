Aged page surface — ivory-to-brown field, time stains, inner vignette and a worn edge.

```jsx
<Parchment side="left" style={{ width: 480, minHeight: 620 }}>
  <GothicTitle>À celles qui ouvrent ce livre</GothicTitle>
  <p style={{ fontFamily: 'var(--font-hand)', lineHeight: 'var(--lh-body)' }}>…</p>
</Parchment>
```

- `side`: `"left"` or `"right"` — deepens the shadow toward the central binding.
- Already padded by `--page-margin`; override with `contentStyle`.
