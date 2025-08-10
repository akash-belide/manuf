// Handles keyboard input for order ID entry both in and out of VR
export class KeyboardInput {
    constructor() {
        this.currentOrderId = '';
        this.onOrderSubmit = null;
        this.inputElement = null;
        this.containerElement = null;
        this.isVRMode = false;
    }

    initialize() {
        // Create input container
        this.containerElement = document.createElement('div');
        this.containerElement.style.cssText = `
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
        this.inputElement = document.createElement('input');
        this.inputElement.type = 'text';
        this.inputElement.maxLength = 5;
        this.inputElement.style.cssText = `
            padding: 8px;
            font-size: 16px;
            border: none;
            border-radius: 5px;
            background: white;
            width: 120px;
            text-align: center;
        `;

        // Create submit button
        const submitButton = document.createElement('button');
        submitButton.textContent = 'Submit';
        submitButton.style.cssText = `
            padding: 8px 20px;
            background: #4CAF50;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
        `;
        submitButton.onmouseover = () => submitButton.style.background = '#45a049';
        submitButton.onmouseout = () => submitButton.style.background = '#4CAF50';

        // Add elements to container
        this.containerElement.appendChild(label);
        this.containerElement.appendChild(this.inputElement);
        this.containerElement.appendChild(submitButton);
        document.body.appendChild(this.containerElement);

        // Event listeners
        this.inputElement.addEventListener('keypress', (e) => {
            // Allow only numbers
            if (!/[0-9]/.test(e.key) && e.key !== 'Enter') {
                e.preventDefault();
            }
            // Submit on Enter
            if (e.key === 'Enter') {
                this.submitOrder();
            }
        });

        submitButton.addEventListener('click', () => this.submitOrder());

        // Global keyboard listener for VR mode
        document.addEventListener('keydown', (e) => {
            if (this.isVRMode) {
                if (/[0-9]/.test(e.key)) {
                    this.addDigit(e.key);
                } else if (e.key === 'Enter') {
                    this.submitOrder();
                } else if (e.key === 'Backspace') {
                    this.removeLastDigit();
                }
            }
        });
    }

    setVRMode(enabled) {
        this.isVRMode = enabled;
        this.containerElement.style.display = enabled ? 'none' : 'flex';
    }

    addDigit(digit) {
        if (this.currentOrderId.length < 5) {
            this.currentOrderId += digit;
            if (this.onOrderIdChange) {
                this.onOrderIdChange(this.currentOrderId);
            }
        }
    }

    removeLastDigit() {
        if (this.currentOrderId.length > 0) {
            this.currentOrderId = this.currentOrderId.slice(0, -1);
            if (this.onOrderIdChange) {
                this.onOrderIdChange(this.currentOrderId);
            }
        }
    }

    submitOrder() {
        const orderId = this.isVRMode ? this.currentOrderId : this.inputElement.value;
        if (orderId && this.onOrderSubmit) {
            this.onOrderSubmit(orderId);
            if (this.isVRMode) {
                this.currentOrderId = '';
                if (this.onOrderIdChange) {
                    this.onOrderIdChange('');
                }
            } else {
                this.inputElement.value = '';
            }
        }
    }

    setOrderSubmitCallback(callback) {
        this.onOrderSubmit = callback;
    }

    setOrderIdChangeCallback(callback) {
        this.onOrderIdChange = callback;
    }
}

