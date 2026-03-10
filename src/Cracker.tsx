import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

// --- CONFIG ---
const MathUtils = THREE.MathUtils;
const CONFIG = {
  particleCount: 23000,
  particleSize: 0.8,
  fadeSpeed: 0.00482,
  explosionForce: 3.3975,
  hoverDuration: 1.5,
  gravity: 0.00265,
  friction: 0.95494,
  spreadFall: 0,
  rocketSpeed: 1.0,
  rocketSize: 2.0,
  bloomStrength: 1.495,
  bloomRadius: 0.5,
  trailOpacity: 0.39707,
  autoLaunch: true,
  launchInterval: 3856.5,
  soundEnabled: false,
  volume: 0.5
};

// --- SPRITE GENERATOR ---
function getSprite() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const context = canvas.getContext('2d');
  if (!context) return null;
  const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.3, 'rgba(255,255,255,0.9)');
  gradient.addColorStop(0.5, 'rgba(255,255,255,0.5)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 32, 32);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export default function Cracker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const [isSoundOn, setIsSoundOn] = useState(false);
  const audioSysRef = useRef<any>(null);

  const toggleSound = () => {
    const next = !isSoundOn;
    setIsSoundOn(next);
    CONFIG.soundEnabled = next;
    if (next && audioSysRef.current) {
      audioSysRef.current.init();
    }
  };

  useEffect(() => {
    if (!containerRef.current || !started) return;

    // --- DEEP BASS AUDIO ENGINE ---
    const AudioSys = {
      ctx: null as AudioContext | null,
      enabled: false,
      volume: CONFIG.volume,
      limiter: null as DynamicsCompressorNode | null,

      init: function () {
        if (!this.ctx) {
          const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
          if (AudioContextClass) {
            this.ctx = new AudioContextClass();
            this.limiter = this.ctx.createDynamicsCompressor();
            this.limiter.threshold.value = -10;
            this.limiter.knee.value = 40;
            this.limiter.ratio.value = 12;
            this.limiter.connect(this.ctx.destination);
            this.enabled = true;
          }
        }
        if (this.ctx?.state === 'suspended') {
          this.ctx.resume();
        }
      },

      playDeepExplosion: function () {
        if (!this.enabled || !this.ctx || !this.limiter) return;
        const t = this.ctx.currentTime;

        // --- 1. SUB-BASS KICK ---
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(50, t);
        osc.frequency.exponentialRampToValueAtTime(20, t + 2.5);

        oscGain.gain.setValueAtTime(this.volume * 1.5, t);
        oscGain.gain.exponentialRampToValueAtTime(0.01, t + 5.0);

        osc.connect(oscGain);
        oscGain.connect(this.limiter);
        osc.start(t);
        osc.stop(t + 5.0);

        // Noise buffer
        const bufferSize = this.ctx.sampleRate * 5.0;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const noiseFilter = this.ctx.createBiquadFilter();
        noiseFilter.type = 'lowpass';
        noiseFilter.frequency.setValueAtTime(150, t);
        noiseFilter.frequency.exponentialRampToValueAtTime(30, t + 4.0);

        const noiseGain = this.ctx.createGain();
        noiseGain.gain.setValueAtTime(this.volume * 1.0, t);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 4.5);

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.limiter);
        noise.start(t);

        // Crack sound
        const crack = this.ctx.createOscillator();
        crack.type = 'triangle';
        const crackGain = this.ctx.createGain();
        crack.frequency.setValueAtTime(200, t);
        crack.frequency.exponentialRampToValueAtTime(50, t + 0.1);
        crackGain.gain.setValueAtTime(this.volume * 0.3, t);
        crackGain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
        crack.connect(crackGain);
        crackGain.connect(this.limiter);
        crack.start(t);
        crack.stop(t + 0.1);
      }
    };
    audioSysRef.current = AudioSys;

    // --- SCENE SETUP ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.002);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 4000);
    camera.position.set(0, 0, 150);

    const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.autoClearColor = false;
    
    // Clear the container before appending
    if (containerRef.current.hasChildNodes()) {
      containerRef.current.innerHTML = '';
    }
    containerRef.current.appendChild(renderer.domElement);

    // --- POST-PROCESSING ---
    const renderScene = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      CONFIG.bloomStrength,
      CONFIG.bloomRadius,
      0.0
    );
    const composer = new EffectComposer(renderer);
    composer.addPass(renderScene);
    composer.addPass(bloomPass);

    const particleSprite = getSprite() || undefined;

    // --- BACKGROUND STARS ---
    const starsGeo = new THREE.BufferGeometry();
    const starsCnt = 3000;
    const sPos = new Float32Array(starsCnt * 3);
    for (let i = 0; i < starsCnt * 3; i++) sPos[i] = (Math.random() - 0.5) * 1200;
    starsGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    const starsMat = new THREE.PointsMaterial({
      size: 1.5, color: 0x888888, map: particleSprite,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    });
    scene.add(new THREE.Points(starsGeo, starsMat));

    // Fullscreen fading quad (trails)
    const fadeMaterial = new THREE.MeshBasicMaterial({
      color: 0x000000, transparent: true, opacity: CONFIG.trailOpacity
    });
    const fullScreenQuad = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), fadeMaterial);
    fullScreenQuad.position.z = camera.position.z - 50;
    fullScreenQuad.lookAt(camera.position);
    scene.add(fullScreenQuad);

    // --- FIREWORK CLASS ---
    class Firework {
      isDead: boolean;
      phase: 'rocket' | 'explode';
      timer: number;
      colors: THREE.Color[];
      pos: THREE.Vector3;
      vel: THREE.Vector3;
      targetY: number;
      rocketMesh: THREE.Points | null;
      sparkSystem?: THREE.Points;
      currentParticleCount?: number;
      baseColors?: Float32Array;
      velocities?: Float32Array;
      lifetimes?: Float32Array;

      constructor(startX: number) {
        this.isDead = false;
        this.phase = 'rocket';
        this.timer = 0;

        const rand = Math.random();
        const baseHue = Math.random();
        this.colors = [];

        if (rand < 0.33) {
          this.colors.push(new THREE.Color().setHSL(baseHue, 1.0, 0.6));
        } else if (rand < 0.66) {
          this.colors.push(new THREE.Color().setHSL(baseHue, 1.0, 0.6));
          this.colors.push(new THREE.Color().setHSL((baseHue + 0.5) % 1.0, 1.0, 0.5));
        } else {
          this.colors.push(new THREE.Color().setHSL(baseHue, 1.0, 0.6));
          this.colors.push(new THREE.Color().setHSL((baseHue + 0.33) % 1.0, 1.0, 0.6));
          this.colors.push(new THREE.Color().setHSL((baseHue + 0.66) % 1.0, 1.0, 0.6));
        }

        this.pos = new THREE.Vector3(startX, -80, (Math.random() - 0.5) * 50);
        this.vel = new THREE.Vector3(
          (Math.random() - 0.5) * 0.5,
          CONFIG.rocketSpeed * (0.9 + Math.random() * 0.3),
          (Math.random() - 0.5) * 0.5
        );
        this.targetY = -10 + Math.random() * 30;

        const geo = new THREE.BufferGeometry();
        // Ensure TS understands the types properly or use setFromPoints
        geo.setAttribute('position', new THREE.Float32BufferAttribute(this.pos.toArray(), 3));
        
        this.rocketMesh = new THREE.Points(geo, new THREE.PointsMaterial({
          size: CONFIG.rocketSize,
          color: this.colors[0],
          map: particleSprite,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        }));
        scene.add(this.rocketMesh);
      }

      update(dt: number) {
        if (this.sparkSystem) (this.sparkSystem.material as THREE.PointsMaterial).size = CONFIG.particleSize;
        if (this.rocketMesh) (this.rocketMesh.material as THREE.PointsMaterial).size = CONFIG.rocketSize;

        if (this.phase === 'rocket' && this.rocketMesh) {
          this.pos.add(this.vel);
          this.vel.y *= 0.99;
          
          this.rocketMesh.geometry.attributes.position.setXYZ(0, this.pos.x, this.pos.y, this.pos.z);
          this.rocketMesh.geometry.attributes.position.needsUpdate = true;
          
          if (this.vel.y < 0.2 || this.pos.y >= this.targetY) this.explode();
        } else if (this.phase === 'explode' && this.sparkSystem && this.currentParticleCount && this.lifetimes && this.velocities && this.baseColors) {
          this.timer += dt;
          const positions = this.sparkSystem.geometry.attributes.position.array as Float32Array;
          const colors = this.sparkSystem.geometry.attributes.color.array as Float32Array;
          
          let aliveCount = 0;
          const isHovering = this.timer < CONFIG.hoverDuration;
          const gravityFactor = MathUtils.smoothstep(this.timer, CONFIG.hoverDuration, CONFIG.hoverDuration + 0.5);

          for (let i = 0; i < this.currentParticleCount; i++) {
            if (this.lifetimes[i] > 0) {
              aliveCount++;
              const i3 = i * 3;
              positions[i3] += this.velocities[i3];
              positions[i3 + 1] += this.velocities[i3 + 1];
              positions[i3 + 2] += this.velocities[i3 + 2];

              if (isHovering) {
                this.velocities[i3] *= CONFIG.friction;
                this.velocities[i3 + 1] *= CONFIG.friction;
                this.velocities[i3 + 2] *= CONFIG.friction;
              } else {
                this.velocities[i3 + 1] -= CONFIG.gravity * gravityFactor;
                this.velocities[i3] *= 0.98;
                this.velocities[i3 + 1] *= 0.98;
                this.velocities[i3 + 2] *= 0.98;
                this.lifetimes[i] -= CONFIG.fadeSpeed;
              }

              const alpha = Math.max(0, this.lifetimes[i]);
              colors[i3] = this.baseColors[i3] * alpha * 1.5;
              colors[i3 + 1] = this.baseColors[i3 + 1] * alpha * 1.5;
              colors[i3 + 2] = this.baseColors[i3 + 2] * alpha * 1.5;
            }
          }
          this.sparkSystem.geometry.attributes.position.needsUpdate = true;
          this.sparkSystem.geometry.attributes.color.needsUpdate = true;
          if (aliveCount === 0) this.cleanup();
        }
      }

      explode() {
        if (CONFIG.soundEnabled && audioSysRef.current) audioSysRef.current.playDeepExplosion();
        
        if (this.rocketMesh) {
            scene.remove(this.rocketMesh);
            this.rocketMesh = null;
        }

        this.phase = 'explode';
        this.timer = 0;
        this.currentParticleCount = CONFIG.particleCount;

        const geo = new THREE.BufferGeometry();
        const positions = new Float32Array(this.currentParticleCount * 3);
        const colors = new Float32Array(this.currentParticleCount * 3);
        this.baseColors = new Float32Array(this.currentParticleCount * 3);
        this.velocities = new Float32Array(this.currentParticleCount * 3);
        this.lifetimes = new Float32Array(this.currentParticleCount);

        const baseSpeed = CONFIG.explosionForce * (0.8 + Math.random() * 0.4);

        for (let i = 0; i < this.currentParticleCount; i++) {
          const i3 = i * 3;
          positions[i3] = this.pos.x;
          positions[i3 + 1] = this.pos.y;
          positions[i3 + 2] = this.pos.z;

          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const speed = baseSpeed * (0.8 + Math.random() * 0.4);

          this.velocities[i3] = speed * Math.sin(phi) * Math.cos(theta);
          this.velocities[i3 + 1] = speed * Math.sin(phi) * Math.sin(theta);
          this.velocities[i3 + 2] = speed * Math.cos(phi);

          const targetColor = this.colors[Math.floor(Math.random() * this.colors.length)];
          const brightness = 0.5 + Math.random() * 0.8;

          this.baseColors[i3] = targetColor.r * brightness;
          this.baseColors[i3 + 1] = targetColor.g * brightness;
          this.baseColors[i3 + 2] = targetColor.b * brightness;

          colors[i3] = this.baseColors[i3];
          colors[i3 + 1] = this.baseColors[i3 + 1];
          colors[i3 + 2] = this.baseColors[i3 + 2];

          this.lifetimes[i] = 1.0;
        }

        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        this.sparkSystem = new THREE.Points(geo, new THREE.PointsMaterial({
          size: CONFIG.particleSize,
          map: particleSprite,
          transparent: true,
          depthWrite: false,
          vertexColors: true,
          blending: THREE.AdditiveBlending
        }));
        scene.add(this.sparkSystem);
      }

      cleanup() {
        this.isDead = true;
        if (this.sparkSystem) {
          scene.remove(this.sparkSystem);
          this.sparkSystem.geometry.dispose();
          (this.sparkSystem.material as THREE.Material).dispose();
        }
        if (this.rocketMesh) {
          scene.remove(this.rocketMesh);
          this.rocketMesh.geometry.dispose();
          (this.rocketMesh.material as THREE.Material).dispose();
        }
      }
    }

    // --- LOOP ---
    const fireworks: Firework[] = [];
    let lastLaunchTime = 0;
    let nextLaunchDelay = 0;
    
    // Initial burst function
    const launchFirework = () => {
      const x = (Math.random() - 0.5) * 150;
      fireworks.push(new Firework(x));
    };

    const updateQueue = (time: number) => {
      if (!CONFIG.autoLaunch) return;
      if (time - lastLaunchTime > nextLaunchDelay) {
        lastLaunchTime = time;
        nextLaunchDelay = CONFIG.launchInterval + (Math.random() * 1000);
        launchFirework();
      }
    };

    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      updateQueue(performance.now());
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        fw.update(dt);
        if (fw.isDead) fireworks.splice(i, 1);
      }
      composer.render();
    };

    // Responsive Handlers
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      bloomPass.resolution.set(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);

    // Initial Trigger
    AudioSys.init();
    launchFirework();
    animate();

    // CLEANUP
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      
      fireworks.forEach(f => f.cleanup());
      scene.remove(starsGeo as any); 
      starsGeo.dispose();
      starsMat.dispose();
      
      scene.remove(fullScreenQuad);
      fullScreenQuad.geometry.dispose();
      fadeMaterial.dispose();
      
      renderer.dispose();
      composer.dispose();
      
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };

  }, [started]);

  if (!started) {
    return (
      <div
        onClick={() => {
          setStarted(true);
          setShowOverlay(false);
        }}
        className="w-full h-screen bg-black flex flex-col items-center justify-center cursor-pointer text-white z-50 fixed inset-0 font-mono"
      >
        <div className="text-4xl hover:scale-110 transition-transform mb-4">CLICK FOR FINALE</div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-auto" onClick={() => {
        if(audioSysRef.current) {}
      }}/>
      {/* Sound toggle floating button */}
      <button
        onClick={toggleSound}
        className="absolute top-5 right-5 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 border border-white/20 text-white text-sm hover:bg-white/10 transition backdrop-blur-sm"
      >
        {isSoundOn ? '🔊 Sound On' : '🔇 Sound Off'}
      </button>
    </div>
  );
}
