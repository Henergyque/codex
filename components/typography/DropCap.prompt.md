Illuminated initial (lettrine) that floats at the start of a paragraph; pass one letter.

```jsx
<p style={{ fontFamily: 'var(--font-hand)' }}>
  <DropCap>V</DropCap>ous tenez entre vos mains le dernier souhait de deux âmes…
</p>
```

- Pass a single capital letter as the child; body text wraps around it.
- `gilt` (default `true`) draws the red-and-gold enluminure frame; set `false` for a plain oversized initial.
