# BlackJack

A simple browser blackjack game against the dealer, built with HTML, CSS, JavaScript and jQuery.

## How to play

1. Open `index.html` in a browser. There's no build step and no server needed. You need an internet connection, because jQuery loads from a CDN.
2. Click **Play** to deal.
3. Click **Hit** to take another card, or **Stand** to keep your hand.
4. Get closer to 21 than the dealer without going over.

## Rules

- Number cards count at face value. Jack, Queen and King count as 10.
- An Ace counts as 11, or as 1 if 11 would take the hand over 21.
- A dealt 21 (an Ace plus a 10-value card) stands automatically.
- The dealer draws until reaching 17 or more.
- The deck is reshuffled when fewer than 16 cards are left at the start of a round.

## Project structure

- `index.html`: the page
- `styles/main.css`: the table styling, which works on phone and desktop
- `scripts/main.js`: the game logic (`Card`, `Deck`, `Player` and `Game` classes)
- `images/PNG/`: card images

## License

MIT. See [LICENSE](LICENSE).
