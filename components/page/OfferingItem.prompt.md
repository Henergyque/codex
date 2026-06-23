One ritual ingredient: a small ink illustration beside its name and purpose.

```jsx
<ul style={{ margin: 0, padding: 0 }}>
  <OfferingItem
    src="assets/illustrations/durian.svg"
    name="Un durian"
    purpose="pour le rire et nos travers assumés"
    symbol={<AlchemicalSymbol name="sulphur" size={18} />}
  />
</ul>
```

- Render inside a `<ul>`; each item is an `<li>`.
- `symbol` is optional — pass an `<AlchemicalSymbol/>` to bullet the name.
