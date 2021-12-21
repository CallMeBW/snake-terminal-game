import SnakeGame from './snakeGame'
import Snake from "./snake";

class Terminal {

  static CLEAR = '\x1bc';
  static SNAKE = ['🟪','🟫','🟫'];
  static GROUND = '⬛';
  static FOOD = '🟩';
  static SPLASH = `
      ________  _____  ___        __       __   ___  _______  
    /"       )(\"   \|"  \      /""\     |/"| /  ")/"     "| 
    (:   \___/ |.\\   \    |    /    \    (: |/   /(: ______) 
    \___  \   |: \.   \\  |   /' /\  \   |    __/  \/    |   
      __/  \\  |.  \    \. |  //  __'  \  (// _  \  // ___)_  
    /" \   :) |    \    \ | /   /  \\  \ |: | \  \(:      "| 
    (_______/   \___|\____\)(___/    \___)(__|  \__)\_______) 
  `

  showSplashScreen = () => {
    process.stdout.write(Terminal.CLEAR);
    process.stdout.write(`${Terminal.SPLASH}`);
  }

  draw = (game: SnakeGame, snake: Snake) => {
    const charRows: string[][] = [];
    for (let i = 0; i < game.size[1]; i++) {
      charRows.push(Array(game.size[0]).fill(Terminal.GROUND));
    }
    if (game.foodLocation !== null) {
      charRows[game.foodLocation[1]][game.foodLocation[0]] = Terminal.FOOD;
    }
    for (let i = snake.body.length-1, color = 0; i >= 0; i--, color++) {
      const bodyPart = snake.body[i]
      charRows[bodyPart[1]][bodyPart[0]] = Terminal.SNAKE[color%Terminal.SNAKE.length];
    }
    let output = 
      Terminal.CLEAR
      + charRows
          .map(charRow => charRow.join('') + '\n')
          .join('')
      + `Score: ${snake.timesEaten - 1}`;
    process.stdout.write(output);
  }
}

export default Terminal;