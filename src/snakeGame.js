const Snake = require('./snake');
const Terminal = require('./terminal');
const { randomInt, arraysEqual } = require('./utils');


module.exports = class SnakeGame {
  static MOVE_INTERVAL_DURATION_MS = 700
  static FOOD_INTERVAL_DURATION_MS = 10 * 1000
  static INITIAL_FOOD_DELAY_MS = 3 * 1000

  constructor(){
    this.foodLocation = null
    this.size = [20, 15]
    this.terminal = new Terminal(this.size);
    this.snake = new Snake();
    this.nextDirection = this.snake.direction;
    this.moveIntervalFactor = 1.0
    this.moveInterval = this.updateMoveInterval();
    setTimeout(() => {
      this.replaceFood();
      this.foodInterval = setInterval(this.replaceFood, SnakeGame.FOOD_INTERVAL_DURATION_MS);
    }, SnakeGame.INITIAL_FOOD_DELAY_MS);
  }

  updateMoveInterval(){
    if (this.moveInterval){
      clearInterval(this.moveInterval);
    }
    this.moveInterval = setInterval(
      this.onMoveInterval,
      SnakeGame.MOVE_INTERVAL_DURATION_MS * this.moveIntervalFactor
    );
  }

  isNewDirectionAllowed = (newDir) => {
    const currentDir = this.snake.direction;
    const delta = [currentDir[0] - newDir[0], currentDir[1] - newDir[1]].map(Math.abs);
    return delta[0] < 2 && delta[1] < 2;
  }

  onSetDirectionDelta = (newDirection) => {
    if(this.isNewDirectionAllowed(newDirection)){
      this.nextDirection = newDirection;
    }
  }

  warp = () => {
    const pos = this.snake.getHeadPosition();
    const newPos = [
      pos[0] == this.size[0] ? 0 : pos[0] == -1 ? this.size[0]-1 : pos[0],
      pos[1] == this.size[1] ? 0 : pos[1] == -1 ? this.size[1]-1 : pos[1]
    ];
    this.snake.body[this.snake.body.length - 1] = newPos;
  }

  replaceFood = () => {
    if (this.foodLocation === null){
      this.foodLocation = [
        randomInt(0, this.size[0]-1),
        randomInt(1, this.size[1]-1)
      ];
    } else {
      this.foodLocation = null;
    }
  }

  onMoveInterval = () => {
    this.snake.direction = this.nextDirection;
    this.snake.move(); 
    this.warp();
    if(arraysEqual(this.foodLocation, this.snake.getHeadPosition())){
      this.snake.eat();
      this.foodLocation = null;
      this.moveIntervalFactor *= 0.98 // speed up movement
      this.moveInterval = this.updateMoveInterval();
    }
    this.snake.retract();
    if(this.snake.didCollide()){
      console.log("\n\n   Game Over!");
      process.exit(0);
    }
    this.terminal.clear();
    this.terminal.draw(this, this.snake);
  }
}