const { arrayIndexOf, arraysEqual } = require("./utils")

class Terminal {

  static CLEAR = '\x1bc';
  static GROUND = '⬛';
  static SNAKE = '🟫';
  static FOOD = '🟩';

  constructor(sizeTuple){
    this.width = sizeTuple[0]
    this.buffer = [];
    for (let i = 0; i < sizeTuple[1]; i++){
      this.buffer.push(Array(sizeTuple[0]* sizeTuple[1]).fill("_"))
    }
  }

  rowMajor(col, row, width){
    return width * row + col;
  }

  replaceStr(string, replacement, location, width) {
    const index = this.rowMajor(...location, width=width);
    return string.substr(0, index) + replacement + string.substr(index + replacement.length);
  }

  setBuffer(col, row,val){
    this.buffer[width * row + col] = val;
  }

  draw = (game, snake) => {
    const {
      size: gameSizeTuple,
      foodLocation
    } = game;
    const {
      timesEaten,
      body: snakeBodyArray
    } = snake;
    const image = [];
    for (let i = 0; i < gameSizeTuple[1]; i++){
      image.push(Array(gameSizeTuple[0]).fill(Terminal.GROUND));
    }
    if(foodLocation !== null){
      image[foodLocation[1]][foodLocation[0]] = Terminal.FOOD;
    }
    for (let bodyPart of snakeBodyArray){
      image[bodyPart[1]][bodyPart[0]] = Terminal.SNAKE;
    }
    process.stdout.write(Terminal.CLEAR);
    for (let lineArr of image){
      process.stdout.write(lineArr.join('')+'\n');
    }
    process.stdout.write(`Score: ${timesEaten-1}`)
  }
}

module.exports = Terminal;