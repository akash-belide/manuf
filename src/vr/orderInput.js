import * as THREE from 'three';
import { Text } from 'troika-three-text';
import { XR_BUTTONS } from 'gamepad-wrapper';

export class OrderInput {
    constructor(scene) {
        this.currentOrderId = '';
        this.isInputActive = false;
        this.onOrderSubmit = null;

        // Create input display text
        this.inputText = new Text();
        this.setupInputText();
        scene.add(this.inputText);

        // Create instruction text
        this.instructionText = new Text();
        this.setupInstructionText();
        scene.add(this.instructionText);
    }

    setupInputText() {
        this.inputText.fontSize = 0.1;
        this.inputText.font = 'assets/SpaceMono-Bold.ttf';
        this.inputText.position.set(0, 1.6, -1);
        this.inputText.color = 0xffffff;
        this.inputText.anchorX = 'center';
        this.inputText.anchorY = 'middle';
        this.inputText.text = 'Order ID: _';
        this.inputText.sync();
    }

    setupInstructionText() {
        this.instructionText.fontSize = 0.05;
        this.instructionText.font = 'assets/SpaceMono-Bold.ttf';
        this.instructionText.position.set(0, 1.7, -1);
        this.instructionText.color = 0x88ff88;
        this.instructionText.anchorX = 'center';
        this.instructionText.anchorY = 'middle';
        this.instructionText.text = 'Press LEFT trigger to enter Order ID';
        this.instructionText.sync();
    }

    handleControllerInput(controller) {
        if (!controller) return;

        const { gamepad } = controller;
        
        // Toggle input mode with trigger
        if (gamepad.getButtonClick(XR_BUTTONS.TRIGGER)) {
            if (!this.isInputActive) {
                this.isInputActive = true;
                this.instructionText.text = 'Press A/X for numbers, B/Y to submit';
                this.instructionText.sync();
            }
        }

        // Handle number input (A/X button)
        if (this.isInputActive && gamepad.getButtonClick(XR_BUTTONS.A)) {
            this.addDigit();
        }

        // Handle submit (B/Y button)
        if (this.isInputActive && gamepad.getButtonClick(XR_BUTTONS.B)) {
            this.submitOrder();
        }
    }

    addDigit() {
        if (this.currentOrderId.length < 5) {
            const nextDigit = Math.floor(Math.random() * 10).toString();
            this.currentOrderId += nextDigit;
            this.updateDisplay();
        }
    }

    updateDisplay() {
        this.inputText.text = `Order ID: ${this.currentOrderId}_`;
        this.inputText.sync();
    }

    submitOrder() {
        if (this.currentOrderId && this.onOrderSubmit) {
            this.onOrderSubmit(this.currentOrderId);
            this.currentOrderId = '';
            this.isInputActive = false;
            this.updateDisplay();
            this.instructionText.text = 'Press LEFT trigger to enter Order ID';
            this.instructionText.sync();
        }
    }

    setOrderSubmitCallback(callback) {
        this.onOrderSubmit = callback;
    }
}