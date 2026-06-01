"use client";

import { shaderMaterial } from "@react-three/drei";
import { extend, useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

// Define the custom shader material
const FluidMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor1: new THREE.Color("#F4F0E6"), // Very soft sand base
    uColor2: new THREE.Color("#E8DCCA"), // Slightly darker sand
    uColor3: new THREE.Color("#DCA591"), // Very muted, soft terracotta
    uColor4: new THREE.Color("#A5B2A2"), // Very soft, muted sage
    uMouse: new THREE.Vector2(0, 0),
    uResolution: new THREE.Vector2(1, 1),
  },
  // Vertex Shader
  `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  // Fragment Shader
  `
    uniform float uTime;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    uniform vec3 uColor3;
    uniform vec3 uColor4;
    uniform vec2 uMouse;
    uniform vec2 uResolution;
    varying vec2 vUv;

    //	Simplex 3D Noise 
    //	by Ian McEwan, Ashima Arts
    vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
    vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

    float snoise(vec3 v){ 
      const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
      const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

      vec3 i  = floor(v + dot(v, C.yyy) );
      vec3 x0 = v - i + dot(i, C.xxx) ;

      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min( g.xyz, l.zxy );
      vec3 i2 = max( g.xyz, l.zxy );

      vec3 x1 = x0 - i1 + 1.0 * C.xxx;
      vec3 x2 = x0 - i2 + 2.0 * C.xxx;
      vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;

      i = mod(i, 289.0 ); 
      vec4 p = permute( permute( permute( 
                i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
              + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
              + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

      float n_ = 1.0/7.0;
      vec3  ns = n_ * D.wyz - D.xzx;

      vec4 j = p - 49.0 * floor(p * ns.z *ns.z);

      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_ );

      vec4 x = x_ *ns.x + ns.yyyy;
      vec4 y = y_ *ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);

      vec4 b0 = vec4( x.xy, y.xy );
      vec4 b1 = vec4( x.zw, y.zw );

      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));

      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

      vec3 p0 = vec3(a0.xy,h.x);
      vec3 p1 = vec3(a0.zw,h.y);
      vec3 p2 = vec3(a1.xy,h.z);
      vec3 p3 = vec3(a1.zw,h.w);

      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;

      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                    dot(p2,x2), dot(p3,x3) ) );
    }

    void main() {
      vec2 uv = vUv;
      
      // Aspect ratio correction
      vec2 st = uv;
      st.x *= uResolution.x / uResolution.y;

      // Ultra slow time for a calming effect
      float t = uTime * 0.04; 
      
      // Very subtle mouse interaction
      vec2 mouseOffset = uMouse * 0.08;
      
      // Domain warping for "liquid silk" effect
      vec2 q = vec2(0.0);
      q.x = snoise(vec3(st * 1.5 + mouseOffset, t));
      q.y = snoise(vec3(st * 1.5 + vec2(5.2, 1.3) - mouseOffset, t * 1.1));

      vec2 r = vec2(0.0);
      r.x = snoise(vec3(st * 2.0 + 1.0 * q + vec2(1.7, 9.2), t * 0.8));
      r.y = snoise(vec3(st * 2.0 + 1.0 * q + vec2(8.3, 2.8), t * 0.9));

      // Final noise value with domain warping
      float f = snoise(vec3(st * 1.5 + r, t));

      // Extremely smooth transitions between colors
      float mix1 = f * 0.5 + 0.5;

      // Start with base sand
      vec3 col = mix(uColor1, uColor2, mix1);
      
      // Blend in very soft terracotta and sage with depth
      col = mix(col, uColor3, smoothstep(0.4, 0.9, r.x) * 0.4);
      
      // Subtle highlights
      float highlight = smoothstep(0.6, 1.0, r.y);
      col = mix(col, uColor4, highlight * 0.25);

      // Micro grain to prevent color banding (keeps it looking high-quality on good monitors)
      float grain = fract(sin(dot(uv.xy, vec2(12.9898,78.233))) * 43758.5453);
      col -= grain * 0.015;

      gl_FragColor = vec4(col, 1.0);
    }
  `
);

// Register the material so it can be used in JSX
extend({ FluidMaterial });

export function FluidBackground() {
  const materialRef = useRef<any>(null);
  const { viewport } = useThree();
  
  // Smooth mouse interpolation
  const targetMouse = useRef(new THREE.Vector2(0, 0));
  const currentMouse = useRef(new THREE.Vector2(0, 0));

  useFrame((state, delta) => {
    if (materialRef.current) {
      // Update time
      materialRef.current.uTime = state.clock.elapsedTime;
      
      // Update resolution
      materialRef.current.uResolution.set(viewport.width, viewport.height);
      
      // Smoothly interpolate mouse movement for a premium feel
      targetMouse.current.set(
        (state.pointer.x * viewport.width) / 2,
        (state.pointer.y * viewport.height) / 2
      );
      
      currentMouse.current.lerp(targetMouse.current, 0.05); // Adjust lerp factor for smoothness
      materialRef.current.uMouse.copy(currentMouse.current);
    }
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      {/* @ts-ignore - custom material from extend */}
      <fluidMaterial ref={materialRef} />
    </mesh>
  );
}
