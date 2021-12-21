const Snake = require('./snake');
const Terminal = require('./terminal');
const { randomInt, arraysEqual, arrayIndexOf } = require('./utils');


module.exports = class SnakeGame {
  static MOVE_INTERVAL_DURATION_MS = 300;
  static FOOD_INTERVAL_DURATION_MS = 10 * 1000;
  static INITIAL_FOOD_DELAY_MS = 3 * 1000;
  static GAME_SIZE = [10, 10];
  static SPEED_UP_FACTOR = 0.9;

  constructor(){
    this.foodLocation = null;
    this.size = SnakeGame.GAME_SIZE;
    this.terminal = new Terminal(this.size);
    this.snake = new Snake();
    this.nextDirection = this.snake.direction;
    this.currentMoveIntervalMS = SnakeGame.MOVE_INTERVAL_DURATION_MS;
    this.updateMoveInterval();
    setTimeout(() => {
      this.replaceFood();
      //this.startFoodTimeout();
    }, SnakeGame.INITIAL_FOOD_DELAY_MS);
  }

  startFoodTimeout() {
    let delay;
    if(this.foodLocation === null){
      delay = randomInt(4,11)
    } else {
      delay = randomInt(8,15);
    }
    setTimeout(this.replaceFood, delay * 1000);
  }

  updateMoveInterval(){
    if (this.moveIntervalID){
      clearInterval(this.moveIntervalID);
    }
    this.currentMoveIntervalMS *= SnakeGame.SPEED_UP_FACTOR;
    this.moveIntervalID = setInterval(
      this.onMoveInterval,
      this.currentMoveIntervalMS
    );
  }

  isNewDirectionAllowed = (newDir) => {
    const currentDir = this.snake.direction;
    const delta = [currentDir[0] - newDir[0], currentDir[1] - newDir[1]].map(Math.abs);
    return delta[0] < 2 && delta[1] < 2 && !arraysEqual(newDir, currentDir);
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
      let foodLocation = [
        randomInt(0, this.size[0]-1),
        randomInt(1, this.size[1]-1)
      ];
      if (arrayIndexOf(this.snake.body, foodLocation) >= 0){
        this.replaceFood();
        return;
      } else {
        this.foodLocation = foodLocation;
      }
    } else {
      this.foodLocation = null;
    }
    this.startFoodTimeout();
  }

  onMoveInterval = () => {
    this.snake.direction = this.nextDirection;
    this.snake.move(); 
    this.warp();
    if(arraysEqual(this.foodLocation, this.snake.getHeadPosition())){
      this.snake.eat();
      this.foodLocation = null;
      this.updateMoveInterval();
    }
    this.snake.retract();
    if(this.snake.didCollide()){
      console.log("\n\nGame Over!");
      process.exit(0);
    }
    this.terminal.draw(this, this.snake);
  }
}