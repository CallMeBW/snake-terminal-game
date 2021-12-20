const { arrayIndexOf, arraysEqual } = require("./utils")

class Terminal {

  constructor(sizeTuple){
    this.width = sizeTuple[0]
    this.buffer = [];
    for (let i = 0; i < sizeTuple[1]; i++){
      this.buffer.push(Array(sizeTuple[0]* sizeTuple[1]).fill("_"))
    }
  }

  setBuffer(col, row,val){
    this.buffer[width * row + col] = val;
  }

  clear = () => {
    //process.stdout.write('\x1bc');
  }

  draw = (game, snake) => {
    const {
      size: gameSizeTuple,
      foodLocation
    } = game;
    const {
      timesEaten: score,
      body: snakeBodyArray
    } = snake;
    let lines = '\x1bc';
    for (let y = 0; y < gameSizeTuple[1]; y++) {
      for (let x = 0; x < gameSizeTuple[0]; x++) {
        const bodyIndex = arrayIndexOf(snakeBodyArray, [x, y]);
        const symbol = arraysEqual(foodLocation, [x, y]) ? '@' : bodyIndex == snakeBodyArray.length - 1 ? '*' : bodyIndex < 0 ? '_' : '#';
        lines += symbol
      }
      lines += '\n'
    }
    lines += `\n    Score: ${score}`
    process.stdout.write(lines);
  }
}

module.exports = Terminal;