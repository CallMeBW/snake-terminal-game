import SnakeGame from './snakeGame'
import Snake from "./snake";

class Terminal {

  static CLEAR = '\x1bc';
  static GROUND = '⬛';
  static SNAKE = '🟫';
  static FOOD = '🟩';

  rowMajor(col, row, width){
    return width * row + col;
  }

  draw = (game: SnakeGame, snake: Snake) => {
    const image = [];
    for (let i = 0; i < game.size[1]; i++){
      image.push(Array(game.size[0]).fill(Terminal.GROUND));
    }
    if(game.foodLocation !== null){
      image[game.foodLocation[1]][game.foodLocation[0]] = Terminal.FOOD;
    }
    for (let bodyPart of snake.body){
      image[bodyPart[1]][bodyPart[0]] = Terminal.SNAKE;
    }
    let output = Terminal.CLEAR;
    for (let lineArr of image){
      output += lineArr.join('')+'\n';
    }
    output += `Score: ${snake.timesEaten-1}`;
    process.stdout.write(output);
  }
}

export default Terminal;