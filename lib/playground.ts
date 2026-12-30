/**
 * The mini games. Madly is the ball.
 *
 * The page falls away and becomes the playground, and the line above the footer
 * becomes the floor. A game lasts one minute at most, and one mistake ends it.
 * Black and white: only the selected game and Madly have colour.
 *
 * Sizes inside the games are in units: the screen is at least 400 x 600 units.
 */

export type GameId = "juggle" | "bricks" | "jump";

interface Parts {
  page: HTMLElement; // the content that falls away
  stage: HTMLElement; // holds the canvas and the message
  canvas: HTMLCanvasElement;
  message: HTMLElement;
  logo: HTMLElement; // the link with Madly
  button: HTMLElement; // the arcade machine
  footer: HTMLElement;
  tabs: HTMLElement[]; // one per game, with data-game
  record: HTMLElement;
}

interface Game {
  hint: string;
  scoreAt: number; // height of the score, from 0 (top) to 1
  init(): void;
  rest(): [x: number, floor: number, radius: number]; // where Madly waits
  go(): void;
  press?(x: number, y: number, key: boolean): void;
  move?(x: number): void;
  step(h: number): void;
  draw(): void;
}

type Draw = (x: number, y: number, w: number, h: number) => void;
interface Figure {
  w: number;
  h: number;
  draw: Draw;
}

const LIMIT = 60; // seconds
const INK = "#1a1a1a";
const STORE = "madly-records";
const HASH = "#play";

const random = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const turn = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)); // shortest angle

