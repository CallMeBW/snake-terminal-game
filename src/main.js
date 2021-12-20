const readline = require('readline');
const SnakeGame = require("./snakeGame");
const termKit = require('terminal-kit');


const registerKeyEventListener = (nameToCallbackMap) => {
  readline.emitKeypressEvents(process.stdin);
  if (process.stdin.isTTY) {
    process.stdin.setRawMode(true);
  }
  process.stdin.on('keypress', (str, key) => {
    if (key.ctrl && key.name === 'c') {
      process.exit();
    }
    if (key.name in nameToCallbackMap) {
      nameToCallbackMap[key.name]()
    }
  });
}



const snakeGame = new SnakeGame()
registerKeyEventListener({
  up: () => snakeGame.onSetDirectionDelta([0, -1]),
  down: () => snakeGame.onSetDirectionDelta([0, 1]),
  left: () => snakeGame.onSetDirectionDelta([-1, 0]),
  right: () => snakeGame.onSetDirectionDelta([1, 0]),
});

// const term = termKit.terminal ;



// var buffer = new termKit.ScreenBuffer( { dst: term , width: 20 , height: 20 } ) ;
// term( 'The terminal size is %dx%d' , term.width , term.height ) ;

// term( '\n' ) ;