import { useEffect, useRef, useState, useCallback } from 'react';
import * as CANNON from 'cannon-es';

export const useGravityPhysics = () => {
    const world = useRef<CANNON.World>(new CANNON.World());
    const bodies = useRef<Map<string, { body: CANNON.Body, element: HTMLElement }>>(new Map());
    const mouse = useRef<CANNON.Vec3>(new CANNON.Vec3(0, 0, 0));
    const [gravityEnabled, setGravityEnabled] = useState(false);

    useEffect(() => {
        world.current.gravity.set(0, 0, 0);

        const animate = () => {
            world.current.step(1 / 60);

            bodies.current.forEach(({ body, element }) => {
                if (gravityEnabled) {
                    const centeringForce = body.position.negate().scale(1);
                    body.applyForce(centeringForce, body.position);

                    const dist = body.position.distanceTo(mouse.current);
                    if (dist < 300) {
                        const force = body.position.vsub(mouse.current).unit().scale(1000 * (1 - dist / 300));
                        body.applyForce(force, body.position);
                    }
                }

                const x = body.position.x;
                const y = -body.position.y;
                const r = body.quaternion.z * 10;

                element.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${r}deg)`;
            });
            requestAnimationFrame(animate);
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.current.set(e.clientX - window.innerWidth / 2, - (e.clientY - window.innerHeight / 2), 0);
        };

        window.addEventListener('mousemove', handleMouseMove);
        const id = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(id);
        };
    }, [gravityEnabled]);

    const addElement = useCallback((id: string, element: HTMLElement) => {
        if (bodies.current.has(id)) return;

        const rect = element.getBoundingClientRect();
        const body = new CANNON.Body({
            mass: 0.1,
            shape: new CANNON.Box(new CANNON.Vec3(rect.width / 2, rect.height / 2, 10)),
            position: new CANNON.Vec3(rect.left + rect.width / 2 - window.innerWidth / 2, -(rect.top + rect.height / 2 - window.innerHeight / 2), 0),
            linearDamping: 0.9,
            angularDamping: 0.9,
        });

        world.current.addBody(body);
        bodies.current.set(id, { body, element });
    }, []);

    return { addElement, setGravityEnabled };
};
