"use strict";

// Draw on an integer grid. The browser scales the finished sprites as pixels.
(() => {
  const css = getComputedStyle(document.documentElement);
  const color = name => css.getPropertyValue("--" + name).trim();
  const [ink, blue, steel, silver, cream, peach, gold, orange, amber, scarlet, red, burgundy, pink, brown, grain, wood, teal, mint] =
    ["ink", "blue", "steel", "silver", "cream", "peach", "gold", "orange", "amber", "scarlet", "red", "burgundy", "pink", "brown", "grain", "wood", "teal", "mint"]
      .map(color);
  let ctx;
  function surface(id) {
    ctx = document.getElementById(id).getContext("2d");
    ctx.imageSmoothingEnabled = false;
  }
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function line(x, y, endX, endY, color) {
    const count = Math.max(Math.abs(endX - x), Math.abs(endY - y), 1);
    for (let i = 0; i <= count; i++) {
      rect(Math.round(x + (endX - x) * i / count), Math.round(y + (endY - y) * i / count), 1, 1, color);
    }
  }
  function circle(x, y, radius, color) {
    for (let i = -radius; i <= radius; i++) {
      const half = Math.floor(Math.sqrt((radius + 0.5) ** 2 - i * i));
      rect(x - half, y + i, 1 + half * 2, 1, color);
    }
  }
  function bevel(x, y, w, h, color, edge = 2) {
    rect(x + edge, y, w - 2 * edge, h, color);
    rect(x, y + edge, w, h - 2 * edge, color);
  }
  // Each number is a column of pixels, starting with the top bit at 1.
  // Bitmap legends keep the small keys crisp even on a scaled canvas.
  const legends = {
    A: [126,9,9,9,126], B: [127,73,73,73,54], C: [62,65,65,65,34],
    D: [127,65,65,34,28], E: [127,73,73,73,65], F: [127,9,9,9,1],
    G: [62,65,73,73,122], H: [127,8,8,8,127], I: [65,65,127,65,65],
    J: [32,64,65,63,1], K: [127,8,20,34,65], L: [127,64,64,64,64],
    M: [127,2,12,2,127], N: [127,4,8,16,127], O: [62,65,65,65,62],
    P: [127,9,9,9,6], Q: [62,65,81,33,94], R: [127,9,25,41,70],
    S: [38,73,73,73,50], T: [1,1,127,1,1], U: [63,64,64,64,63],
    V: [31,32,64,32,31], W: [63,64,56,64,63], X: [99,20,8,20,99],
    Y: [3,4,120,4,3], Z: [97,81,73,69,67],
    0: [62,81,73,69,62], 1: [64,66,127,64,64], 2: [66,97,81,73,70],
    3: [34,65,73,73,54], 4: [24,20,18,127,16], 5: [39,69,69,69,57],
    6: [62,73,73,73,50], 7: [1,1,113,9,7], 8: [54,73,73,73,54],
    9: [38,73,73,73,62], "-": [8,8,8,8,8], "=": [20,20,20,20,20],
    ",": [0,64,48,0,0], ".": [0,96,96,0,0]
  };
  function bitmap(columns, x, y, color) {
    columns.forEach((bits, column) => {
      for (let row = 0; row < 7; row++) {
        if (bits & (1 << row)) rect(x + column, y + row, 1, 1, color);
      }
    });
  }

  function logo() {
    surface("logo");
    // Seven pixels across each letter, with the same light catching every edge.
    const glyphs = {
      L: ["##.....","##.....","##.....","##.....","##.....","##.....","##.....","#######","#######"],
      O: [".#####.","#######","##...##","##...##","##...##","##...##","##...##","#######",".#####."],
      S: [".######","#######","##.....","#####..",".#####.","....###",".....##","#######","######."],
      E: ["#######","#######","##.....","######.","######.","##.....","##.....","#######","#######"],
      N: ["##...##","###..##","###..##","####.##","##.####","##..###","##..###","##...##","##...##"],
      D: ["#####..","######.","##..###","##...##","##...##","##...##","##..###","######.","#####.."]
    };
    const title = ctx.canvas.textContent.toUpperCase();
    let x = 23;
    for (const letter of title) {
      if (letter === " ") { x += 4; continue; }
      glyphs[letter].forEach((row, y) => {
        for (let i = 0; i < row.length; i++) {
          if (row[i] !== "#") continue;
          // Keep the orange shadow below the letters so small gaps stay open.
          if (y >= 7) rect(x + i, 3 + y, 1, 2, orange);
          rect(x + i, 2 + y, 1, 1, y < 4 ? cream : gold);
        }
      });
      x += 8;
    }
    // The fish pendant and a flash of pink light.
    for (let x = 0; x < 19; x++) {
      const rise = Math.round(4 * Math.sin(x * Math.PI / 14));
      rect(1 + x, 7 - rise, 1, 2, pink);
      rect(1 + x, 7 + rise, 1, 2, pink);
    }
    rect(5, 7, 2, 2, cream);
    rect(15, 0, 1, 7, cream);
    rect(12, 3, 7, 1, cream);
    rect(14, 2, 3, 3, cream);
  }

  function desktop() {
    const oakGrain = color("oak-grain");
    const highlight = color("manila");
    const tile = document.createElement("canvas");
    tile.width = 384;
    tile.height = 196;
    ctx = tile.getContext("2d");
    rect(0, 0, tile.width, tile.height, color("oak"));
    // Repeat a few stepped grain patterns along each plank.
    for (let row = 0; row < 5; row++) {
      const y = row * 40;
      rect(0, y, 384, 2, oakGrain);
      rect(0, y + 2, 384, 1, highlight);
      for (let x = -row * 31; x < 384; x += 131) {
        rect(x + 3, y + 6, 24, 1, oakGrain);
        rect(x + 29, y + 6, 4, 1, oakGrain);
        rect(x + 9, y + 8, 10, 1, highlight);
        line(x + 49, y + 12, x + 78, y + 10, oakGrain);
        rect(x + 79, y + 10, 32, 1, oakGrain);
        rect(x + 92, y + 14, 8, 1, highlight);
        rect(x + 119, y + 18, 26, 1, oakGrain);
        rect(x + 114, y + 18, 3, 1, oakGrain);
        line(x + 21, y + 26, x + 42, y + 24, oakGrain);
        line(x + 42, y + 24, x + 62, y + 26, oakGrain);
        rect(x + 63, y + 26, 15, 1, oakGrain);
        rect(x + 36, y + 27, 12, 1, highlight);
        rect(x + 87, y + 32, 32, 1, oakGrain);
        rect(x + 85, y + 34, 13, 1, highlight);
        rect(x + 5, y + 35, 8, 1, oakGrain);
      }
    }
    document.querySelector(".desk").style.setProperty("--surface", 'url(' + tile.toDataURL() + ')');
  }

  function mug() {
    surface("coffee");
    circle(30, 34, 27, brown);
    // From above, only the flat top of the handle is visible.
    bevel(50, 27, 20, 11, brown, 1);
    bevel(49, 22, 20, 11, ink, 1);
    rect(51, 24, 16, 7, burgundy);
    rect(51, 24, 15, 4, red);
    rect(55, 24, 9, 1, scarlet);

    // Keep the rim and the coffee concentric. Only the shadows fall off-center.
    circle(27, 29, 26, ink);
    circle(27, 27, 26, ink);
    circle(27, 27, 24, red);
    circle(27, 28, 23, burgundy);
    rect(17, 5, 4, 1, scarlet);
    line(10, 11, 14, 7, scarlet);
    rect(11, 10, 2, 1, cream);
    circle(27, 27, 20, cream);
    circle(27, 28, 19, peach);
    circle(27, 27, 18, ink);
    circle(27, 27, 17, grain);
    circle(27, 26, 16, brown);
    circle(26, 25, 14, ink);
    rect(16, 17, 3, 1, peach); rect(15, 18, 2, 2, peach);
    rect(12, 22, 2, 3, grain); rect(19, 15, 3, 1, grain);
    rect(34, 37, 3, 1, wood); rect(37, 35, 2, 2, wood);
    for (const [x,y] of [[12,28],[16,21],[21,17],[23,16],[38,33],[36,32],[39,31]]) rect(x,y,1,1,peach);
  }

  function tools() {
    surface("beam");
    for (let n = 0; n < 3; n++) {
      for (let d = -n; d <= n; d++) {
        line(3 + d, 29, 25 + d, 7, [cream,pink,red][2 - n]);
      }
    }
    const sparkle = (x, y, r, c) => {
      for (let i = -r; i <= r; i++) {
        const w = Math.ceil((r - Math.abs(i)) ** 3 / (r*r));
        rect(x - w, y + i, 1 + 2*w, 1, c);
      }
    };
    sparkle(24,10,10,red);
    sparkle(24,10,9,pink);
    sparkle(24,10,6,cream);
    sparkle(8,11,3,cream);
    sparkle(24,24,4,pink);
    sparkle(15,28,2,gold);
    surface("bottle");
    bevel(7,4,20,28,ink);
    rect(9,6,16,24,amber);
    rect(9,7,14,22,color("honey"));
    rect(10,8,3,20,color("highlighter")); rect(11,9,1,3,cream);
    rect(6,1,22,7,ink); rect(7,2,20,4,cream);
    for (let i=8;i<27;i+=3) rect(i,3,1,4,silver);
    rect(9,14,16,11,peach); rect(10,14,13,11,cream);
    bitmap(legends.R, 11, 16, red);
    bitmap([68,40,16,40,68], 17, 16, red);
    for (const [x,y] of [[24,28],[19,32]]) {
      bevel(x-1,y-2,10,5,ink,1); rect(x,y-1,8,3,cream); rect(x,y-1,4,3,teal);
    }
    surface("can");
    rect(12,0,11,7,ink);rect(13,1,9,5,scarlet);rect(19,2,3,2,red);
    bevel(8,4,20,29,ink);rect(9,6,18,25,steel);
    rect(11,5,13,3,cream); rect(10,9,16,20,blue);
    rect(11,9,12,20,teal);rect(12,9,2,20,mint);
    rect(9,14,18,10,gold);rect(9,15,18,8,red);
    bitmap([31,16,31,0,31,21,10,0,17,31,17,0,31,4,27], 11, 16, cream); // UBIK
    rect(10,30,14,1,cream);
  }

  function machine() {
    surface("machine");
    // Return lever, knobs, platen, paper guides and ribbon.
    rect(1,2,27,6,ink); rect(2,3,25,2,silver);
    for (let i=0;i<9;i++) {
      rect(28 + i,3 + i,6,6,ink);
      rect(27 + i,3 + i,4,2,silver);
    }
    rect(8,14,240,5,ink);rect(9,15,238,2,silver);
    for (const x of [2,242]) {
      bevel(x,8,12,16,ink);
      rect(x+2,10,8,11,steel);
      rect(x+2,11,8,2,silver);
      for (let n=0;n<3;n++) rect(x+3+n*3,10,1,12,ink);
    }
    bevel(19,6,218,20,ink);
    rect(22,8,212,5,steel);
    rect(24,9,208,1,silver);
    rect(30,8,196,15,peach);
    rect(30,8,196,5,cream);
    rect(25,13,206,5,ink);
    rect(26,14,204,2,silver);
    for(const x of [43,204]) {
      rect(x,10,9,10,ink);
      rect(x+2,11,5,7,steel);
      rect(x+2,12,5,1,silver);
    }
    rect(25,19,206,12,ink);
    rect(29,20,198,2,steel);
    rect(31,24,194,2,scarlet);
    for (const x of [119,131]) {
      rect(x-1,11,8,18,ink);
      rect(x,12,5,15,steel);
      rect(x,12,2,13,cream);
    }
    // Enamel housing and type basket.
    for (let i=0; i<6; i++) {
      const x = 18-i*2;
      rect(x,23 + i*14,256-2*x,98 - i*14,ink);
    }
    bevel(10,105,236,17,ink);
    bevel(11,96,234,23,blue);
    for (let i=0;i<6;i++) {
      const x=21-i*2;
      rect(x,26+i*14,256-2*x,88-i*14,teal);
      rect(x,26+i*14,2,13,mint);
    }
    rect(22,26,212,3,mint);
    rect(24,26,208,1,cream);
    rect(13,113,230,2,mint);
    rect(14,117,227,1,ink);
    for(let y=0;y<15;y++) {
      const half = Math.round(Math.sqrt(1 - (y/15)**2) * 54);
      rect(126-half,26+y,2*half+4,1,blue);
      rect(129-half,26+y,2*half-2,1,ink);
    }
    for (let x=-48;x<=48;x+=4) line(128+x,27,128+Math.round(x/1.8),37-Math.round(Math.abs(x)/13),steel);
    rect(115,26,26,5,ink); rect(117,26,22,2,scarlet);
    rect(123,24,10,8,ink); rect(125,25,6,5,silver);
    rect(30,33,24,5,blue);
    rect(31,34,21,2,gold);
    rect(207,31,11,7,ink);rect(208,32,9,2,silver);
    rect(218,34,7,3,scarlet);rect(218,31,7,3,ink);
    // Four rows of round keys, each with a metal rim and a recessed shadow.
    bevel(20,43,216,69,blue);
    bevel(22,45,212,65,ink);
    rect(25,46,206,62,steel);
    for (const [i, row] of ["1234567890-=", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM,."].entries()) {
      const y=52+i*14;
      for(let j=0;j<row.length;j++) {
        const x=128+j*16-(row.length-1)*8;
        const accent = i === 0 && j === 0;
        circle(x, y + 2, 6, ink);
        circle(x, y, 6, accent ? scarlet : silver);
        circle(x, y, 5, accent ? red : ink);
        bitmap(legends[row[j]], x - 2, y - 3, cream);
      }
    }
    bevel(83,101,90,10,ink);
    bevel(85,102,86,7,steel,1);
    rect(86,102,84,1,silver);

    function hand(offset) {
      ctx.save();
      ctx.translate(31, 64 + offset);
      const fingers = [[1, 17, 9], [13, 8, 10], [26, 2, 10], [39, 7, 10]];

      // Outline the whole silhouette before filling it, so no strokes run
      // through the palm where the fingers and thumb join it.
      function silhouette(pad, color) {
        function part(x, y, w, h, corner = 2) {
          bevel(x - pad, y - pad, w + 2 * pad, h + 2 * pad, color, corner + pad);
        }
        for (const [x, y, w] of fingers) part(x, y, w, 33 - y);
        part(4, 28, 45, 17, 3);
        part(8, 39, 37, 11, 3);
        part(12, 44, 30, 12);
        for (let i = 0; i < 5; i++) part(42 + 3 * i, 36 - 2 * i, 10, 10);
      }
      silhouette(2, ink);
      silhouette(0, peach);
      for (const [x, y, w] of fingers) {
        rect(x + w - 2, y + 2, 2, 26 - y, amber);
        rect(x + 2, y + 1, w - 5, 3, cream);
        rect(x + 3, y + 8, w - 6, 1, amber);
      }
      rect(56, 29, 5, 3, cream);
      for (let i = 0; i < 5; i++) rect(47 + 3 * i, 43 - 2 * i, 4, 2, amber);
      rect(4, 33, 3, 9, amber);
      rect(8, 42, 3, 5, amber);
      rect(11, 47, 31, 3, amber);
      rect(12, 50, 30, 2, wood);
      bevel(8, 52, 38, 14, ink);
      rect(10, 54, 34, 10, blue);
      rect(12, 54, 29, 2, silver);
      ctx.restore();
    }
    hand(0);
    ctx.translate(256, 0);
    ctx.scale(-1, 1);
    hand(2);
  }
  logo();
  desktop();
  mug();
  tools();
  machine();
})();
