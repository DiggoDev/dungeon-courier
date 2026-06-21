import { Application, Assets, Sprite, Ticker } from "pixi.js";

export async function startGame() {
    // Create a new application
  const app = new Application();

  // Initialize the application
  await app.init({ background: "#1099bb", resizeTo: window });

  // Append the application canvas to the document body
  document.getElementById("pixi-container")!.appendChild(app.canvas);

  const bunny = await createBunny(app);

  // Add the bunny to the stage
  app.stage.addChild(bunny);

  // Listen for animate update
  app.ticker.add(gameLoop(bunny));
}

function gameLoop(bunny: Sprite) {
  // Just for fun, let's rotate mr rabbit a little.
  // * Delta is 1 if running at 100% performance *
  // * Creates frame-independent transformation *
  bunny.rotation += 0.1;
  return (time: Ticker) => {
    // Just for fun, let's rotate mr rabbit a little.
    // * Delta is 1 if running at 100% performance *
    // * Creates frame-independent transformation *
    bunny.rotation += 0.1 * time.deltaTime;
  }
}

async function createBunny(app: Application) {
    // Load the bunny texture
  const texture = await Assets.load("/assets/bunny.png");

  // Create a bunny Sprite
  const bunny = new Sprite(texture);

  // Center the sprite's anchor point
  bunny.anchor.set(0.5);

  // Move the sprite to the center of the screen
  bunny.position.set(app.screen.width / 2, app.screen.height / 2);
  return bunny;
}