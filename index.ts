const CANVAS_SIDE = 800
const POINT_COLOR = "#000000"
const BACKGROUND_COLOR = "lightblue"
const POINT_RADIUS = 2
const SCREEN_DISTANCE = 2
const FPS = 60


const dt: number = 1000 / FPS;
let v: number = 2 / 1000;
let w: number = 2 * Math.PI / 1000;

class Point2D {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

class Point3D {
  x: number;
  y: number;
  z: number;

  constructor(x: number, y: number, z: number) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  update(velocity: number) {
    this.z += velocity * dt;
  }

  rotate(angle: number) { //Angle in radians
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    let newX = this.x * c - this.z * s;
    let newZ = this.z * c + this.x * s;
    this.x = newX;
    this.z = newZ;
  }
}

let canvas = document.getElementById("game")! as HTMLCanvasElement;


canvas.width = CANVAS_SIDE
canvas.height = CANVAS_SIDE
const ctx = canvas.getContext("2d")!;
console.log("Ctx Data")
console.log(canvas.width)
console.log(canvas.height)
console.log(ctx);

function clear() {
  ctx.fillStyle = BACKGROUND_COLOR
  ctx.beginPath()
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}

function drawScreenPoint(p: Point2D) {
  ctx.beginPath()
  ctx.fillStyle = POINT_COLOR
  ctx.arc(p.x, p.y, POINT_RADIUS, 0, 2 * Math.PI)
  ctx.fill()
}

function drawEdge(p1: Point2D, p2: Point2D) {
  ctx.fillStyle = POINT_COLOR
  ctx.beginPath()
  ctx.moveTo(p1.x, p1.y)
  ctx.lineTo(p2.x, p2.y)
  ctx.stroke()
}

const verts: Point3D[] = [
  new Point3D(-0.5, -0.5, -0.5),
  new Point3D(0.5, -0.5, -0.5),
  new Point3D(0.5, 0.5, -0.5),
  new Point3D(0.5, 0.5, 0.5),
  new Point3D(-0.5, 0.5, 0.5),
  new Point3D(-0.5, -0.5, 0.5),
  new Point3D(0.5, -0.5, 0.5),
  new Point3D(-0.5, 0.5, -0.5),
]

const edges: number[][] = [
  [0, 1], [0, 7], [0, 5], [1, 2], [1, 6], [2, 7], [2, 3], [3, 4], [3, 6], [4, 5], [4, 7], [5, 6]
]


function convertScreen(p: Point2D): Point2D {
  let screenX = (p.x + 1) * (canvas.width / 2);
  let screenY = (-p.y + 1) * canvas.height / 2;
  return new Point2D(screenX, screenY);
}

function project(p: Point3D): Point2D {
  return new Point2D(p.x / (SCREEN_DISTANCE + p.z), p.y / (SCREEN_DISTANCE + p.z));
}


function frame() {
  clear()
  for (const edge of edges) {
    let p1 = convertScreen(project(verts[edge[0]]))
    let p2 = convertScreen(project(verts[edge[1]]))
    drawEdge(p1, p2)
  }
  for (const vert of verts) {
    vert.rotate(w * dt)
  }
  setTimeout(frame, dt)
}

setTimeout(frame, dt)


