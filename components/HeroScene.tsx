"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const nodes: [number, number, number][] = [
  [-1.35, 0.15, 0.1], [-0.78, 0.8, 0.2], [0.14, 1.18, -0.08], [1.18, 0.8, 0.12],
  [1.43, -0.14, -0.1], [0.77, -0.85, 0.18], [-0.2, -1.14, -0.06], [-1.18, -0.72, 0.15],
];
const links: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [1, 5], [2, 6], [0, 4]];

function Shield() {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.43);
    shape.lineTo(0.97, 1.03);
    shape.lineTo(0.87, -0.14);
    shape.quadraticCurveTo(0.78, -0.89, 0, -1.37);
    shape.quadraticCurveTo(-0.78, -0.89, -0.87, -0.14);
    shape.lineTo(-0.97, 1.03);
    shape.closePath();
    const result = new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.025, bevelThickness: 0.02 });
    result.center();
    return result;
  }, []);
  return (
    <group>
      <mesh geometry={geometry}>
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.035} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <lineSegments geometry={new THREE.EdgesGeometry(geometry)}>
        <lineBasicMaterial color="#7deafa" transparent opacity={0.78} />
      </lineSegments>
      <Line points={[[-0.38, -0.05, 0.1], [-0.04, -0.39, 0.1], [0.48, 0.34, 0.1]]} color="#b6fbff" transparent opacity={0.8} lineWidth={1.15} />
    </group>
  );
}

function TerminalPanel() {
  return (
    <group position={[0.12, 0.06, 0.42]}>
      <mesh>
        <boxGeometry args={[1.72, 1.14, 0.055]} />
        <meshBasicMaterial color="#101820" transparent opacity={0.94} />
      </mesh>
      <Line points={[[-0.76, 0.34, 0.04], [0.76, 0.34, 0.04]]} color="#22d3ee" transparent opacity={0.65} lineWidth={0.8} />
      <mesh position={[-0.55, 0.45, 0.05]}><sphereGeometry args={[0.035, 8, 8]} /><meshBasicMaterial color="#22d3ee" /></mesh>
      <mesh position={[-0.34, 0.04, 0.05]}><boxGeometry args={[0.76, 0.032, 0.014]} /><meshBasicMaterial color="#a9d9e0" transparent opacity={0.68} /></mesh>
      <mesh position={[-0.25, -0.15, 0.05]}><boxGeometry args={[0.94, 0.026, 0.014]} /><meshBasicMaterial color="#68828c" transparent opacity={0.72} /></mesh>
      <mesh position={[-0.34, -0.34, 0.05]}><boxGeometry args={[0.76, 0.026, 0.014]} /><meshBasicMaterial color="#68828c" transparent opacity={0.55} /></mesh>
      <mesh position={[-0.44, -0.51, 0.05]}><boxGeometry args={[0.56, 0.026, 0.014]} /><meshBasicMaterial color="#22d3ee" transparent opacity={0.8} /></mesh>
    </group>
  );
}

function SceneObjects({ lite }: { lite: boolean }) {
  const root = useRef<THREE.Group>(null);
  const shield = useRef<THREE.Group>(null);
  const network = useRef<THREE.Group>(null);
  const terminal = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!root.current || !shield.current || !network.current || !terminal.current) return;
    const progress = THREE.MathUtils.clamp(window.scrollY / Math.max(window.innerHeight * 2.25, 1), 0, 1);
    const targetY = state.pointer.x * 0.16 + progress * 0.42;
    const targetX = -state.pointer.y * 0.11 + progress * 0.16;
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, targetY, 2.1, delta);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, targetX, 2.1, delta);
    shield.current.scale.setScalar(1 - progress * 0.28);
    network.current.scale.setScalar(0.66 + progress * 0.42);
    terminal.current.scale.setScalar(THREE.MathUtils.clamp((progress - 0.52) * 2.1, 0, 1));
    terminal.current.position.x = 0.15 + (1 - progress) * 0.26;
    if (!lite) root.current.position.y = Math.sin(state.clock.elapsedTime * 0.44) * 0.035;
  });

  return (
    <group ref={root}>
      <group ref={shield}><Shield /></group>
      <group ref={network}>
        {links.map(([from, to], index) => <Line key={index} points={[nodes[from], nodes[to]]} color="#22d3ee" transparent opacity={lite ? 0.22 : 0.34} lineWidth={0.75} />)}
        {nodes.map((position, index) => (
          <mesh key={index} position={position}>
            <sphereGeometry args={[lite ? 0.028 : 0.038, 8, 8]} />
            <meshBasicMaterial color={index % 3 === 0 ? "#e2fcff" : "#22d3ee"} />
          </mesh>
        ))}
      </group>
      <group ref={terminal} scale={0}>
        <TerminalPanel />
      </group>
    </group>
  );
}

export default function HeroScene({ lite = false }: { lite?: boolean }) {
  return (
    <Canvas
      className="hero-canvas"
      camera={{ position: [0, 0, 5], fov: 38 }}
      dpr={lite ? [1, 1] : [1, 1.35]}
      frameloop="always"
      gl={{ alpha: true, antialias: !lite, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.6} />
      <SceneObjects lite={lite} />
      {!lite && <Sparkles count={26} size={1.25} scale={[4.4, 4.4, 2.2]} speed={0.13} color="#83eafa" opacity={0.36} />}
    </Canvas>
  );
}
