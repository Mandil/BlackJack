class Card {
  constructor(suit, sign, value, image) {
    this.suit = suit;
    this.sign = sign;
    this.value = value;
    this.image = image;
  }
  cardName(){
    return `${this.sign} of ${this.suit}`;
  }
}

class Deck {
  constructor(){
		this.cards = this.shuffle();
	}

	createDeck(){
		const suits = ['Hearts', 'Diamonds' ,'Clubs' ,'Spades'];

		const cardValues = [{name: 'Ace', value: 1}, {name: 'Two', value: 2}, {name: 'Three', value: 3}, {name: 'Four', value: 4}, {name:'Five', value: 5}, {name:'Six', value: 6}, {name:'Seven', value: 7}, {name:'Eight', value: 8}, {name:'Nine', value: 9}, {name:'Ten', value: 10}, {name:'Jack', value: 10}, {name:'Queen', value: 10}, {name:'King', value: 10}];

		let deck = [];
		suits.forEach((suit)=>{
			for(let card of cardValues){
        let image;
        if ((card.value === 10 || card.value === 1) && card.name != 'Ten'){
          image = `${card.name[0]}${suit[0]}`;
        } else {
          image = `${card.value}${suit[0]}`;
        }
				deck.push(new Card(suit, card.name, card.value, image));
			}
		});
		return deck;
	}

	shuffle() {
		let deck = this.createDeck();
	  let i = 0
	    , j = 0
	    , temp = null;

	  for (i = deck.length - 1; i > 0; i -= 1) {
	    j = Math.floor(Math.random() * (i + 1));
	    temp = deck[i];
	    deck[i] = deck[j];
	    deck[j] = temp;
	  }
	  return deck;
	}

	drawCard(){
		return this.cards.pop();
	}

  cardCount(){
    return this.cards.length;
  }
}

class Player {
  constructor() {
    this.cards = [];
  }

  // Best blackjack total: one Ace counts as 11 when that doesn't bust.
  score(){
    let total = this.cards.reduce((sum, card) =>  sum + card.value, 0);
    if (this.hasAce() && total + 10 <= 21) {
      total += 10;
    }
    return total;
  }

  hasAce(){
    return this.cards.some((elem)=> elem.sign === 'Ace');
  }
}

// All 52 cards live in one sprite sheet (images/cards.jpg), so the browser
// downloads a single file. Columns: A..K, rows: Clubs, Diamonds, Hearts, Spades.
const SPRITE_URL = 'images/cards.jpg?v=3'; // keep in step with index.html and main.css
const SPRITE_RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SPRITE_SUITS = 'CDHS';

const cardHtml = (card) => {
  const col = SPRITE_RANKS.indexOf(card.image.slice(0, -1));
  const row = SPRITE_SUITS.indexOf(card.image.slice(-1));
  return `<div class="card" role="img" aria-label="${card.cardName()}" style="--col:${col};--row:${row}"></div>`;
};

// Keep Play disabled until the sprite has loaded, so every card shows instantly.
// After 10 seconds Play is enabled anyway, so a slow network never blocks the game.
const loadCards = (onReady) => {
  let done = false;
  const ready = () => { if (!done) { done = true; onReady(); } };
  const img = new Image();
  img.onload = ready;
  img.onerror = ready;
  img.src = SPRITE_URL;
  setTimeout(ready, 10000);
};

class Game {
  constructor() {
    this.deck = new Deck;
    this.player = new Player;
    this.dealer = new Player;
    $('.play').hide();
    $('.game').show();
    this.round();
  }

  playAgain(){
    if (this.deck.cardCount() < 16) {
      this.deck = new Deck;
    }
    this.round();
  }

  // A fresh deck if this one runs out mid-round, instead of drawing "undefined".
  drawCard(){
    if (this.deck.cardCount() === 0) {
      this.deck = new Deck;
    }
    return this.deck.drawCard();
  }

  showCard(side, card){
    $(`.${side} .cardsdeck`).append(cardHtml(card));
  }

  round(){
    $('.result').empty();
    $('.hit').show();
    $('.stand').show();
    $('.again').hide();
    $('.score').empty();
    $('.cardsdeck').empty();
    this.dealToPlayer();
    this.dealer.cards.push(this.drawCard());
    this.dealToPlayer();
    this.dealer.cards.push(this.drawCard());
    const upCard = this.dealer.cards[0];
    $('.computer .score').text(`Score: ${upCard.sign === 'Ace' ? 11 : upCard.value}`);
    this.showCard('computer', upCard);

    // Natural 21 (Ace + ten-value card): checked only once both hands are dealt.
    if (this.player.score() === 21) {
      this.stand();
    }
  }

  dealToPlayer(){
    let card = this.drawCard();
    this.player.cards.push(card);
    this.showCard('user', card);
    $('.user .score').text(`Score: ${this.player.score()}`);
  }

  // Turn over the dealer's face-down second card.
  revealHoleCard(){
    this.showCard('computer', this.dealer.cards[1]);
    $('.computer .score').text(`Score: ${this.dealer.score()}`);
  }

  hit(){
    this.dealToPlayer();
    let score = this.player.score();

    if(score > 21){
      this.revealHoleCard();
      this.gameOver();
    } else if (score === 21) {
      this.stand();
    }
  }

  gameOver(){
    let playerScore = this.player.score();
    let dealerScore = this.dealer.score();
    let result;
    if (playerScore > 21) {
      result = 'Bust! Player loses!';
    } else if (dealerScore > 21) {
      result = 'Dealer busts! Player wins!';
    } else if (playerScore > dealerScore) {
      result = 'Player wins!';
    } else if (playerScore === dealerScore){
      result = 'Push! It\'s a tie.';
    } else {
      result = 'Player loses!';
    }
    $('.result').text(result);
    $(':button').hide();
    $('.again').show();
    this.player.cards = [];
    this.dealer.cards = [];
  }

  stand(){
    $('.hit').hide();
    this.revealHoleCard();
    while(this.dealer.score() < 17){
      let card = this.drawCard();
      this.dealer.cards.push(card);
      this.showCard('computer', card);
      $('.computer .score').text(`Score: ${this.dealer.score()}`);
    }
    this.gameOver();
  }
}

const playGame = ()=>{

  let game = new Game;

  $('.hit').on('click', ()=> game.hit());
  $('.stand').on('click', ()=> game.stand());
  $('.again').on('click', ()=> game.playAgain());
}

$(()=> {
  // Play starts enabled in the HTML, so the page still works if this script is ever stale.
  $('.play').prop('disabled', true).text('Loading…');
  loadCards(()=> $('.play').prop('disabled', false).text('Play'));
  $('.play').on('click', ()=> playGame());
});
