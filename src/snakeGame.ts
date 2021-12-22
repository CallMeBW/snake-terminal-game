import Snake from './snake';
import Terminal from './terminal';
import { Location } from './types';
import { randomInt, arraysEqual, arrayIndexOf } from './utils';

class SnakeGame {
  static SPEED_UP_INTERVAL_MS = 8* 1000;
  static MOVE_INTERVAL_DURATION_MS = 700;
  static INITIAL_FOOD_DELAY_MS = 3 * 1000;
  static GAME_SIZE: [number, number] = [20, 10];
  static SPEED_UP_FACTOR = 0.9;
  static SPLASH_DURATION = 2000;

  foodLocation: Location;
  size: [number, number];
  terminal: any;
  snake: any;
  nextDirection: Location;
  currentMoveIntervalMS: number;
  moveIntervalTimer: NodeJS.Timer;


  constructor() {
    this.size = SnakeGame.GAME_SIZE;
    this.terminal = new Terminal();
    this.snake = new Snake();
    this.nextDirection = this.snake.direction;
    this.currentMoveIntervalMS = SnakeGame.MOVE_INTERVAL_DURATION_MS;
    this.terminal.showSplashScreen();
    setTimeout(this.start, SnakeGame.SPLASH_DURATION);
  }

  start = () => {
    this.updateMoveInterval();
    setTimeout(this.replaceFood, SnakeGame.INITIAL_FOOD_DELAY_MS)
    setInterval(this.updateMoveInterval, SnakeGame.SPEED_UP_INTERVAL_MS); 
  }

  updateMoveInterval = () => {
    if (this.moveIntervalTimer) {
      clearInterval(this.moveIntervalTimer);
    }
    this.currentMoveIntervalMS *= SnakeGame.SPEED_UP_FACTOR;
    this.moveIntervalTimer = setInterval(
      this.onMoveInterval,
      this.currentMoveIntervalMS
    );
  }

  isNewDirectionAllowed = (newDir: Location) => {
    const currentDir = this.snake.direction;
    const delta = [currentDir[0] - newDir[0], currentDir[1] - newDir[1]].map(Math.abs);
    return delta[0] < 2 && delta[1] < 2 && !arraysEqual(newDir, currentDir);
  }

  onSetDirectionDelta = (newDirection: Location) => {
    if (this.isNewDirectionAllowed(newDirection)) {
      this.nextDirection = newDirection;
    }
  }

  warp = () => {
    const pos = this.snake.getHeadPosition();
    const newPos = [
      pos[0] == this.size[0] ? 0 : pos[0] == -1 ? this.size[0] - 1 : pos[0],
      pos[1] == this.size[1] ? 0 : pos[1] == -1 ? this.size[1] - 1 : pos[1]
    ];
    this.snake.body[this.snake.body.length - 1] = newPos;
  }

  replaceFood = () => {
    let foodLocation: Location = [
      randomInt(0, this.size[0] - 1),
      randomInt(1, this.size[1] - 1)
    ];
    if (arrayIndexOf(this.snake.body, foodLocation) >= 0) {
      this.replaceFood();
      return;
    } else {
      this.foodLocation = foodLocation;
    }
  }

  onMoveInterval = () => {
    this.snake.direction = this.nextDirection;
    this.snake.move();
    this.warp();
    if (arraysEqual(this.foodLocation, this.snake.getHeadPosition())) {
      this.snake.length++;
      this.replaceFood();
    }
    this.snake.retract();
    if (this.snake.didCollide()) {
      console.log("\n\nGame Over!");
      process.exit(0);
    }
    this.terminal.draw(this, this.snake);
  }
}
export default SnakeGame;