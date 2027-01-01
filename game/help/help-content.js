/* =============================================
   BingoNingo Help System — help-content.js
   All feature descriptions for the help popup.

   Each entry:
     title  : string — displayed in popup header
     body   : string | string[] — paragraph(s) of explanation
     list   : string[] (optional) — bullet points after body
     image  : string (optional) — filename inside help/images/
   ============================================= */

window.helpContent = {

  /* ============================================================
     BINGO CALLER (Bingocaller.html)
     ============================================================ */

  caller_player_cards: {
    title: 'Select Cards',
    body: [
      'Add the players here before you start, so AutoCheck can watch their cards. Use any mix of these:'
    ],
    list: [
      '<strong>Deal cards to phones</strong>: the easiest way. Each player scans or types a code once and gets new cards every game.',
      '<strong>Add player manually</strong>: for printed cards, and for players who picked their own cards. Scan or type their code.',
      '<strong>Player codes</strong>: everyone in the game. Tap a player to edit them.',
      '<strong>Pick cards by hand</strong>: tap card numbers in a list.',
      '<strong>Options</strong>: tap to open. AutoCheck, Confirm Win and which wins to look for.',
      '<strong>Start over</strong>: removes all players and goes back to game 1. <strong>Clear All</strong> removes them too, but keeps the game number.'
    ]
  },

  caller_confirm_win: {
    title: 'Confirm Win',
    body: [
      'When enabled, AutoCheck will <strong>not</strong> immediately announce a win. Instead, a pulsing <strong>Confirm Win</strong> button appears in the bottom row when a winning card is detected.',
      'This gives you time to verify the player\'s card before the win animation fires. Tap <strong>Confirm Win</strong> to accept it.',
      'If <strong>Next</strong> is pressed before confirming, the win opportunity expires silently — the game continues without announcing a win.',
      'With <strong>Win State</strong> on in TTS settings, the win is spoken when you confirm it.'
    ],
	image: 'confirm-win.png'
  },

  caller_autocheck: {
    title: 'AutoCheck',
    body: [
      'AutoCheck automatically checks all loaded player cards against every number that is called.',
      'When a winning pattern is detected — a line, two lines, or full house — the matching numbers highlight yellow on the bingo grid, and the win is announced (or queued for confirmation).',
      'AutoCheck is <strong>locked once a game starts</strong> — it cannot be toggled mid-game. It comes on by itself when you deal cards to phones, unless you have turned it off.',
      'It needs player cards, added with the <strong>Select Cards</strong> button before starting.'
    ],
    image: 'autocheck-flow.png'
  },

  caller_autocheck_1st: {
    title: 'AutoCheck 1st',
    body: [
      'Controls which win types AutoCheck watches for <strong>first</strong> in a game.',
      'You can enable any combination of <strong>Line</strong>, <strong>2 Lines</strong>, and <strong>Full House</strong>.',
      'Once the first win of a selected type is confirmed, AutoCheck continues watching for the next enabled tier.',
      'Example: with Line + Full House selected, the game detects the first Line win, then moves on to watch for Full House.'
    ],
    image: 'autocheck-first.png'
  },

  caller_add_player: {
    title: 'Add Player Manually',
    body: [
      'For players who already have cards: on a QR card or printed sheet, or picked in their own app.',
      '<strong>QR cards</strong> (from Print Cards): scan each one you give out, in any order. Or scan one, then tap <strong>Pick more QR cards</strong> and tick the numbers of the rest.',
      'Tap <strong>Scan their code</strong>. Turn a printed sheet over and scan the big code on the back. The small one on the front is the batch code. In the app, the player taps the QR button at the top of Player Cards. Add their initials, then <strong>Scan next</strong> opens the camera again.',
      'No camera? Type the code (like <strong>ABC-1234</strong>) and tap Add.',
      'Everyone needs their own initials. If they are taken, the app suggests others, like AN2.',
      'Tap the heading to fold this away. It stays that way next time.'
    ],
    image: 'share-code-flow.png'
  },

  caller_player_codes: {
    title: 'Player Codes',
    body: [
      'Everyone in the game, one line each: their name, where their cards came from, and their card numbers. Tap a player to see their QR code, change their cards or initials, or remove them.',
      'Removed a player by mistake? Tap Undo straight away. For a dealt player you can also type or scan their code later, under Add player manually (like <strong>K7M2-P2</strong>) and they are back with the same cards.',
      'If two players have the same card, it turns red and you can fix it from the warning.',
      'During a game this button shows the codes again, for a player who has lost their cards.'
    ],
    image: 'share-code-flow.png'
  },

  caller_deal_cards: {
    title: 'Deal Cards to Phones',
    body: [
      'Gives each player their cards from your phone. Choose how many cards each, then show the first player the code. They scan it, or tap <strong>New Game</strong> in Player Cards and type it.',
      'Tap <strong>Next player</strong> for the next code. Fill in who it is for before they scan, so you can see who has won. Tap <strong>Done</strong> when everyone has a code.',
      '<strong>Quick setup</strong> is for several players at once: type everyone\'s initials, then show the codes one after another. <strong>Show dealt codes</strong>, above the player list, brings them back.',
      'Or print <strong>QR cards for phones</strong> in Print Cards and hand those out: scan them under Add player manually.',
      'For the next game nobody needs a new code: you set up game 2, and players tap their own <strong>Game</strong> button and choose game 2.',
      'Some people on printed cards? Answer <strong>Yes</strong> at the top and use the batch last printed on this device, or scan or type the batch code from the newest sheet. Phones then never get a card that is on paper.',
      'Nothing is sent between the phones, so it works without internet once the app is installed.'
    ]
  },

  caller_quick_setup: {
    title: 'Quick Setup',
    body: [
      'Adds several phone players at once. Type each player\'s initials and tap Add, then tap the green button.',
      'You then see their codes one after another: swipe, or tap <strong>Next</strong>. A ✓ means you have shown that code, not that they have scanned it.',
      'Close it whenever you like. <strong>Show dealt codes</strong> in Select Cards brings the codes back.'
    ]
  },

  caller_catch_up: {
    title: 'Catch Up',
    body: [
      'For players who missed some numbers. They tap <strong>i</strong> in Player Cards, then <strong>Catch up with the host</strong>, and scan this one code: every number called so far is marked on their cards.',
      'It also tells a phone that is on the wrong game. Players on the website can scan it with their normal camera.'
    ]
  },

  caller_late_player: {
    title: 'Add a Late Player',
    body: [
      'Adds somebody who comes in after the start. <strong>Deal their cards</strong> gives them new cards; their code marks the numbers called so far as well. <strong>Scan their cards</strong> is for a QR card, a printed sheet, or cards they have picked on their phone.',
      'A line that was already complete when they joined doesn\'t count.'
    ]
  },

  caller_deal_qr: {
    title: 'Scan a QR Card',
    body: [
      'For players with a printed QR card for phones. Scan any one of them: that player is added, and the game uses the cards\' batch.',
      'Then scan the others with <strong>Scan their code</strong>, or tick their numbers with <strong>Pick more QR cards</strong>.'
    ]
  },

  caller_deal_printed: {
    title: 'Printed Cards and Phones',
    body: [
      'Tap <strong>Yes</strong> if anyone is playing on paper from Print Cards, and give the batch code. Phones then never get a card that is on paper.',
      'The code is on your batch code card, in the bottom corner of a sheet and on every card, like <strong>K7M2-28</strong>. Use the newest one. Tap <strong>✓</strong> to lock it in for tonight: it stays if you close this, and QR cards have to be from the same batch.'
    ]
  },

  caller_dealt_codes: {
    title: 'Show Dealt Codes',
    body: [
      'Shows the codes of the players you dealt cards to, one after another. Swipe, or tap a name at the top.',
      'A ✓ means you have shown that code, not that they have scanned it. Players with QR cards or their own cards aren\'t in here.'
    ]
  },

  caller_qr_cards: {
    title: 'QR Cards',
    body: [
      'Small printed cards for phone players, made in <strong>Print Cards</strong>. Players scan theirs to get their bingo cards.',
      'Tap <strong>Scan their code</strong> and scan one of the cards you gave out. This button then lists the rest: tick the numbers you gave out and add them all at once. Tap a player afterwards to add their initials.',
      'All QR cards in a game must come from the same batch.'
    ]
  },

  caller_options: {
    title: 'Options',
    body: [
      'Tap to open. <strong>AutoCheck</strong> watches every player\'s cards for wins, <strong>Confirm Win</strong> lets you check a win before it is announced, and <strong>AutoCheck 1st</strong> chooses which wins you play for.',
      'Hold any of them for more. It stays open or folded, the way you leave it.'
    ]
  },

  caller_hand_pick: {
    title: 'Pick Cards by Hand',
    body: [
      'Tap card numbers in a list, for cards that have no code to scan. AutoCheck watches them too, but they have no player\'s name.',
      'The list starts folded. The heading says how many you have picked.'
    ]
  },

  caller_start_over: {
    title: 'Start Over and Clear All',
    body: [
      '<strong>Start over</strong> removes all players and their codes, and goes back to game 1. Use it for a new evening.',
      '<strong>Clear All</strong> also takes out every player and card, but keeps the game number.'
    ]
  },

  caller_game_number: {
    title: 'Game Number',
    body: [
      'Goes up by itself each time you end a game, and shows on the TV. Tap it between games to change it.',
      'Phone players tap the <strong>Game</strong> button on their own phone and choose the same number.'
    ]
  },

  caller_winners: {
    title: 'Winners',
    body: [
      'Everyone who has won tonight, game by game, with their card and how many calls it took. The <strong>🏆 Winners</strong> button appears under the grid between games, once somebody has won.',
      'While it is open, the list shows on the TV too. You can share it as text, or clear it.',
      '<strong>Start over</strong> begins a new list. The winners from before it move to <strong>Earlier games</strong>, and stay off the TV.',
      'It starts empty the next evening. To hide the button, turn off <strong>Winners list</strong> in ⚙.'
    ]
  },

  caller_filter_cards: {
    title: 'Filter Cards',
    body: [
      'Type a card number to filter the card list below.',
      'Useful for quickly finding and selecting a specific card — for example, a physical card handed to a player at an event.',
      'Only accepts numbers. The list updates instantly as you type.'
    ],
    image: 'filter-cards.png'
  },

  caller_tts_settings: {
    title: 'TTS Settings',
    body: [
      'Controls what the voice says. Turn each item on or off, and drag <strong>⠿</strong> to change the order of the first three:',
    ],
    list: [
      '<strong>Number</strong> — speaks the called number in the UK bingo style (e.g. "eight and two, eighty-eight")',
      '<strong>Bingo Lingo</strong> — speaks the traditional nickname for the number',
      '<strong>Win State</strong> — says the win and the card number (e.g. "Line, Card 42"): when you confirm it, or straight after the number with Confirm Win off',
      '<strong>Next Win</strong> — after a win, says what you are playing for next. Needs AutoCheck and Win State. With Confirm Win on, the first tap on Next after a win says it, and the tap after that calls a number',
      '<strong>Game Start</strong> — says the game number and "Eyes down" when you press Start, and reminds phone players which game to be on. Next waits until it has finished',
      '<strong>Check Card</strong> — says the result when you check a card (e.g. "No win yet"). Off to begin with',
      '<strong>Double tap big number</strong> — during a game, double tap the big number to hear it again',
      '<strong>Double tap called numbers</strong> — double tap the strip of called numbers to hear the last 2 to 5, or switch it off'
    ],
    // IMAGE SUGGESTION: a screenshot or diagram showing the TTS items list with up/down arrows
    image: 'tts-settings.png'
  },

  caller_sound: {
    title: 'Sound',
    body: [
      'Toggles the <strong>ding</strong> sound effect that plays each time a number is called.',
      'Sound is off by default. Your preference is saved automatically.'
    ]
  },

  caller_tts: {
    title: 'Text-to-speech',
    body: [
      'When enabled, BingoNingo reads each called number aloud using your device\'s built-in speech engine.',
      'Use <strong>TTS Settings</strong> (the row below) to control which items are spoken and in what order.',
      'On Android, the UK English voice is used if available.'
    ]
  },

  caller_lingo: {
    title: 'Bingo Lingo',
    body: [
      'The words that go with each number, like “Two Little Ducks”. Choose <strong>Classic</strong>, <strong>Family fun</strong>, <strong>Cheeky</strong> (adult humour), <strong>Modern</strong> or <strong>Sci-fi</strong>. <strong>Christmas</strong> joins them from 1 November to 6 January.',
      'They show at the top of this screen and on the TV. <strong>Say them out loud</strong> is the same switch as Bingo Lingo in TTS settings.',
      '<strong>Crowd replies</strong> are what the room shouts back, like “Quack, quack!”. They pop up a second after the words, here and on the TV, and are never spoken. Auto Call at 5 seconds or faster waits a second longer for them.',
      '<strong>Make your own</strong>: start from a set and change the calls you like. Export a list to share it with another host, who adds it with Import.'
    ]
  },

  caller_auto_call: {
    title: 'Auto Call',
    body: [
      'When enabled, the <strong>Next</strong> button is replaced by a three-button cluster: <strong>⏪ slower</strong>, <strong>▶/⏸ play/pause</strong>, and <strong>⏩ faster</strong>.',
      'Press <strong>▶</strong> to start. Numbers are called automatically at the chosen speed, from 3 to 10 seconds. A progress bar fills across the button to show when the next number is due.',
      'Press <strong>⏸</strong> to pause — the bar freezes at its current position and the remaining time is remembered. Pressing <strong>▶</strong> again resumes from exactly where it left off.',
      'Set the speed with the <strong>Speed</strong> slider in <strong>Auto Call settings</strong>, or use <strong>⏪ / ⏩</strong> during a game: one second at a time.'
    ],
    list: [
      '<strong>Win detected</strong> — auto pauses and the button shows <strong>Win!</strong> with a 5-second amber countdown. Auto Call then waits: check the card with <strong>Confirm Win</strong> and press <strong>▶</strong> to carry on. With <strong>Pause on Win</strong> off in settings, it carries on by itself after the countdown, and a win that isn’t confirmed before the next number shows as missed.',
      '<strong>Undo</strong> — pressing ↩ pauses auto. Press <strong>▶</strong> to resume when ready.',
      '<strong>Confirm Win pending</strong> — <strong>▶</strong> is blocked while the Confirm Win button is active. Tap Confirm Win first, then resume.',
      'Auto Call can be toggled on or off at any time, including mid-game. Your speed preference is saved between sessions.'
    ]
  },

caller_start: {
    title: 'Start',
    body: [
      'Starts a new game. A confirmation screen appears first, summarising your current setup — cards selected, AutoCheck status, AutoCheck 1st tiers, and Confirm Win status.',
      'You can switch AutoCheck and Confirm Win on or off there. Once started, they and the player cards are locked until the game ends.',
      'The number grid resets and the called numbers strip clears.',
      'Keyboard shortcut: <strong>S</strong>'
    ],
    image: 'bingo-start.png'
  },

  caller_end: {
    title: 'End Game',
    body: [
      'Ends the game and clears the called numbers. You are asked to confirm first.',
      'Then tap <strong>Set up Game 2</strong> (the Select Cards button) for the next game. Players with dealt cards stay in and get new cards: if nothing has changed, tap <strong>Same players: start game 2</strong>. To add or remove someone, tap <strong>Add or change players</strong>. For players with printed cards, scan their new cards, or tap <strong>Reuse the same cards</strong> if theirs are laminated. If everyone picked their own cards, add them again.',
      'The game number goes up by one. Tap it on the main screen to change it.',
      'Keyboard shortcut: <strong>E</strong>'
    ]
  },

  caller_next: {
    title: 'Next',
    body: [
      'Calls the next random number from the remaining pool.',
      'Numbers are drawn without replacement — each number can only be called once per game.',
      'If <strong>Confirm Win</strong> is active and a win is pending, pressing Next will let the win expire without confirming it.',
      'Keyboard shortcut: <strong>Space</strong>'
    ]
  },

  caller_undo: {
    title: 'Undo',
    body: [
      'Reverses the last called number, removing it from the called list and returning it to the pool.',
      'Any win that was triggered or confirmed on that number is also rolled back — win flags, animations, and AutoCheck state all revert.',
      'You can undo multiple times to step back through the call history.',
      'Keyboard shortcut: <strong>U</strong>'
    ]
  },

  caller_check_card: {
    title: 'Check Card #',
    body: [
      'Type a card number and press <strong>Enter</strong> to look up a specific card during a game. You can also tap a card in the list.',
      'The card\'s numbers highlight in yellow on the bingo grid, showing which have been called and which are still outstanding.',
      'The win status of that card is also shown — useful for verifying a player\'s claim.'
    ],
    image: 'check-card.png'
  },

  caller_win_types: {
    title: 'Win Types',
    body: [
      'BingoNingo supports three win tiers:',
    ],
    list: [
      '<strong>Line</strong> — any complete horizontal row of 5 numbers on a card',
      '<strong>2 Lines</strong> — any two complete rows on the same card',
      '<strong>Full House</strong> — all 15 numbers on a card called'
    ],
    image: 'win-types.png'
  },


  /* ============================================================
     PLAYER CARDS (playgame.html)
     ============================================================ */

  player_new_game: {
    title: 'New Game',
    body: [
      'Two ways to get your cards:'
    ],
    list: [
      '<strong>Join the host\'s game</strong>: scan or type the code on the host\'s phone or on your QR card, like K7M2-P2. Your cards appear at once.',
      '<strong>Pick my own cards</strong>: choose cards yourself, then show the host your share code.'
    ]
  },

  player_end_game: {
    title: 'End Game',
    body: [
      'Ends the game on your phone when the host says it is over.',
      'If the host dealt your cards, tap <strong>New Game</strong> and choose the next game number to get new ones. You don\'t need a new code.'
    ]
  },

  player_join: {
    title: 'Join the Host\'s Game',
    body: [
      'Scan the code on the host\'s phone or on the QR card you were given, or type it here, like <strong>K7M2-P2</strong>. You get your cards at once, and AutoCheck on the host\'s phone already knows them.',
      'For the next game, tap your <strong>Game</strong> button and choose the number the host tells you. Your marks are kept if you go back to an earlier game.',
      'Big Card Mode needs a one-card code. Ask the host for one.'
    ]
  },

  player_quick_pick: {
    title: 'Quick Pick',
    body: [
      'Instantly selects 1, 2, or 3 cards at random for you.',
      '<strong>Quick Pick 2</strong> and <strong>Quick Pick 3</strong> are guaranteed to select cards with <strong>no shared numbers</strong> between them — so you\'ll never mark the same number on two cards at once.',
      'The reset (↺) button clears your current selection so you can start again.',
      'If the caller says another player already has one of your cards, tap <strong>↻ Pick other cards</strong> in Check Cards to get a new set.',
      'Quick Pick 2 and 3 are disabled in Big Card Mode.'
    ],
    image: 'quick-pick.png'
  },

  player_printed_cards: {
    title: 'Printed Cards in the Game',
    body: [
      'Turn this on when some players have cards printed from this game (Print Cards in the full app) and you are using the app. It leaves their cards out of Quick Pick and the card list, so you can\'t get the same one.',
      'Printed players have 2 cards each, or 3 if the code starts with T, so the same number is picked for you. Tap 1, 2, 3 or ↺ to change that.',
      'Type the batch code from any printed card, for example <strong>K7M2-28</strong>. It is at the top, after the card number, and is the same on every card printed together. If more were printed later the number is higher: use the highest one.',
      'Two people using the app can still pick the same card, so the caller should still check for repeats.'
    ]
  },

  player_share_code: {
    title: 'Your Share Code',
    body: [
      'Your share code is a unique code that identifies your selected cards.',
      '<strong>Tap it to copy</strong>, then give it to your caller. They add it under Add player manually in Select Cards, so AutoCheck can watch your cards. You don\'t need it if the host dealt your cards.',
      'Alternatively, the caller can tap <strong>Scan their code</strong> there and scan your QR code.',
      'Your share code changes each time you pick different cards.'
    ],
    image: 'share-code-flow.png'
  },

  player_big_card_mode: {
    title: 'Big Card Mode',
    body: [
      'Locks you to a single large card displayed in <strong>landscape orientation</strong>, making numbers easier to read — ideal for players who prefer a larger view.',
      'Only 1 card can be selected in Big Card Mode. Quick Pick 2 and 3 are disabled.',
      'The screen switches to landscape automatically when you tap <strong>Confirm Cards</strong>.',
      'Enable this <strong>before</strong> selecting your card.'
    ],
    image: 'big-card.png'
  },

  player_advanced_selection: {
    title: 'Advanced Selection',
    body: [
      'Shows the full list of available cards so you can browse and pick manually.',
      'Cards are sorted by how many numbers they share with your current selection — cards with fewer shared numbers appear first.',
      'Cards with <strong>6 or more shared numbers</strong> are greyed out and cannot be selected.',
      'Cards with some overlap show an amber <strong>X shared</strong> label — you can still select these, but those numbers will be marked on multiple cards simultaneously when called.'
    ],
    image: 'Advanced-Selection.png'
  },

  player_confirm_selection: {
    title: 'Check Cards',
    body: [
      'Shows the cards you have picked, with the share code and QR code for the host to add you.',
      'Then tap <strong>Confirm Cards</strong> to start playing. After that you need a new game to change your cards.'
    ]
  },

  player_qr_code: {
    title: 'QR Code Button',
    body: [
      'Shows a fullscreen QR code containing your share code.',
      'Your caller can scan this directly using the camera button in the BingoNingo Caller app — no typing needed.',
      'The QR button is greyed out until you have confirmed your card selection.'
    ],
    image: 'QR-Code.png'
  },

  player_theme: {
    title: 'Card Theme',
    body: [
      'Lets you customise the look of your bingo cards.',
      'Choose from presets (Dark, Ocean Night, Forest, Gold Rush, Purple Haze) or set individual colours for the card background, number text, called number highlight, and card title.',
      'Tap <strong>Save theme</strong> to keep your chosen colours across sessions.'
    ],
    image: 'Card-Theme.png'
  },


  /* ============================================================
     PRINT CARDS (printCards.html)
     ============================================================ */

  print_card_layout: {
    title: 'Cards on Each Sheet',
    body: [
      'Pick how many cards go on a sheet. Fewer cards means bigger numbers.',
      'Cards come in groups: one group for each player, with no numbers in common. A group is stacked one card above the other, except on the 6 and 10 card sheets, where the two cards sit side by side. The share code at the top right of each card loads the whole group into the BingoNingo app.'
    ],
    list: [
      '<strong>2 extra large</strong>: the biggest numbers, one player per sheet',
      '<strong>4 large print</strong>: two players per sheet, for anyone who finds small numbers hard to read',
      '<strong>6, 10 or 12 cards</strong>: three, five or six players per sheet',
      '<strong>12 in threes</strong>: four players per sheet, with three cards each',
      '<strong>18 or 24 cards</strong>: nine or twelve players per sheet, best for big events'
    ],
	image: 'print-card-layout.png'
  },

  print_qr_cards: {
    title: 'QR Cards for Phones',
    body: [
      'One small card for each phone player, in place of showing them a code on your screen. Every game night you can use them again.',
      'Hand them out in any order. Players scan theirs with the phone\'s camera and get their bingo cards. You add each player with <strong>Select Cards</strong>, <strong>Scan their code</strong>, or scan one and tick the rest under <strong>Pick more QR cards</strong>.',
      'For the next game nobody scans again: players tap their own <strong>Game</strong> button and choose game 2.',
      'They come from the same batch as your last paper cards, so nobody gets the same card. Don\'t mix QR cards from two batches in one game.'
    ]
  },

  print_how_many: {
    title: 'How Many?',
    body: [
      '<strong>Players</strong>: type how many people are playing and the page works out the sheets. Each player gets one group of cards. The last sheet is always filled, so you have spare groups for late arrivals.',
      '<strong>Pages</strong>: choose the number of sheets yourself.'
    ]
  },

  print_batch: {
    title: 'Batch Codes',
    body: [
      'A batch code lets you print more cards another day without repeating any. It is at the bottom of every sheet, for example <strong>K7M2-28</strong>.',
      'Tap <strong>Continue a batch</strong> and type a code, or keep the one filled in: this device remembers the last batch it made.',
      'You can change the layout, style or paper in the middle of a batch, but not between pairs and threes. Codes for threes start with T.',
      'Each sheet has two codes:'
    ],
    list: [
      '<strong>New cards</strong>: carries on with cards that haven\'t been printed yet. It is also on every card, in case the sheet is cut up, and app players can type it in Player Cards so they don\'t get a printed card',
      '<strong>This sheet again</strong>: prints exactly the same sheet, for one that was spoiled'
    ],
	image: 'print-batch-code.png'
  },

  print_event: {
    title: 'Event Name',
    body: [
      'Prints a name at the top of every card, for example "Christmas Bingo". It is remembered for next time.',
      'Tap ✕ to clear it. With the box empty, no name is printed.',
      'Emoji and some letters can\'t be printed. The page tells you which ones.'
    ]
  },

  print_order: {
    title: 'Order',
    body: [
      'How the cards are arranged. Most people never need to change this.',
    ],
    list: [
      '<strong>Groups</strong>: each player\'s cards have no numbers in common and share one code. Batch codes only work with this order.',
      '<strong>Random</strong>: single cards in a random order, with no groups or share codes.',
      '<strong>Sequential</strong>: Card 1, Card 2 and so on. Choose which sheet to start at. Cards next to each other can share numbers.'
    ],
	image: 'print-card-order.png'
  },

  print_style: {
    title: 'Style',
    body: [
      'Changes the colours of the printed cards: Plain, Christmas, Easter, Neon, Halloween, Retro, Gold, Kids, Minimal or Casino.',
      '<strong>Shade empty squares</strong> makes the numbers stand out.',
      '<strong>Ink saver</strong> prints white cards with thin grey lines and no shading, whatever the style.',
      'The preview shows exactly what will print.'
    ],
	image: 'print-card-style.png'
  },

  print_cut_lines: {
    title: 'Cut Lines',
    body: [
      'Prints faint dashed lines with scissors between the groups. Cut along them and hand one group to each player.',
      'There is no line inside a group, so a player\'s cards stay together.'
    ]
  },

  print_duplex_qr: {
    title: 'QR Codes on the Back',
    body: [
      'Adds a back page to every sheet, for double-sided printing. The caller scans a code to add that player\'s cards to the game.',
      'The large code in a box adds the whole group. The small codes marked <strong>Card … only</strong> add just that card, and each one is behind its own card.',
      'Set <strong>Printer flips on</strong> to match the double-sided setting on your printer. Most printers use <strong>long edge</strong>. The back pages can look upside down in the PDF; that is correct. If the codes print upside down or behind the wrong cards, choose the other edge.',
      'Not sure? Print a test sheet first.'
    ]
  },

  print_test_sheet: {
    title: 'Test Sheet',
    body: [
      'Prints one sheet, front and back, so you can check the size, the colours and the double-sided setting before printing the rest.',
      'Don\'t hand it out: sheet 1 has the same cards. A test sheet doesn\'t use up any cards from the batch.'
    ]
  },

  print_download: {
    title: 'Save or Print',
    body: [
      'Makes a PDF for A4 or US Letter paper, for the number of players or pages you chose.',
      'On Android, the share sheet opens so you can print it, save it, email it or send it to another app.',
      'In a web browser, the PDF downloads.',
      'When printing, choose <strong>Actual size</strong> or 100% if your printer offers it.'
    ]
  },

  caller_customise_themes: {
    title: 'Customise Themes',
    body: [
      'Expand this section to edit individual colours for every element of the app\'s UI. Changes apply live so you can see them instantly.',
      'Tap any <strong>colour circle</strong> to open the colour picker for that element. Drag to choose a colour — the app updates behind it in real time. Press <strong>Cancel</strong> to revert or <strong>Apply</strong> to keep the change.',
      'Tap any <strong>label name</strong> to flash the affected elements on screen so you can identify what that variable controls before opening the picker.',
      'Use the <strong>Save</strong> button to store your current colours as a named theme — it will appear in the preset list above.',
      'Use <strong>Import/Export</strong> to back up your theme as a JSON file or share it between devices.'
    ]
  },

  caller_themes: {
    title: 'Themes',
    body: [
      'Changes the colours of the entire app. Tap the heading to open it.',
      'Choose from the built-in presets — tap any preset to apply it instantly and see the changes live.',
      'Tap <strong>Customise Theme</strong> to expand the colour editor. Tap any colour circle to open the colour picker — the app updates live behind it as you drag. Press <strong>Cancel</strong> to revert to the previous colour or <strong>Apply</strong> to keep it.',
      'Tap <strong>Save</strong> to store your current colours as a named theme. Saved themes appear in the preset list and can be deleted with the <strong>✕</strong> button next to them.',
      'Use <strong>Imp / Exp</strong> to export your current theme as JSON for backup or to share with others, or paste JSON to import a theme. Your last used theme is remembered between sessions.'
    ]
  },

  caller_near_win_text: {
    title: 'Near Win Text',
    body: [
      'Shows a live count of how many numbers away each loaded player card is from its next win.',
      'Updates automatically as each number is called. Appears above the <strong>Next Win</strong> label at the bottom of the screen.',
      'Only available when <strong>AutoCheck</strong> is on — the toggle is disabled otherwise.'
    ]
  },

  caller_tv_screen: {
    title: 'TV Screen',
    body: [
      'Shows a big bingo board on a TV for the whole room: the called numbers, the current ball with its call words, the last numbers, wins, "Eyes down" and the between-games screen. You keep calling on your phone as normal.',
      'Ways to connect (the ones your device supports are listed):'
    ],
    list: [
      '<strong>Do Not Disturb while on TV</strong> (recommended): stops notifications crackling the sound or popping up on the TV. It turns on when the board is on the TV and off again when you disconnect or leave Big Screen mode. The first time, Android opens a settings page: switch on access for BingoNingo, then come back. Your own Do Not Disturb is never turned off.',
      '<strong>HDMI / USB-C</strong>: plug the phone into the TV. Choose whether sound plays on the TV or the phone, and whether to ask first or always show the board.',
      '<strong>Chromecast / mirroring</strong>: in the Android app, <strong>Connect to a TV</strong> opens your phone\'s cast screen. Pick your TV, then come back and open Big Screen mode: a full-screen board on the phone itself, for Chromecast, Smart View or screen mirroring.',
      '<strong>Smart TV</strong>: open <strong>bingotv.thecrazycat.com</strong> in the TV\'s web browser and type the code it shows into the box. Sound plays on the phone. The TV reconnects by itself if the connection drops.',
      '<strong>What shows on the TV</strong>: a switch for each part of the board.',
      '<strong>Event details</strong>: the venue, the prize and a countdown between games. Venue and prize show your own text; left blank they show BingoNingo and "Everyone\'s a winner!".'
    ]
  },

  caller_keep_screen_on: {
    title: 'Keep Screen On',
    body: [
      'Prevents the device screen from dimming or locking while the caller app is open.',
      'Useful for long sessions where you don\'t want to keep waking the screen between calls.',
      'Your preference is saved automatically between sessions.'
    ]
  },

  caller_remove_ads: {
    title: 'Remove Ads',
    body: [
      'Removes all adverts from the app with a one-time purchase.',
      'Tap <strong>Remove Ads</strong> to begin the purchase through the Google Play Store. You will not be charged more than once for the same purchase.',
      'If you have already purchased on this account or a previous device, tap <strong>Restore</strong> to reinstate it without being charged again.',
      'Purchases are tied to your Google Play account and can be restored on any device signed in to the same account.'
    ]
  }

};
