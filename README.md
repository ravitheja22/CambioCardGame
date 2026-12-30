# Cambio card game

A memory card game for 2–6 players. Peek at two cards, swap in lower
ones, stick matching cards out of turn, and call **Cambio** when you think
your hand is lowest. Red kings are **−1**.

**Play:** https://ravitheja22.github.io/CambioCardGame/
(also hosted as a Muse space named "Cambio" for testing)

## How to play

- Everyone gets 4 cards face down in a 2×2 grid and peeks at their bottom
  two. Lowest total wins the round.
- Values: A=1, 2–10 face value, J=11, Q=12, black K=13, red K=−1. No jokers.
- On your turn, draw from the deck or take the top discard. A taken discard
  must be swapped into your grid. A deck card can be swapped in, or
  discarded to use its power:
  - **7 / 8** — peek at one of your cards
  - **9 / 10** — peek at an opponent's card
  - **J / Q** — blind-swap one of yours with an opponent's
  - **Black K** — peek at any card, then optionally swap it with yours
- **Sticking:** when the top discard changes, anyone can stick a
  matching-rank card from their own grid to get rid of it — out of turn,
  and sticks can chain. A wrong stick is revealed to everyone and earns a
  penalty card. Empty your grid and the round ends immediately with you on 0.
- **Calling Cambio:** at the start of your turn instead of drawing.
  Everyone else gets one last turn (no sticking after the call), then all
  cards flip. If the caller isn't strictly lowest (ties count against),
  they take +5.
- Scores accumulate across rounds; when someone reaches 50, the lowest
  total wins the match. A single-round mode is also available.

## Modes

- **Solo vs robots** (2–6 seats, three difficulties) — works offline after
  opening once online (Add to Home Screen for airplane mode). Solo games
  resume where you left off.
- **Friend rooms** by code or invite link, up to 6 seats, robots fill empty
  seats. Host-authoritative over PeerJS/WebRTC; each client only ever
  receives its own redacted view. Rooms need internet and the host's tab
  open; a disconnected player's seat is taken over by a robot.

Single-file build (`index.html`, PeerJS inlined, no CDN). Changes are
pushed automatically by Sai (Muse) and verified live, same as the
Bonus and Nailed It games.
