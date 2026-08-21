Primary call-to-action button — use `primary` for the main action on a screen (Watch Episode, Subscribe), `secondary` for a paired lesser action, `ghost` for inline/nav use.

```jsx
<Button variant="primary" size="lg" onClick={play}>Watch the Episode</Button>
<Button variant="secondary">Read the Story</Button>
```

Variants: primary (gold fill), secondary (gold outline), ghost (text only). Sizes: sm, md, lg. Disabled state dims to 45% opacity.
