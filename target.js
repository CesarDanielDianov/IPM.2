const letterColors = {
  A: [255, 50, 50],      // vermelho
  B: [0, 220, 255],      // ciano
  C: [255, 200, 0],      // amarelo
  D: [180, 0, 255],      // roxo
  E: [0, 255, 100],      // verde lima
  F: [255, 120, 0],      // laranja
  G: [0, 150, 255],      // azul
  H: [255, 0, 180],      // rosa choque
  I: [200, 255, 0],      // amarelo-verde
  J: [255, 80, 80],      // vermelho claro
  K: [0, 255, 200],      // turquesa
  L: [255, 180, 0],      // âmbar
  M: [150, 0, 255],      // violeta
  N: [0, 255, 80],       // verde
  O: [255, 60, 0],       // laranja-vermelho
  P: [0, 180, 255],      // azul claro
  Q: [255, 0, 100],      // rosa-vermelho
  R: [180, 255, 0],      // verde-amarelo
  S: [255, 0, 255],      // magenta
  T: [0, 230, 180],      // verde-água
  U: [255, 150, 0],      // laranja médio
  V: [100, 100, 255],    // azul-violeta
  W: [255, 220, 50],     // amarelo claro
  X: [0, 255, 150],      // verde menta
  Y: [255, 50, 150],     // rosa
  Z: [150, 220, 255]     // azul pálido
};

class Target
{
  constructor(x, y, w, l, id)
  {
    this.x      = x;
    this.y      = y;
    this.width  = w;
    this.label  = l;
    this.id     = id;
    
    this.flashColor = null;
    this.flashUntil = 0;
  }
  
  clicked(mouse_x, mouse_y)
  {
    let w = this.width + this.width * 0.5;
    let h = this.width;

    return (
      mouse_x >= this.x - w / 2 &&
      mouse_x <= this.x + w / 2 &&
      mouse_y >= this.y - h / 2 &&
      mouse_y <= this.y + h / 2);
  }
  
  showFeedback(rgb, duration = 200) {
    this.flashColor = rgb;
    this.flashUntil = millis() + duration;
  }
  
  draw()
  {
    let targetColour = [50, 50, 50];
    if (this.flashColor && millis() < this.flashUntil) {
      targetColour = this.flashColor;
    } else {
      this.flashColor = null;
      // fundo baseado na primeira letra
      let c1 = letterColors[this.label.charAt(0).toUpperCase()] || [255,255,255];
      targetColour = [20 + c1[0] * 0.08, 20 + c1[1] * 0.08, 20 + c1[2] * 0.08];
    }

    fill(targetColour[0], targetColour[1], targetColour[2]);
    rectMode(CENTER);
    rect(this.x, this.y, this.width + this.width * 0.5, this.width, 40);
    
    
    let label = this.label;
    let words = label.split(" ");

    textAlign(CENTER, CENTER);
    let lineHeight = 23;
    let startY = this.y - (words.length - 1) * lineHeight / 2;

    // --- primeira palavra ---
    let firstWord = words[0];

    let first = firstWord.charAt(0);
    let second = firstWord.charAt(1) || "";
    
    //resto sempre minúsculo
    let rest = firstWord.slice(2).toLowerCase();

    let firstFontSize = 40;
    let secondFontSize = 25;
    let restFontSize = 18;

    textAlign(LEFT, CENTER);

    textFont("Verdana", firstFontSize);
    textStyle(BOLD);
    let firstW = textWidth(first);

    textFont("Verdana", secondFontSize);
    let secondW = textWidth(second);

    textFont("Helvetica", restFontSize);
    let restW = textWidth(rest);

    let startX = this.x - this.width * 0.6

    // primeira letra
    let c1 = letterColors[first.toUpperCase()] || [255,255,255];
    fill(c1[0], c1[1], c1[2]);
    textFont("Verdana", firstFontSize);
    text(first, startX, startY);
    
    fill(255, 255, 255);
    noStroke();
    rect(startX + firstW+6 , startY + 10, secondW, 2);

    // segunda letra
    fill(c1[0], c1[1], c1[2]);
    textFont("Verdana", secondFontSize);
    text(second, startX + firstW, startY);

    // resto (mais escuro)
    let dimFactor = 0.75;
    fill(c1[0] * dimFactor, c1[1] * dimFactor, c1[2] * dimFactor);
    textFont("Helvetica", restFontSize);
    text(rest, startX + firstW + secondW, startY);
    // restantes palavras
    fill(c1[0] * dimFactor, c1[1] * dimFactor, c1[2] * dimFactor);
    textAlign(CENTER, CENTER);
    textFont("Helvetica", restFontSize);
    for (let i = 1; i < words.length; i++) {
      text(words[i].toLowerCase(), this.x, startY + i * lineHeight);
    }
  }
}