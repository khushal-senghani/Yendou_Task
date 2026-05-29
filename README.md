# Yendou – SWE Take-Home Assignment

## Stack
- **Vite** + **React 18** + **TypeScript** (strict)
- **Chakra UI v2** — component library & toast system
- **Lucide React** — icon set

## Setup & Run

```bash
npm install
npm run dev        # http://localhost:5173
```

## Architecture

```
src/
├── context/
│   └── CounterContext.tsx   # CounterContext, CounterProvider, useCounter()
├── components/
│   ├── Counter.tsx          # Counter UI component
│   └── CounterToast.tsx     # Custom-styled toast matching Figma spec
├── App.tsx
└── main.tsx                 # Root: ChakraProvider + CounterProvider
```

### How it works

**CounterContext** holds a single `count` integer in React state. The `CounterProvider` wraps the whole app so any component can call `useCounter()` and get `{ count, increment }`.

**Counter** calls `increment()` on click, then fires a Chakra `useToast()` with a custom `render` function that shows `CounterToast`.

**CounterToast** matches the Figma design: dark radial-gradient background, multi-layer shadow, green checkmark icon, white Inter text.
