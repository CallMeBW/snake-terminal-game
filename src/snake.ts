const { arrayIndexOf } = require("./utils");

type Direction = number[]
type Location = number[];

class Snake {
  timesEaten = 1;
  body: Location[] = [[0, 0]];
  direction: Direction = [1, 0];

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
}

export default Snake;