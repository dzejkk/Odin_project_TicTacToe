## Shallow Copy with Spread

Memory:
┌─────────────┐
│ gameState   │ ← Original object at memory address 0x001
│ score: 0    │
│ player: "X" │
└─────────────┘

{ ...gameState } creates:
┌─────────────┐
│ New Object  │ ← Different memory address 0x002
│ score: 0    │   (values copied)
│ player: "X" │
└─────────────┘

## ⚠️ Important: Shallow Copy Limitation

```
const gameState = {
  score: 0,
  players: {  // ← Nested object
    O: { name: "Jake" },
    X: { name: "Joe" }
  }
};

const copy = { ...gameState };

copy.score = 999;           // ✅ Safe - primitive copied
copy.players.O.name = "Bob"; // 😱 DANGER - nested object shared!

console.log(gameState.players.O.name);  // "Bob" - modified!

```


{ ...gameState } creates:
┌─────────────┐
│ New Object  │
│ score: 0    │ ← New primitive value
│ players: ───┼──┐  ← Same reference!
└─────────────┘  │
                 │
    ┌────────────▼──────┐
    │ { O: {...},       │ ← Original nested object
    │   X: {...} }      │
    └───────────────────┘



## You need deep copy for complex data objects

****
```
// Option 1: JSON (works for simple data)
function getState() {
  return JSON.parse(JSON.stringify(gameState));
}

// Option 2: Manually spread nested objects
function getState() {
  return {
    ...gameState,
    players: {
      ...gameState.players,
      O: { ...gameState.players.O },
      X: { ...gameState.players.X }
    }
  };
}

// Option 3: structuredClone (modern browsers)
function getState() {
  return structuredClone(gameState);
}
```