# FridgeGenie design

An open fridge: cool light, glass shelves, and the color comes from the food.

- **Shelf** is the signature. Each recipe lies on its own line, with what you have (filled) and what to buy (dashed outline). Keep that distinction everywhere.
- **Chrome is quiet.** Cool neutrals plus one green (`--leaf`) for the main action. No gradients, glow, emoji or decorative icons. The fridge drawing is the only illustration.
- **Cooking mode is always dark**, with large text and one yellow (`--lamp`) for progress and the next step.
- **Type:** Gabarito for headings, Figtree for the rest. Both SIL OFL 1.1, served from `fonts/`.
- **Tokens** are at the top of `index.css`. Use them instead of loose color codes. Light and dark follow the device.
- **Shape:** controls 10px, images 12 to 16px. Lines instead of shadows.
- **Motion** only answers an action: button press, drawer. Respect `prefers-reduced-motion`.
- **Floor:** text contrast 4.5:1, visible focus, labels on every control, 44px targets on touch.
