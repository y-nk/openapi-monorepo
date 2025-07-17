const colors = ['green', 'yellow', 'blue', 'cyan', 'magenta']

export function randomColor() {
  return colors.splice((Math.random() * colors.length) | 0, 1).toString() || 'white'
}
