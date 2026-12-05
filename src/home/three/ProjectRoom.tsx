import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { projects } from "../../data/site";
import { textureUrl } from "../lib/textureUrl";
import styles from "./ProjectRoom.module.css";

const FRAME_W = 5;
const FRAME_H = 3.75;
const RADIUS = 6.6;
const STEP = 0.54;

type Props = {
  active: number;
  onActive: (index: number) => void;
  onOpen: (index: number) => void;
  paused?: boolean;
};

function useProjectTextures() {
  const textures = useLoader(
    THREE.TextureLoader,
    projects.map((project) => textureUrl(project.image)),
  );

  useLayoutEffect(() => {
    const frameAspect = FRAME_W / FRAME_H;

    textures.forEach((texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      const image = texture.image as HTMLImageElement | undefined;
      if (!image?.width || !image?.height) return;

      const imageAspect = image.width / image.height;
      if (imageAspect > frameAspect) {
        texture.repeat.set(frameAspect / imageAspect, 1);
        texture.offset.set((1 - texture.repeat.x) / 2, 0);
      } else {
        texture.repeat.set(1, imageAspect / frameAspect);
        texture.offset.set(0, (1 - texture.repeat.y) / 2);
      }
      texture.needsUpdate = true;
    });
  }, [textures]);

  return textures;
}

function Room({ active, onActive, onOpen }: Props) {
  const textures = useProjectTextures();
  const gl = useThree((state) => state.gl);
  const ring = useRef<THREE.Group>(null);
  const groups = useRef<Array<THREE.Group | null>>([]);
  const materials = useRef<Array<THREE.MeshBasicMaterial | null>>([]);
  const target = useRef(active);
  const current = useRef(active);
  const tilt = useRef({ x: 0, y: 0 });
  const moved = useRef(0);
  const drag = useRef({ down: false, startX: 0, startTarget: 0, moved: 0 });
  const onActiveRef = useRef(onActive);
  const onOpenRef = useRef(onOpen);
  const activeRef = useRef(active);

  useEffect(() => {
    onActiveRef.current = onActive;
    onOpenRef.current = onOpen;
  }, [onActive, onOpen]);

  useEffect(() => {
    activeRef.current = active;
    if (!drag.current.down) target.current = active;
  }, [active]);

  useEffect(() => {
    const element = gl.domElement;

    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      drag.current = {
        down: true,
        startX: event.clientX,
        startTarget: target.current,
        moved: 0,
      };
      moved.current = 0;
    };

    const move = (event: PointerEvent) => {
      tilt.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      tilt.current.y = (event.clientY / window.innerHeight - 0.5) * 2;

      if (!drag.current.down) return;
      const delta = event.clientX - drag.current.startX;
      drag.current.moved = Math.max(drag.current.moved, Math.abs(delta));
      moved.current = drag.current.moved;
      target.current = THREE.MathUtils.clamp(
        drag.current.startTarget - delta / 420,
        0,
        projects.length - 1,
      );

      const nearest = Math.round(target.current);
      if (nearest !== activeRef.current) {
        activeRef.current = nearest;
        onActiveRef.current(nearest);
      }
    };

    const up = () => {
      if (!drag.current.down) return;
      drag.current.down = false;
      const next = Math.round(target.current);
      target.current = next;
      onActiveRef.current(next);
    };

    const leave = () => {
      tilt.current.x = 0;
      tilt.current.y = 0;
    };

    element.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    element.addEventListener("pointerleave", leave);

    return () => {
      element.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      element.removeEventListener("pointerleave", leave);
    };
  }, [gl]);

  useFrame((state, delta) => {
    current.current = THREE.MathUtils.damp(
      current.current,
      target.current,
      5,
      delta,
    );

    const activeFloat = current.current;

    for (let index = 0; index < projects.length; index += 1) {
      const group = groups.current[index];
      if (!group) continue;

      const angle = (index - activeFloat) * STEP;
      const distance = Math.abs(angle);

      group.position.x = Math.sin(angle) * RADIUS;
      group.position.z =
        (Math.cos(angle) - 1) * RADIUS + (1 - Math.min(distance, 1)) * 0.35;
      group.position.y =
        Math.sin(state.clock.elapsedTime * 0.35 + index * 1.7) * 0.04;
      group.scale.setScalar(1 - Math.min(distance, 1) * 0.07);

      const material = materials.current[index];
      if (material) {
        material.color.setScalar(1 - Math.min(distance, 1) * 0.62);
      }
    }

    if (ring.current) {
      ring.current.rotation.x = THREE.MathUtils.damp(
        ring.current.rotation.x,
        -tilt.current.y * 0.045,
        4,
        delta,
      );
      ring.current.rotation.y = THREE.MathUtils.damp(
        ring.current.rotation.y,
        tilt.current.x * 0.055,
        4,
        delta,
      );
    }
  });

  return (
    <group ref={ring}>
      {projects.map((project, index) => (
        <group
          key={project.id}
          ref={(element) => {
            groups.current[index] = element;
          }}
        >
          <mesh position={[0, 0, -0.08]}>
            <boxGeometry args={[FRAME_W + 0.16, FRAME_H + 0.16, 0.12]} />
            <meshBasicMaterial color="#161410" toneMapped={false} />
          </mesh>

          <mesh
            onClick={(event) => {
              event.stopPropagation();
              if (moved.current > 8) return;
              if (index === activeRef.current) onOpenRef.current(index);
              else onActiveRef.current(index);
            }}
          >
            <planeGeometry args={[FRAME_W, FRAME_H]} />
            <meshBasicMaterial
              ref={(material) => {
                materials.current[index] = material;
              }}
              map={textures[index]}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * The 3D project room. Kept as the default export of its own module so the
 * whole Three.js/fiber bundle can be lazy-loaded by the homepage.
 */
export default function ProjectRoom(props: Props) {
  return (
    <Canvas
      className={styles.canvas}
      dpr={[1, 1.75]}
      frameloop={props.paused ? "never" : "always"}
      camera={{ position: [0, 0.1, 9.4], fov: 40, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(new THREE.Color("#080807"), 0);
      }}
    >
      <Suspense fallback={null}>
        <Room {...props} />
      </Suspense>
    </Canvas>
  );
}
