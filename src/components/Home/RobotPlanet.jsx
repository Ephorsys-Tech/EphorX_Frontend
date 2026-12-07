
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

import "./RobotPlanet.css";
import {BugPlay, Code,Search, Sparkle, Star, Workflow, Zap } from "lucide-react";

export default function RobotPlanet() {
    const mountRef = useRef(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        // SCENE AND CAMERA
        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#172554");
        scene.fog = new THREE.FogExp2("#172554", 0.018);

        const camera = new THREE.PerspectiveCamera(
            45,
            container.clientWidth / container.clientHeight,
            0.1,
            100
        );

        camera.position.set(0, 0, 10);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;

        container.appendChild(renderer.domElement);

        // LIGHTING
        scene.add(new THREE.AmbientLight("#ffffff", 1.5));

        const mainLight = new THREE.DirectionalLight("#ffffff", 3);
        mainLight.position.set(4, 6, 5);
        scene.add(mainLight);

        const blueLight = new THREE.PointLight("#60a5fa", 50, 20);
        blueLight.position.set(-4, 2, -3);
        scene.add(blueLight);

        const rimLight = new THREE.PointLight("#bfdbfe", 35, 20);
        rimLight.position.set(4, 2, -4);
        scene.add(rimLight);

        // MATERIALS
        const whiteMaterial = new THREE.MeshStandardMaterial({
            color: "#f8fafc",
            metalness: 0.25,
            roughness: 0.28,
        });

        const blackMaterial = new THREE.MeshStandardMaterial({
            color: "#080d18",
            metalness: 0.5,
            roughness: 0.2,
        });

        const jointMaterial = new THREE.MeshStandardMaterial({
            color: "#cbd5e1",
            metalness: 0.65,
            roughness: 0.3,
        });

        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: "#ffffff",
            emissive: "#ffffff",
            emissiveIntensity: 2.5,
            roughness: 0.15,
        });

        const blueMaterial = new THREE.MeshStandardMaterial({
            color: "#60a5fa",
            emissive: "#2563eb",
            emissiveIntensity: 1.5,
        });

        // HELPER FUNCTIONS
        function addSphere(parent, material, position, scale) {
            const mesh = new THREE.Mesh(
                new THREE.SphereGeometry(1, 48, 32),
                material
            );

            mesh.position.set(...position);
            mesh.scale.set(...scale);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            parent.add(mesh);

            return mesh;
        }

        function addCylinder(
            parent,
            material,
            position,
            radiusTop,
            radiusBottom,
            height
        ) {
            const mesh = new THREE.Mesh(
                new THREE.CylinderGeometry(
                    radiusTop,
                    radiusBottom,
                    height,
                    32
                ),
                material
            );

            mesh.position.set(...position);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            parent.add(mesh);

            return mesh;
        }

        // ROBOT
        const robot = new THREE.Group();
        scene.add(robot);

        // HEAD
        const head = new THREE.Group();
        head.position.set(0, 0.85, 0);
        robot.add(head);

        addSphere(head, whiteMaterial, [0, 0, 0], [0.76, 0.59, 0.48]);

        addSphere(head, blackMaterial, [0, -0.035, 0.43], [0.59, 0.31, 0.075]);

        addSphere(head, eyeMaterial, [-0.24, -0.025, 0.495], [0.09, 0.17, 0.045]);
        addSphere(head, eyeMaterial, [0.24, -0.025, 0.495], [0.09, 0.17, 0.045]);

        addSphere(head, blackMaterial, [-0.75, 0, 0], [0.08, 0.19, 0.14]);
        addSphere(head, blackMaterial, [0.75, 0, 0], [0.08, 0.19, 0.14]);

        // LEFT ANTENNA
        const leftAntenna = new THREE.Group();
        leftAntenna.position.set(-0.36, 0.55, 0);
        head.add(leftAntenna);

        addCylinder(leftAntenna, blackMaterial, [0, 0.18, 0], 0.022, 0.022, 0.36);
        addSphere(leftAntenna, blackMaterial, [0, 0.37, 0], [0.045, 0.045, 0.045]);

        // RIGHT ANTENNA
        const rightAntenna = new THREE.Group();
        rightAntenna.position.set(0.36, 0.55, 0);
        head.add(rightAntenna);

        addCylinder(rightAntenna, blackMaterial, [0, 0.18, 0], 0.022, 0.022, 0.36);
        addSphere(rightAntenna, blackMaterial, [0, 0.37, 0], [0.045, 0.045, 0.045]);

        // BODY
        const body = new THREE.Group();
        body.position.set(0, -0.52, 0);
        robot.add(body);

        addSphere(body, whiteMaterial, [0, 0, 0], [0.59, 0.78, 0.44]);

        addCylinder(body, jointMaterial, [0, 0.72, 0], 0.15, 0.15, 0.2);

        addSphere(body, blueMaterial, [0, 0.12, 0.43], [0.055, 0.055, 0.025]);
        addSphere(body, jointMaterial, [0, -0.45, 0.35], [0.13, 0.045, 0.025]);

        // LEFT ARM
        const leftArm = new THREE.Group();
        leftArm.position.set(-0.57, 0.23, 0);
        body.add(leftArm);

        addSphere(leftArm, whiteMaterial, [0, 0, 0], [0.14, 0.31, 0.15]);
        addSphere(leftArm, jointMaterial, [0, -0.23, 0.03], [0.105, 0.11, 0.11]);

        // RIGHT ARM
        const rightArm = new THREE.Group();
        rightArm.position.set(0.57, 0.23, 0);
        body.add(rightArm);

        addSphere(rightArm, whiteMaterial, [0, 0, 0], [0.14, 0.31, 0.15]);
        addSphere(rightArm, jointMaterial, [0, -0.23, 0.03], [0.105, 0.11, 0.11]);

        // FLOATING PARTICLES
        const particleCount = 1100;
        const particlePositions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            particlePositions[i * 3] = (Math.random() - 0.5) * 20;
            particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
            particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }

        const particleGeometry = new THREE.BufferGeometry();

        particleGeometry.setAttribute(
            "position",
            new THREE.BufferAttribute(particlePositions, 3)
        );

        const particleMaterial = new THREE.PointsMaterial({
            color: "#bfdbfe",
            size: 0.025,
            transparent: true,
            opacity: 0.55,
            sizeAttenuation: true,
            depthWrite: false,
        });

        const particles = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(particles);

        // SHATTER TEXT
        const textCanvas = document.createElement("canvas");
        textCanvas.width = 1000;
        textCanvas.height = 220;

        const ctx = textCanvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 100px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("SYSTEM ONLINE", 500, 110);

        const pixels = ctx.getImageData(0, 0, 1000, 220).data;
        const textPoints = [];
        const velocities = [];

        for (let y = 0; y < 220; y += 5) {
            for (let x = 0; x < 1000; x += 5) {
                const alpha = pixels[(y * 1000 + x) * 4 + 3];

                if (alpha > 100) {
                    textPoints.push(
                        (x - 500) * 0.008,
                        (110 - y) * 0.008 - 2.7,
                        0
                    );

                    velocities.push(0, 0, 0);
                }
            }
        }

        const textGeometry = new THREE.BufferGeometry();
        const originalPositions = new Float32Array(textPoints);

        textGeometry.setAttribute(
            "position",
            new THREE.BufferAttribute(new Float32Array(textPoints), 3)
        );

        const textMaterial = new THREE.PointsMaterial({
            color: "#ffffff",
            size: 0.035,
            transparent: true,
            opacity: 0,
        });

        const shatterText = new THREE.Points(textGeometry, textMaterial);
        scene.add(shatterText);

        let shatterActive = false;
        let shatterTime = 0;

        function triggerShatter() {
            shatterActive = true;
            shatterTime = 0;
            textMaterial.opacity = 1;

            for (let i = 0; i < velocities.length; i += 3) {
                velocities[i] = (Math.random() - 0.5) * 0.12;
                velocities[i + 1] = (Math.random() - 0.5) * 0.12;
                velocities[i + 2] = (Math.random() - 0.5) * 0.12;
            }
        }

        // POINTER INTERACTION
        const targetRotation = new THREE.Vector2(0, 0);
        const pointer = new THREE.Vector2();
        const raycaster = new THREE.Raycaster();

        let isHoveringRobot = false;

        function onPointerMove(event) {
            const rect = renderer.domElement.getBoundingClientRect();

            pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

            targetRotation.y = pointer.x * 0.32;
            targetRotation.x = pointer.y * 0.15;

            raycaster.setFromCamera(pointer, camera);

            const intersects = raycaster.intersectObject(robot, true);
            const hovering = intersects.length > 0;

            if (hovering && !isHoveringRobot) {
                triggerShatter();
            }

            isHoveringRobot = hovering;
        }

        function onPointerLeave() {
            isHoveringRobot = false;
            targetRotation.set(0, 0);
        }

        renderer.domElement.addEventListener("pointermove", onPointerMove);
        renderer.domElement.addEventListener("pointerleave", onPointerLeave);

        // RESPONSIVE POSITION
        function updateResponsivePosition() {
            const width = container.clientWidth;

            if (width > 700) {
                robot.position.set(0, -0.5, 0);
                robot.scale.set(1.1, 1.1, 1.1);
            } else {
                robot.position.set(0, -2.8, 0);
                robot.scale.set(0.65, 0.65, 0.65);
            }
        }

        // ANIMATION
        const timer = new THREE.Timer();
        let animationFrame;

        function animate() {
            animationFrame = requestAnimationFrame(animate);

            timer.update();
            const elapsed = timer.getElapsed();
            const isMobile = container.clientWidth <= 700;

            if (isMobile) {
                robot.position.set(0, -2.8, 0);

                // Gentle side-to-side movement
                robot.rotation.y = Math.sin(elapsed * 0.5) * 0.18;

                // Slight natural body movement
                robot.rotation.x = Math.sin(elapsed * 0.7) * 0.025;
                robot.rotation.z = Math.sin(elapsed * 0.4) * 0.02;
            } else {
                // Desktop robot stays centered
                robot.rotation.y += (targetRotation.y - robot.rotation.y) * 0.04;
                robot.rotation.x += (targetRotation.x - robot.rotation.x) * 0.04;

                robot.rotation.z = Math.sin(elapsed * 0.8) * 0.025;

                head.rotation.z = Math.sin(elapsed * 1.1) * 0.035;
                head.rotation.y = Math.sin(elapsed * 0.7) * 0.06;

                body.scale.y = 1 + Math.sin(elapsed * 2) * 0.012;

                leftArm.rotation.z = Math.sin(elapsed * 1.5) * 0.12;
                rightArm.rotation.z = -Math.sin(elapsed * 1.5) * 0.12;

                leftAntenna.rotation.z = Math.sin(elapsed * 1.5) * 0.04;
                rightAntenna.rotation.z = -Math.sin(elapsed * 1.5) * 0.04;
            }

            particles.rotation.y = elapsed * 0.008;

            if (shatterActive) {
                shatterTime += 0.016;

                const positions = textGeometry.attributes.position.array;

                for (let i = 0; i < positions.length; i += 3) {
                    positions[i] += velocities[i];
                    positions[i + 1] += velocities[i + 1];
                    positions[i + 2] += velocities[i + 2];

                    velocities[i + 1] -= 0.0008;
                }

                textGeometry.attributes.position.needsUpdate = true;

                textMaterial.opacity = Math.max(0, 1 - shatterTime * 0.55);

                if (shatterTime > 1.8) {
                    shatterActive = false;
                    textMaterial.opacity = 0;
                    positions.set(originalPositions);
                    textGeometry.attributes.position.needsUpdate = true;
                }
            }

            renderer.render(scene, camera);
        }

        // RESIZE
        function onResize() {
            const width = container.clientWidth;
            const height = container.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();

            updateResponsivePosition();

            renderer.setSize(width, height);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        }

        window.addEventListener("resize", onResize);

        onResize();
        animate();

        // CLEANUP
        return () => {
            cancelAnimationFrame(animationFrame);
            window.removeEventListener("resize", onResize);

            renderer.domElement.removeEventListener("pointermove", onPointerMove);
            renderer.domElement.removeEventListener("pointerleave", onPointerLeave);

            timer.dispose();

            scene.traverse((object) => {
                if (object.geometry) object.geometry.dispose();

                if (object.material) {
                    const materials = Array.isArray(object.material)
                        ? object.material
                        : [object.material];

                    materials.forEach((material) => material.dispose());
                }
            });

            renderer.dispose();

            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    
    }, []);

    return (
        <div className="aura-page">
            <div ref={mountRef} className="robot-canvas" />

            <section className="aura-info">
                <div className="aura-layout">

                    {/* LEFT CARDS */}
                    <div className="aura-column aura-left">
                        <div className="aura-heading">
                            <span className="heading-line"></span>
                            <h2>Build with AI</h2>
                        </div>

                        <div className="aura-feature">
                            <div className="aura-icon"><Code size={15}/></div>
                            <div>
                                <h3>Code Generation</h3>
                                <p>Generate code and build components faster.</p>
                            </div>
                        </div>

                        <div className="aura-feature">
                            <div className="aura-icon"><Search size={15}/></div>
                            <div>
                                <h3>Smart Debugging</h3>
                                <p>Find errors and get intelligent solutions.</p>
                            </div>
                        </div>

                        <div className="aura-feature">
                            <div className="aura-icon"><Star size={15}/></div>
                            <div>
                                <h3>AI Code Assistance</h3>
                                <p>Get coding suggestions, explanations and helpful solutions while developing.</p>
                            </div>
                        </div>

                        <div className="aura-feature">
                            <div className="aura-icon"><Workflow size={15}/></div>
                            <div>
                                <h3>Workflow Automation</h3>
                                <p>Automate repetitive tasks and make your development workflow smoother.</p>
                            </div>
                        </div>
                    </div>

                    {/* CENTER TITLE */}
                    <div className="aura-center-title">
                        <div className="aura-tag">AI POWERED DEVELOPMENT</div>
                        <h1>Build Smarter.<br />Create with <span>AI.</span></h1>
                        <p>AI meets human creativity.</p>
                    </div>

                    {/* RIGHT CARDS */}
                    <div className="aura-column aura-right">
                        <div className="aura-heading">
                            <span className="heading-line"></span>
                            <h2>Developer Tools</h2>
                        </div>

                        <div className="aura-feature">
                            <div className="aura-icon"><BugPlay size={15}/></div>
                            <div>
                                <h3>Automated Testing</h3>
                                <p>Improve software quality with smart testing.</p>
                            </div>
                        </div>

                        <div className="aura-feature">
                            <div className="aura-icon"><Sparkle size={15} /></div>
                            <div>
                                <h3>AI Code Assistance</h3>
                                <p>Get coding suggestions, explanations and helpful solutions while developing.</p>
                            </div>
                        </div>

                        <div className="aura-feature">
                            <div className="aura-icon"><Workflow size={15}/></div>
                            <div>
                                <h3>Workflow Automation</h3>
                                <p>Automate repetitive tasks and make your development workflow smoother.</p>
                            </div>
                        </div>

                        <div className="aura-feature">
                            <div className="aura-icon"><Zap size={15}/></div>
                            <div>
                                <h3>Productivity</h3>
                                <p>Save time and focus on creative ideas.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="aura-bottom">
                    <strong>AI + HUMAN CREATIVITY</strong>
                </div>
            </section>

            <div className="aura-hint">
                MOVE YOUR CURSOR · EXPLORE AI
            </div>

        </div>
    );
}
