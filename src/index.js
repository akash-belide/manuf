import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { init } from './init.js';
import { OrderService } from './services/orderService.js';
import { StatusDisplay } from './vr/statusDisplay.js';

let statusDisplay;
let inputField;

function createInputField() {
    // Create input container
    const container = document.createElement('div');
    container.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 1000;
        background: rgba(0, 0, 0, 0.7);
        padding: 20px;
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
    `;

    // Create label
    const label = document.createElement('label');
    label.textContent = 'Enter Order ID:';
    label.style.cssText = `
        color: white;
        font-family: Arial, sans-serif;
    `;

    // Create input field
    inputField = document.createElement('input');
    inputField.type = 'text';
    inputField.style.cssText = `
        padding: 8px;
        font-size: 16px;
        border: none;
        border-radius: 5px;
        background: white;
        width: 200px;
    `;

    // Add elements to container
    container.appendChild(label);
    container.appendChild(inputField);
    document.body.appendChild(container);

    // Handle input submission
    inputField.addEventListener('keypress', async (e) => {
        if (e.key === 'Enter' && inputField.value.trim()) {
            const orderId = inputField.value.trim();
            
            try {
                const response = await OrderService.getOrderStatus(orderId);
                statusDisplay.updateStatus(response.orderId, response.status);
            } catch (error) {
                statusDisplay.updateStatus(orderId, "Not found");
            }
            inputField.value = ''; // Clear input after submission
        }
    });
}

function setupScene({ scene, camera, renderer, player, controllers }) {
    // Load the manufacturing environment model
    const gltfLoader = new GLTFLoader();
    gltfLoader.load('assets/manuf.glb', (gltf) => {
        scene.add(gltf.scene);
    });

    // Initialize status display
    statusDisplay = new StatusDisplay(scene);
    
    // Create input field
    createInputField();
}

function onFrame(delta, time, { scene, camera, renderer, player, controllers }) {
    // No frame updates needed for keyboard input
}

init(setupScene, onFrame);