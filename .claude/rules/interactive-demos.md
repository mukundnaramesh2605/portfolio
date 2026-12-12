---
paths:
  - "src/components/demos/**"
  - "src/data/eval-traces/**"
---

# Interactive pieces

- They run on saved results, so they work when the live demo is asleep. Never call a live API.
- Label any link to a live demo with its wake-up time.
- Load with `client:visible`. The server-rendered version must make sense before JavaScript arrives.
- Show failures as clearly as passes, and never by color alone.
- A browser model demo, if one is ever added, loads only on a click and shows its download size.
- No API keys in client code or `PUBLIC_*` variables.
