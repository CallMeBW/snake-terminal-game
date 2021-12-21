const readline = require('readline');
const SnakeGame = require("./snakeGame");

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

const main = () => {
  const snakeGame = new SnakeGame()
  registerKeyEventListener({
    up: () => snakeGame.onSetDirectionDelta([0, -1]),
    down: () => snakeGame.onSetDirectionDelta([0, 1]),
    left: () => snakeGame.onSetDirectionDelta([-1, 0]),
    right: () => snakeGame.onSetDirectionDelta([1, 0]),
  });
}

main();