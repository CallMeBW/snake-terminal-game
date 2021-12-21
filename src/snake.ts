const { arrayIndexOf } = require("./utils");

type location = number[]

class Snake {
  timesEaten: number
  body: location[]
  direction: location

  constructor() {
    this.timesEaten = 1;
    this.body = [[0, 0]];
    this.direction = [1, 0];
  }

  getHeadPosition() {
    return this.body.at(-1);
  }

  move = () => {
    const head = [...this.body.at(-1)];
    head[0] += this.direction[0];
    head[1] += this.direction[1];
    this.body.push(head);
  }

  didCollide = () => {
    const headInBodyIndex = arrayIndexOf(this.body, this.getHeadPosition())
    return headInBodyIndex >= 0 && headInBodyIndex <= this.body.length - 2 // last element is head
  }

  retract = () => {
    if (this.body.length > this.timesEaten + 1) {
      this.body.shift();
    }
  }

  eat = () => {
    this.timesEaten++;
  }
}

export default Snake;