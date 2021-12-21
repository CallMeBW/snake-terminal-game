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

module.exports = Terminal;