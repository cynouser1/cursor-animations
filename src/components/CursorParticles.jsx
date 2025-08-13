import React, { useRef, useEffect } from 'react';
import p5 from 'p5';

const CursorParticles = () => {
  const sketchRef = useRef();

  useEffect(() => {
    let angle = Math.PI / 3;
    const length = 2;
    let particles = [];
    let mouseHasMoved = false;

    const sketch = (p) => {
      p.setup = () => {
        p.createCanvas(p.windowWidth, p.windowHeight).parent(sketchRef.current);
        p.colorMode(p.HSB);
        p.background(0, 0, 0);
        p.noStroke();
        for (let i = 0; i < 500; i++) {
          new Particle(p.createVector(p.random(p.width), p.random(p.height)));
        }
      };

      p.draw = () => {
        if (!mouseHasMoved) {
          for (let i = 0; i < 5; i++) {
            new Particle(p.createVector(p.random(p.width), p.random(p.height)));
          }
        }
        p.background(0, 0, 0, 0.1);
        for (let particle of particles) {
          particle.update();
          particle.draw();
        }
      };

      p.mouseMoved = () => {
        mouseHasMoved = true;
        for (let i = 0; i < 5; i++) {
          new Particle(p.createVector(p.mouseX, p.mouseY));
        }
      };

      class Particle {
        constructor(pos) {
          this.pos = pos.copy();
          this.vel = p.createVector(p.random(length * 0.5, length * 1.5), 0).rotate(angle * Math.round(p.random(0, 360)));
          this.hue = p.random(90, 150);
          this.sat = 100;
          this.val = 100;
          this.lifetime = p.random(50, 150);
          this.age = 0;
          particles.push(this);
        }

        update() {
          if (this.age >= this.lifetime) {
            this.remove();
            return;
          }
          this.age += 1;
          if (this.age % 10 === 0) {
            this.vel.rotate(p.random([-angle, angle]));
          }
          this.pos.add(this.vel);
        }

        draw() {
          p.push();
          p.stroke(this.hue, this.sat, this.val, 1 - this.age / this.lifetime);
          p.translate(this.pos.x, this.pos.y);
          p.line(0, 0, -this.vel.x, -this.vel.y);
          p.pop();
        }

        remove() {
          const index = particles.indexOf(this);
          if (index > -1) {
            particles.splice(index, 1);
          }
        }
      }
    };

    const myP5 = new p5(sketch);

    return () => {
      myP5.remove(); // Clean up sketch on component unmount
    };
  }, []);

  return <div ref={sketchRef}  className='Cursorparticles w-full h-full' />;
};

export default CursorParticles;
