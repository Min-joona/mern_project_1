import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';

interface AntiGravityWrapperProps {
    children: React.ReactNode;
    className?: string;
    intensity?: number;
}

const AntiGravityWrapper: React.FC<AntiGravityWrapperProps> = ({
    children,
    className = "",
    intensity = 0.005
}) => {
    const sceneRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<Matter.Engine | null>(null);

    useEffect(() => {
        if (!sceneRef.current) return;

        // Create engine
        const engine = Matter.Engine.create();
        engine.gravity.y = 0; // Disable default gravity
        engineRef.current = engine;

        const width = sceneRef.current.clientWidth;
        const height = sceneRef.current.clientHeight;

        // Create renderer (optional for debugging, but we'll use it to handle the loop if needed)
        // For React components, we mostly want the physics engine to update the DOM positions

        const runner = Matter.Runner.create();
        Matter.Runner.run(runner, engine);

        // Create boundaries
        const thickness = 100;
        const walls = [
            Matter.Bodies.rectangle(width / 2, -thickness / 2, width, thickness, { isStatic: true }),
            Matter.Bodies.rectangle(width / 2, height + thickness / 2, width, thickness, { isStatic: true }),
            Matter.Bodies.rectangle(-thickness / 2, height / 2, thickness, height, { isStatic: true }),
            Matter.Bodies.rectangle(width + thickness / 2, height / 2, thickness, height, { isStatic: true }),
        ];
        Matter.World.add(engine.world, walls);

        // In a real implementation with React, we'd map child elements to physics bodies
        // and use an animation loop to update their CSS transforms.

        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const bodies = Matter.Composite.allBodies(engine.world);

            bodies.forEach(body => {
                if (body.isStatic) return;

                const force = {
                    x: (clientX - body.position.x) * intensity * 0.1,
                    y: (clientY - body.position.y) * intensity * 0.1
                };
                Matter.Body.applyForce(body, body.position, force);
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            Matter.Engine.clear(engine);
            Matter.Runner.stop(runner);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [intensity]);

    return (
        <div ref={sceneRef} className={`relative overflow-hidden w-full h-full ${className}`}>
            {children}
        </div>
    );
};

export default AntiGravityWrapper;
