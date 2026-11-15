import { useEffect, useRef } from 'react';
import { createScene } from '../scene.js';
import { PALETTES, CAMERA } from '../config.js';

/* Owns the <canvas> and forwards React state to the scene's control API */
export default function SceneCanvas({ route, theme, motion, detail }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    const scene = createScene(canvasRef.current);
    sceneRef.current = scene;
    return () => scene.destroy();
  }, []);

  useEffect(() => { sceneRef.current?.setPalette(PALETTES[theme]); }, [theme]);
  useEffect(() => {
    sceneRef.current?.setCamera(CAMERA[route]);
    sceneRef.current?.pulse();
  }, [route]);
  useEffect(() => { sceneRef.current?.setMotion(motion); }, [motion]);
  useEffect(() => { sceneRef.current?.setDetail(detail); }, [detail]);

  return <canvas id="scene" ref={canvasRef} aria-hidden="true" />;
}
