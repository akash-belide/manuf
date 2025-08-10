import * as THREE from 'three';
import { Text } from 'troika-three-text';

export class VRKeyboard {
    constructor(scene) {
        this.scene = scene;
        this.currentInput = '';
        this.onSubmit = null;
        this.keyboardGroup = new THREE.Group();
        this.keys = [];
        this.displayText = null;
        
        this.setupKeyboard();
        this.setupDisplayText();
        
        scene.add(this.keyboardGroup);
    }

    setupDisplayText() {
        this.displayText = new Text();
        this.displayText.fontSize = 0.1;
        this.displayText.font = 'assets/SpaceMono-Bold.ttf';
        this.displayText.color = 0xffffff;
        this.displayText.position.set(0, 1.4, -1);
        this.displayText.anchorX = 'center';
        this.displayText.anchorY = 'middle';
        this.displayText.text = 'Order ID: _';
        this.displayText.sync();
        this.scene.add(this.displayText);
    }

    setupKeyboard() {
        // Position the keyboard at a comfortable height and distance
        this.keyboardGroup.position.set(0, 1.2, -0.8);
        this.keyboardGroup.rotation.x = -0.3; // Tilt for better visibility

        // Create number keys (0-9)
        const keySize = 0.06;
        const spacing = 0.07;
        const keysPerRow = 3;
        
        for (let i = 1; i <= 9; i++) {
            const x = ((i - 1) % keysPerRow - 1) * spacing;
            const y = (Math.floor((9 - i) / keysPerRow)) * spacing;
            
            this.createKey(x, y, i.toString(), keySize);
        }
        
        // Add 0 key
        this.createKey(0, -spacing, '0', keySize);
        
        // Add Enter key
        this.createKey(spacing, -spacing, 'Enter', keySize, 0x4CAF50);
        
        // Add Delete key
        this.createKey(-spacing, -spacing, 'Del', keySize, 0xff4444);
    }

    createKey(x, y, label, size, color = 0x444444) {
        // Create key background
        const geometry = new THREE.BoxGeometry(size, size, 0.01);
        const material = new THREE.MeshPhongMaterial({
            color: color,
            transparent: true,
            opacity: 0.9
        });
        const keyMesh = new THREE.Mesh(geometry, material);
        keyMesh.position.set(x, y, 0);

        // Create key label
        const text = new Text();
        text.text = label;
        text.fontSize = size * 0.5;
        text.font = 'assets/SpaceMono-Bold.ttf';
        text.color = 0xffffff;
        text.anchorX = 'center';
        text.anchorY = 'middle';
        text.position.copy(keyMesh.position);
        text.position.z += 0.006;
        text.sync();

        // Store key data for interaction
        this.keys.push({
            mesh: keyMesh,
            text: text,
            value: label
        });

        this.keyboardGroup.add(keyMesh);
        this.keyboardGroup.add(text);
    }

    handleControllerInteraction(controller) {
        if (!controller) return;

        const { gamepad, raySpace } = controller;

        // Create raycaster
        const raycaster = new THREE.Raycaster();
        const tempMatrix = new THREE.Matrix4();
        tempMatrix.identity().extractRotation(raySpace.matrixWorld);
        raycaster.ray.origin.setFromMatrixPosition(raySpace.matrixWorld);
        raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMatrix);

        // Check intersections with keys
        const intersects = [];
        this.keys.forEach(key => {
            const intersection = raycaster.intersectObject(key.mesh);
            if (intersection.length > 0) {
                intersects.push({ key, intersection: intersection[0] });
            }
        });

        // Handle the closest intersection
        if (intersects.length > 0) {
            // Sort by distance
            intersects.sort((a, b) => a.intersection.distance - b.intersection.distance);
            const { key } = intersects[0];

            // Highlight the key
            key.mesh.material.color.setHex(0x666666);

            // Check if trigger is pressed
            if (gamepad.buttons[0].pressed) {
                this.handleKeyPress(key.value);
                
                // Haptic feedback
                try {
                    gamepad.hapticActuators[0]?.pulse(0.5, 50);
                } catch (e) {
                    // Ignore if haptics not available
                }
            }
        } else {
            // Reset all key colors
            this.keys.forEach(key => {
                key.mesh.material.color.setHex(
                    key.value === 'Enter' ? 0x4CAF50 : 
                    key.value === 'Del' ? 0xff4444 : 
                    0x444444
                );
            });
        }
    }

    handleKeyPress(value) {
        switch (value) {
            case 'Enter':
                if (this.currentInput && this.onSubmit) {
                    this.onSubmit(this.currentInput);
                    this.currentInput = '';
                }
                break;
            case 'Del':
                this.currentInput = this.currentInput.slice(0, -1);
                break;
            default:
                if (this.currentInput.length < 5) { // Limit to 5 digits
                    this.currentInput += value;
                }
        }
        this.updateDisplay();
    }

    updateDisplay() {
        this.displayText.text = `Order ID: ${this.currentInput}${this.currentInput.length < 5 ? '_' : ''}`;
        this.displayText.sync();
    }

    setSubmitCallback(callback) {
        this.onSubmit = callback;
    }

    show() {
        this.keyboardGroup.visible = true;
        this.displayText.visible = true;
    }

    hide() {
        this.keyboardGroup.visible = false;
        this.displayText.visible = false;
    }
}

