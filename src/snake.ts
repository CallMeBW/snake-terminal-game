import { Direction, Location } from "./types";

const { arrayIndexOf } = require("./utils");

class Snake {
  static INITIAL_LENGTH = 5;
  length: number;
  body: Location[] = [[0, 0]];
  direction: Direction = [1, 0];

  constructor() {
    this.length = Snake.INITIAL_LENGTH;
  }

  getHeadPosition() {
    return this.body.at(-1);
  }

  move = () => {
    const head: Location = [...this.body.at(-1)];
    head[0] += this.direction[0];
    head[1] += this.direction[1];
    this.body.push(head);
  }

  didCollide = () => {
    const headInBodyIndex = arrayIndexOf(this.body, this.getHeadPosition())
    return headInBodyIndex >= 0 && headInBodyIndex <= this.body.length - 2 // last element is head
  }

  retract = (): Location | undefined => {
    if (this.body.length > this.length + 1) {
      return this.body.shift();
    }
  }
}

export default Snake;