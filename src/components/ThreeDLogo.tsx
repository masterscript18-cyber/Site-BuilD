import { useMemo } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

// Exact SVG code provided by user
const SVG_MARKUP = `
<svg id="Camada_2" data-name="Camada 2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80.37 92.26">
  <defs>
    <style>
      .cls-1 {
        fill: #c3d200;
      }
      .cls-2 {
        fill: #5c4b9a;
      }
    </style>
  </defs>
  <g id="Camada_1-2" data-name="Camada 1">
    <g>
      <path d="M65.71,85.18c-5.89,4.36-12.72,7.01-20.03,7.02l-31.09.06c-.79,0-1.37-.37-1.86-.92L.84,77.83c-.56-.64-.84-1.09-.84-2.02V2C0,.91.72,0,1.87,0l46.74.07c11.61.02,21.99,10.36,21.4,22.55-.11,2.19-.62,4.24-1.34,6.31,16.75,15.67,15.29,42.41-2.96,56.24ZM64.97,26.08c1.54-5.35.27-10.9-3.17-15.12-3.38-4.1-8.38-6.47-13.74-6.63H6.1s12.81,17.2,12.81,17.2h32.44c4.94.22,9.47,1.72,13.61,4.55ZM15.68,37.94v-14.17S4.42,8.74,4.42,8.74v29.2s11.26,0,11.26,0ZM63.35,29.88c-3.45-2.77-7.59-4.33-12-4.45h-31.75s0,12.51,0,12.51h30.66c5.43-.32,10.3-3.4,13.09-8.06ZM19.6,75.91v12.04s25.61,0,25.61,0c18.74-.55,32.52-17.4,30.55-35.78-.88-7.26-3.99-14.06-9.13-19.3-2.15,3.08-4.82,5.52-8.19,7.14,2.84,1.38,5.18,3.28,7.04,5.75,3.87,5.08,4.91,11.67,2.78,17.71-2.64,7.25-9.54,12.19-17.29,12.43l-31.35.02ZM15.68,41.81H4.41v29.92s11.27,0,11.27,0v-29.92ZM63.51,64.27c3.15-5.73,2.19-12.63-2.2-17.4-3.17-3.37-7.58-5.19-12.28-5.05h-29.44s0,30.24,0,30.24h29.57c5.92.33,11.38-2.64,14.35-7.79ZM15.68,75.9l-10.76.02,10.75,12.09v-12.1Z"/>
      <path class="cls-2" d="M64.97,26.08c-4.14-2.82-8.68-4.33-13.61-4.55H18.91S6.1,4.33,6.1,4.33h41.96c5.35.16,10.36,2.53,13.74,6.63,3.44,4.22,4.71,9.77,3.17,15.12Z"/>
      <polygon class="cls-1" points="15.68 75.9 15.66 88 4.91 75.91 15.68 75.9"/>
    </g>
  </g>
</svg>
`;

export function ThreeDLogo() {
  const parsedData = useMemo(() => {
    const loader = new SVGLoader();
    const svgData = loader.parse(SVG_MARKUP);
    
    // We want to map paths to shapes and assign corresponding material features
    return svgData.paths.map((path, index) => {
      // Create shapes from the path (supporting holes automatically!)
      let shapes = SVGLoader.createShapes(path);
      
      // Manually identify nested shapes (holes) and group them correctly
      // if SVGLoader didn't do it due to winding order.
      if (shapes.length > 1) {
        // Calculate 2D bounding boxes for all shapes
        const boxes = shapes.map(s => {
          const pts = s.getPoints();
          let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
          pts.forEach(p => {
            if (p.x < minX) minX = p.x;
            if (p.x > maxX) maxX = p.x;
            if (p.y < minY) minY = p.y;
            if (p.y > maxY) maxY = p.y;
          });
          return { minX, maxX, minY, maxY, shape: s };
        });

        const outerShapes: THREE.Shape[] = [];

        // Sort by bounding box area descending so parents are processed first
        const sortedBoxes = [...boxes].sort((a, b) => {
          const areaA = (a.maxX - a.minX) * (a.maxY - a.minY);
          const areaB = (b.maxX - b.minX) * (b.maxY - b.minY);
          return areaB - areaA;
        });

        sortedBoxes.forEach((item) => {
          const { minX, maxX, minY, maxY, shape } = item;
          
          // Check if this box is entirely inside any already processed larger box
          let isInside = false;
          for (const parent of outerShapes) {
            // Find parent's bounding box
            const parentBox = boxes.find(b => b.shape === parent)!;
            if (
              minX >= parentBox.minX - 0.5 &&
              maxX <= parentBox.maxX + 0.5 &&
              minY >= parentBox.minY - 0.5 &&
              maxY <= parentBox.maxY + 0.5
            ) {
              // It is a hole inside the parent shape!
              isInside = true;
              // Add a new Path using the hole's curves
              const holePath = new THREE.Path(shape.getPoints());
              parent.holes.push(holePath);
              break;
            }
          }
          if (!isInside) {
            outerShapes.push(shape);
          }
        });

        shapes = outerShapes;
      }
      
      // Determine color & characteristics based on the index or style
      let color = '#ffffff';
      let emissive = '#000000';
      let emissiveIntensity = 0;
      let depth = 8;
      
      const xmlNode = path.userData?.node;
      const className = xmlNode ? xmlNode.getAttribute('class') : '';
      
      if (className === 'cls-1' || index === 2) {
        // Bright brand lime-yellow green
        color = '#c3d200';
        emissive = '#c3d200';
        emissiveIntensity = 1.2;
        depth = 9; // Slightly offset for design layers
      } else if (className === 'cls-2' || index === 1) {
        // Royal brand purple
        color = '#5c4b9a';
        emissive = '#5c4b9a';
        emissiveIntensity = 0.8;
        depth = 10; // Extra depth layer
      } else {
        // Main majestic body of "B"
        color = '#ffffff';
        emissive = '#2a3344';
        emissiveIntensity = 0.4;
        depth = 7;
      }

      return {
        shapes,
        color,
        emissive,
        emissiveIntensity,
        depth,
      };
    });
  }, []);

  const extrudeSettings = (depth: number) => ({
    depth: depth * 0.15, // Keep depth appropriate
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.05,
  });

  // SVG viewBox is 80.37 x 92.26
  // Let us translate so coordinates are perfectly centered relative to the group origin
  const scale = 0.032;
  const offsetX = -80.37 / 2;
  const offsetY = -92.26 / 2;

  return (
    <group rotation={[Math.PI, 0, 0]} scale={[scale, scale, scale]}>
      {parsedData.map((item, index) => (
        <group key={index} position={[offsetX, offsetY, 0]}>
          {item.shapes.map((shape, shapeIndex) => (
            <mesh key={shapeIndex} castShadow receiveShadow>
              <extrudeGeometry args={[shape, extrudeSettings(item.depth)]} />
              <meshStandardMaterial
                color={item.color}
                roughness={index === 0 ? 0.15 : 0.05}
                metalness={index === 0 ? 0.8 : 0.3}
                emissive={item.emissive}
                emissiveIntensity={item.emissiveIntensity}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