export function createPlayground(parts: Parts): () => void {
  const { page, stage, canvas, message, logo, button, footer, tabs, record } = parts;
  const root = document.documentElement;
  const ctx = canvas.getContext("2d")!;
  const font = getComputedStyle(record).fontFamily;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tap = matchMedia("(pointer: coarse)").matches ? "Tap" : "Click";
  const listeners = new AbortController();
  const { signal } = listeners;

  const madly = new Image();
  madly.src =
    "data:image/svg+xml," +
    encodeURIComponent(
      logo
        .querySelector("svg")!
        .outerHTML.replace("<svg ", '<svg width="260" height="260" xmlns="http://www.w3.org/2000/svg" ')
    );

  // Screen, in units. F is the floor.
  let W = 400, H = 600, F = 596, unit = 1, dpr = 1, seenW = 0, seenH = 0;

  let id: GameId = "juggle";
  let state: "off" | "enter" | "ready" | "play" | "over" | "leave" = "off";
  let on = false;
  let clicked = false; // opened from the page, so "back" returns to it
  let score = 0, time = 0, pickedAt = 0, overAt = 0;
  let raf = 0, last = 0;
  let falls: Animation[] = [];
  let leaving = { x: 0, y: 0, r: 0, a: 0, at: 0 };
  const keys = new Set<string>();
  const ball = { x: 0, y: 0, vx: 0, vy: 0, r: 22, a: 0 };
  const home = { x: 0, y: 0, r: 22 }; // Madly's place in the logo

  let best: Partial<Record<GameId, number>> = {};
  try {
    best = JSON.parse(localStorage.getItem(STORE) || "{}") || {};
  } catch {}

  /* ---- Juggle: touch the ball before it lands ---- */

  let keyWait = 0;
  const juggle: Game = {
    hint: `${tap} the ball before it lands`,
    scoreAt: 0.34,
    init() {
      keyWait = 0;
    },
    rest: () => [W / 2, F, 44],
    go() {
      ball.vy = -Math.sqrt(1120 * H * 0.6);
      ball.vx = random(-60, 60);
    },
    press(x, y, key) {
      if (key) {
        // With the keyboard there is no aim, so pressing too early has a cost
        if (time < keyWait) return;
        if (ball.y < H * 0.55) {
          keyWait = time + 0.45;
          return;
        }
        x = ball.x + random(-14, 14);
        y = ball.y;
      }
      const missed = Math.hypot(x - ball.x, y - ball.y) > ball.r * 1.45;
      if (missed || ball.vy < 0 || ball.y < 0) return;
      ball.vy = -430 * Math.sqrt(1 + (1.2 * time) / LIMIT);
      ball.vx = clamp(ball.vx * 0.4 + ((ball.x - x) / ball.r) * 200, -280, 280);
      score++;
    },
    step(h) {
      ball.r = 44 - (18 * time) / LIMIT;
      ball.vy += 560 * (1 + (1.2 * time) / LIMIT) * h;
      ball.x += ball.vx * h;
      ball.y += ball.vy * h;
      ball.a += (ball.vx * h) / ball.r;
      if (ball.x < ball.r) {
        ball.x = ball.r;
        ball.vx = Math.abs(ball.vx);
      }
      if (ball.x > W - ball.r) {
        ball.x = W - ball.r;
        ball.vx = -Math.abs(ball.vx);
      }
      if (ball.y > F - ball.r && ball.vy > 0) {
        ball.y = F - ball.r;
        over();
      }
    },
    draw() {},
  };

  /* ---- Bricks: move the bar and break the wall ---- */

  const bar = { x: 0, w: 104 };
  let wall: { x: number; y: number; w: number; h: number; row: number }[] = [];
  const buildWall = () => {
    wall = [];
    const columns = Math.round((W - 24) / 64);
    const width = (W - 24) / columns;
    const top = home.y + 44 / unit;
    for (let row = 0; row < 5; row++)
      for (let i = 0; i < columns; i++)
        wall.push({ x: 12 + i * width + 3, y: top + row * 28, w: width - 6, h: 20, row });
  };
  const bricks: Game = {
    hint: "Move to break the wall",
    scoreAt: 0.54,
    init() {
      bar.x = W / 2;
      bar.w = W > 600 ? 150 : 104;
      buildWall();
    },
    rest: () => [bar.x, F - 34, 15],
    go() {
      const angle = random(-0.45, 0.45);
      ball.x = bar.x;
      ball.y = F - 34 - ball.r;
      ball.vx = Math.sin(angle);
      ball.vy = -Math.cos(angle);
    },
    move(x) {
      bar.x = clamp(x, bar.w / 2, W - bar.w / 2);
    },
    step(h) {
      const speed = (W > 600 ? 400 : 360) * (H / 600) + (230 * time) / LIMIT;
      const top = F - 34;
      if (keys.has("ArrowLeft")) bricks.move!(bar.x - 620 * h);
      if (keys.has("ArrowRight")) bricks.move!(bar.x + 620 * h);
      ball.x += ball.vx * speed * h;
      ball.y += ball.vy * speed * h;
      ball.a += (ball.vx * speed * h) / ball.r;
      if (ball.x < ball.r) ball.vx = Math.abs(ball.vx);
      if (ball.x > W - ball.r) ball.vx = -Math.abs(ball.vx);
      if (ball.y < ball.r) ball.vy = Math.abs(ball.vy);

      const onBar =
        ball.vy > 0 &&
        ball.y + ball.r >= top &&
        ball.y < top + 8 &&
        Math.abs(ball.x - bar.x) < bar.w / 2 + ball.r * 0.6;
      if (onBar) {
        const angle = clamp((ball.x - bar.x) / (bar.w / 2), -1, 1) * 1.05;
        ball.vx = Math.sin(angle);
        ball.vy = -Math.cos(angle);
      }

      for (const brick of wall) {
        const dx = ball.x - clamp(ball.x, brick.x, brick.x + brick.w);
        const dy = ball.y - clamp(ball.y, brick.y, brick.y + brick.h);
        if (dx * dx + dy * dy > ball.r * ball.r) continue;
        if (Math.abs(dx) > Math.abs(dy)) ball.vx = Math.sign(dx) * Math.abs(ball.vx);
        else ball.vy = dy ? Math.sign(dy) * Math.abs(ball.vy) : -ball.vy;
        wall.splice(wall.indexOf(brick), 1);
        score++;
        break;
      }
      if (!wall.length && ball.y > H * 0.55) buildWall();
      if (ball.y > F - ball.r) {
        ball.y = F - ball.r;
        over();
      }
    },
    draw() {
      ctx.lineWidth = 3;
      for (const { x, y, w, h, row } of wall) {
        // Before the game, the rows drop into place one by one
        const placed =
          state === "ready" && !calm
            ? clamp((performance.now() - pickedAt - (4 - row) * 60) / 240, 0, 1)
            : 1;
        const top = y - (1 - placed) * (y + 30);
        if (row % 2) ctx.strokeRect(x + 1.5, top + 1.5, w - 3, h - 3);
        else ctx.fillRect(x, top, w, h);
      }
      ctx.fillRect(bar.x - bar.w / 2, F - 34, bar.w, 12);
    },
  };

  /* ---- Jump: roll and jump over simple figures ---- */

  const block: Draw = (x, y, w, h) => ctx.fillRect(x, y, w, h);
  const figures: Figure[] = [
    {
      w: 42,
      h: 46,
      draw(x, y, w, h) {
        ctx.beginPath();
        ctx.moveTo(x, y + h);
        ctx.lineTo(x + w / 2, y);
        ctx.lineTo(x + w, y + h);
        ctx.fill();
      },
    },
    { w: 38, h: 38, draw: block },
    { w: 22, h: 58, draw: block },
    {
      w: 56,
      h: 28,
      draw(x, y, w, h) {
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h, w / 2, Math.PI, 0);
        ctx.fill();
      },
    },
    {
      w: 54,
      h: 40,
      draw(x, y, w, h) {
        ctx.fillRect(x, y + h / 2, w, h / 2);
        ctx.fillRect(x + w / 2, y, w / 2, h / 2);
      },
    },
  ];
  let obstacles: { x: number; figure: Figure; passed: boolean }[] = [];
  let gap = 0, wantsJump = -1, distance = 0;
  let previous: Figure | null = null;
  const jump: Game = {
    hint: `${tap} to jump`,
    scoreAt: 0.32,
    init() {
      obstacles = [];
      gap = 220;
      wantsJump = -1;
      distance = 0;
    },
    rest: () => [Math.max(76, W * 0.2), F, 26],
    go() {
      const [x, floor, r] = jump.rest();
      Object.assign(ball, { x, y: floor - r, r, vy: 0 });
    },
    press() {
      wantsJump = time;
    },
    step(h) {
      const speed = (200 + (205 * time) / LIMIT) * (W > 600 ? 1.5 : 1);
      distance += speed * h;
      ball.a += (speed * h) / ball.r;
      ball.vy += 1900 * h;
      ball.y += ball.vy * h;
      if (ball.y >= F - ball.r) {
        ball.y = F - ball.r;
        ball.vy = 0;
        // A press just before landing still counts
        if (wantsJump >= 0 && time - wantsJump < 0.13) {
          ball.vy = -725;
          wantsJump = -1;
        }
      }
      gap -= speed * h;
      if (gap <= 0) {
        const options = figures.filter((figure) => figure !== previous);
        previous = options[Math.floor(random(0, options.length))];
        obstacles.push({ x: W + 10, figure: previous, passed: false });
        gap = speed * random(1.15, 1.95);
      }
      for (const obstacle of obstacles) {
        const { w, h: height } = obstacle.figure;
        obstacle.x -= speed * h;
        const dx = ball.x - clamp(ball.x, obstacle.x + w * 0.14, obstacle.x + w * 0.86);
        const dy = ball.y - clamp(ball.y, F - height * 0.88, F);
        const reach = ball.r * 0.84;
        if (dx * dx + dy * dy < reach * reach) return over();
        if (!obstacle.passed && obstacle.x + w < ball.x - ball.r) {
          obstacle.passed = true;
          score++;
        }
      }
      if (obstacles[0]?.x < -90) obstacles.shift();
    },
    draw() {
      for (const { x, figure } of obstacles)
        figure.draw(x, F - figure.h, figure.w, figure.h);
    },
  };

  const games: Record<GameId, Game> = { juggle, bricks, jump };

  /* ---- The rounds ---- */

  function say(text: string, small: string, spoken = "") {
    const line = (tag: string, content: string, className = "") =>
      Object.assign(document.createElement(tag), { textContent: content, className });
    message.style.top = `${(games[id].scoreAt * H + 86) * unit}px`;
    message.replaceChildren(line("i", spoken, "sr"), line("b", text), line("span", small));
  }

  const showRecord = () => {
    record.textContent = `Record ${best[id] || 0}`;
  };

  function pick(next: GameId) {
    const inside = state !== "enter";
    id = next;
    tabs.forEach((tab) =>
      tab.setAttribute("aria-pressed", String(tab.dataset.game === id))
    );
    state = "ready";
    score = time = 0;
    keys.clear();
    games[id].init();
    pickedAt = performance.now();
    if (inside) ball.vy = -430;
    ball.vx = 0;
    say(games[id].hint, `${tap} to start`);
    message.classList.toggle("late", !inside); // wait until the page has fallen
    showRecord();
    if (calm) settle(9);
  }

  function start() {
    if (state === "over") games[id].init();
    score = time = 0;
    const [, floor, r] = games[id].rest();
    ball.r = r;
    ball.y = Math.min(ball.y, floor - r);
    state = "play";
    message.replaceChildren();
    message.classList.remove("late");
    games[id].go();
  }

  function over(finished = false) {
    state = "over";
    overAt = performance.now();
    const isRecord = score > (best[id] || 0);
    if (isRecord) {
      best[id] = score;
      try {
        localStorage.setItem(STORE, JSON.stringify(best));
      } catch {}
    }
    const text = isRecord ? "New record!" : finished ? "Time's up!" : "Game over";
    say(text, `${tap} to play again`, `Score ${score}. `);
    showRecord();
  }

  function press(x: number, y: number, key = false) {
    if (state === "play") return games[id].press?.(x, y, key);
    if (state === "ready") return start();
    if (state === "over" && performance.now() - overAt > 450) start();
  }

  /** Madly drops or hops to the place where the game starts. */
  function settle(seconds: number) {
    const steps = Math.ceil(seconds * 240);
    const h = seconds / steps;
    for (let i = 0; i < steps; i++) {
      const [x, floor, r] = games[id].rest();
      const dx = (x - ball.x) * Math.min(1, h * 7);
      ball.r += (r - ball.r) * Math.min(1, h * 8);
      ball.x += dx;
      ball.a = turn(ball.a) * (1 - h * 3) + dx / ball.r;
      ball.vy += 1900 * h;
      ball.y += ball.vy * h;
      if (ball.y >= floor - ball.r && ball.vy > 0) {
        ball.y = floor - ball.r;
        ball.vy = ball.vy > 150 ? -ball.vy * 0.42 : 0;
      }
    }
  }

  function advance(seconds: number) {
    const steps = Math.ceil(seconds * 240);
    for (let i = 0; i < steps && state === "play"; i++) {
      time += seconds / steps;
      games[id].step(seconds / steps);
      if (state === "play" && time >= LIMIT) over(true);
    }
  }

  function draw() {
    ctx.setTransform(unit * dpr, 0, 0, unit * dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = ctx.strokeStyle = INK;
    if (state !== "leave") {
      if (state !== "ready") {
        ctx.globalAlpha = state === "over" ? 1 : 0.1;
        ctx.font = `700 150px ${font}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(score), W / 2, H * games[id].scoreAt);
        ctx.globalAlpha = 1;
        ctx.fillRect(0, 0, W * (1 - time / LIMIT), 6 / unit); // time left
      }
      games[id].draw();
      ctx.fillRect(0, F, W, H - F);
      if (id === "jump") {
        // Small breaks in the floor show the movement
        ctx.fillStyle = "#fff";
        for (let x = -(distance % 130); x < W; x += 130) ctx.fillRect(x + 60, F, 16, H - F);
      }
    }
    ctx.save();
    ctx.translate(ball.x, ball.y);
    ctx.rotate(ball.a);
    ctx.drawImage(madly, -ball.r, -ball.r, ball.r * 2, ball.r * 2);
    ctx.restore();
  }

  function flyHome() {
    const t = Math.min(1, (performance.now() - leaving.at) / 420);
    const k = 1 - (1 - t) ** 3;
    ball.x = leaving.x + (home.x - leaving.x) * k;
    ball.y = leaving.y + (home.y - leaving.y) * k - Math.sin(k * Math.PI) * 30;
    ball.r = leaving.r + (home.r - leaving.r) * k;
    ball.a = leaving.a * (1 - k);
    return t === 1;
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const seconds = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (seconds <= 0) return;
    if (state === "play") advance(seconds);
    else if (state === "ready") settle(seconds);
    else if (state === "leave" && flyHome()) return finish();
    draw();
  }

  /* ---- In and out: the page falls behind the floor, and comes back up ---- */

  function resize() {
    seenW = innerWidth;
    seenH = innerHeight;
    const bottom = footer.offsetHeight;
    const height = innerHeight - bottom;
    stage.style.bottom = `${bottom}px`;
    unit = Math.min(innerWidth / 400, height / 600, 1.7);
    dpr = devicePixelRatio || 1;
    W = innerWidth / unit;
    H = height / unit;
    F = H - 4;
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(height * dpr);
    const box = logo.getBoundingClientRect();
    home.x = (box.left + box.width / 2) / unit;
    home.y = (box.top + box.height / 2) / unit;
    home.r = box.width / 2 / unit;
  }

  const visible = () =>
    [...page.querySelectorAll<HTMLElement>(".intro > *, .picker, .rows > li, .part, .social")]
      .map((element) => ({ element, box: element.getBoundingClientRect() }))
      .filter(({ box }) => box.height > 0 && box.bottom > 0 && box.top < innerHeight);

  /**
   * Not with "visibility": the lines of the page inherit it, and Chrome sometimes
   * keeps the old value while they move, so the title stayed hidden after a game.
   */
  function show(yes: boolean) {
    page.style.opacity = yes ? "" : "0";
    page.inert = !yes;
  }

  function stopFalls() {
    falls.forEach((fall) => fall.cancel());
    falls = [];
  }

  function labels(playing: boolean) {
    button.setAttribute("aria-label", playing ? "Back to the page" : "Play a mini game");
    button.title = playing ? "Back" : "Play";
    logo.setAttribute("aria-label", playing ? "Back to the page" : "Home");
  }

  function open() {
    if (on) return;
    on = true;
    stopFalls();
    scrollTo(0, 0);
    root.classList.add("playing");
    stage.hidden = false;
    resize();
    labels(true);
    Object.assign(ball, home, { vx: 0, vy: 0, a: 0 });
    state = "enter";
    pick(id);

    const hide = () => {
      if (!on) return;
      show(false);
      stopFalls();
    };
    if (!clicked || calm) hide();
    else {
      falls = visible().map(({ element, box }) =>
        element.animate(
          [
            { transform: "none" },
            {
              transform: `translateY(${innerHeight - box.top + 60}px) rotate(${random(-12, 12)}deg)`,
            },
          ],
          {
            duration: random(430, 600),
            delay: Math.max(0, 1 - box.top / innerHeight) * 240, // the lowest falls first
            easing: "cubic-bezier(.5,0,.95,.5)",
            fill: "forwards",
          }
        )
      );
      Promise.all(falls.map((fall) => fall.finished)).then(hide, () => {});
    }
    stage.focus({ preventScroll: true });
    last = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  }

  function finish() {
    state = "off";
    cancelAnimationFrame(raf);
    stage.hidden = true;
    root.classList.remove("playing");
  }

  function close(instant = calm) {
    if (!on) return;
    on = clicked = false;
    message.replaceChildren();
    stopFalls();
    show(true);
    labels(false);
    if (instant) return finish();
    falls = visible().map(({ element, box }, i) =>
      element.animate(
        [{ transform: `translateY(${innerHeight - box.top + 40}px)` }, { transform: "none" }],
        {
          duration: 460,
          delay: i * 25,
          easing: "cubic-bezier(.15,.8,.3,1)",
          fill: "backwards",
        }
      )
    );
    state = "leave";
    leaving = { ...ball, a: turn(ball.a), at: performance.now() };
    button.focus({ preventScroll: true });
  }

  /** The playground has its own address, so the back button leaves it. */
  function follow() {
    if (location.hash === HASH) open();
    else close();
  }

  function leave() {
    if (clicked) return history.back();
    history.replaceState(null, "", location.pathname);
    close();
  }

  /* ---- Mouse, finger, and keyboard ---- */

  const at = (e: PointerEvent): [number, number] => [e.clientX / unit, e.clientY / unit];

  button.addEventListener(
    "click",
    () => {
      if (on) return leave();
      if (state === "leave") finish();
      clicked = true;
      scrollTo(0, 0);
      history.pushState(null, "", HASH);
      open();
    },
    { signal }
  );
  logo.addEventListener(
    "click",
    (e) => {
      if (!on) return;
      e.preventDefault();
      leave();
    },
    { signal }
  );
  tabs.forEach((tab) =>
    tab.addEventListener(
      "click",
      () => {
        pick(tab.dataset.game as GameId);
        stage.focus({ preventScroll: true });
      },
      { signal }
    )
  );
  stage.addEventListener(
    "pointerdown",
    (e) => {
      e.preventDefault();
      stage.focus({ preventScroll: true });
      const [x, y] = at(e);
      games[id].move?.(x);
      press(x, y);
    },
    { signal }
  );
  addEventListener(
    "pointermove",
    (e) => {
      if (on && state !== "over") games[id].move?.(at(e)[0]);
    },
    { signal }
  );
  stage.addEventListener(
    "keydown",
    (e) => {
      if ([" ", "Enter", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        if (!e.repeat) press(0, 0, true);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        keys.add(e.key);
      }
    },
    { signal }
  );
  addEventListener("keydown", (e) => on && e.key === "Escape" && leave(), { signal });
  addEventListener("keyup", (e) => keys.delete(e.key), { signal });
  addEventListener("blur", () => keys.clear(), { signal });
  addEventListener("popstate", follow, { signal });
  addEventListener(
    "resize",
    () => {
      if (!on) return;
      // Phones resize a little when their bars hide: that doesn't stop a game
      const turned = innerWidth !== seenW || Math.abs(innerHeight - seenH) > 120;
      resize();
      if (turned) pick(id);
    },
    { signal }
  );

  follow(); // opened directly with #play

  return () => {
    listeners.abort();
    close(true);
    if (state === "leave") finish();
    stopFalls();
  };
}
