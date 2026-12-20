# BlackJack

A simple browser blackjack game against the dealer, built with HTML, CSS, JavaScript and jQuery.

**Play it online: https://mandil.github.io/BlackJack/**

## How to play

1. Open the link above, or open `index.html` in a browser. There's no build step, no server and no internet needed.
2. Click **Play** to deal.
3. Click **Hit** to take another card, or **Stand** to keep your hand.
4. Get closer to 21 than the dealer without going over.

## Rules

- Number cards count at face value. Jack, Queen and King count as 10.
- An Ace counts as 11, or as 1 if 11 would take the hand over 21.
- A dealt 21 (an Ace plus a 10-value card) stands automatically.
- The dealer draws until reaching 17 or more.
- If you bust, you lose straight away, and the dealer's hidden card is shown.
- Equal totals are a push (a tie).
- The deck is reshuffled when fewer than 16 cards are left at the start of a round, or if it runs out mid-round.

## Project structure

- `index.html`: the page
- `styles/main.css`: the table styling, which fits one screen on phone and desktop
- `scripts/main.js`: the game logic (`Card`, `Deck`, `Player` and `Game` classes)
- `scripts/vendor/`: jQuery 3.3.1, kept locally so the game loads fast and works offline
- `images/cards.jpg`: all 52 cards in one sprite sheet (13 columns A to K; rows Clubs, Diamonds, Hearts, Spades), so the browser downloads a single file
- `images/PNG/`: unused extra artwork (card backs, honour cards)

## License

MIT. See [LICENSE](LICENSE).
