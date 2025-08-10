import { Text } from 'troika-three-text';
import { gsap } from 'gsap';

export class StatusDisplay {
    constructor(scene) {
        // Create main status text
        this.statusText = new Text();
        this.setupStatusText();
        scene.add(this.statusText);

        // Create order ID display
        this.orderIdText = new Text();
        this.setupOrderIdText();
        scene.add(this.orderIdText);
    }

    setupStatusText() {
        this.statusText.fontSize = 0.15;
        this.statusText.font = 'assets/SpaceMono-Bold.ttf';
        this.statusText.position.set(0, 0.67, -1.44);
        this.statusText.rotateX(-Math.PI / 3.3);
        this.statusText.color = 0x88ff88;
        this.statusText.anchorX = 'center';
        this.statusText.anchorY = 'middle';
        this.statusText.text = 'Type Order ID and press Enter';
        this.statusText.sync();
    }

    setupOrderIdText() {
        this.orderIdText = new Text();
        this.orderIdText.fontSize = 0.1;
        this.orderIdText.font = 'assets/SpaceMono-Bold.ttf';
        this.orderIdText.position.set(0, 0.87, -1.44);
        this.orderIdText.rotateX(-Math.PI / 3.3);
        this.orderIdText.color = 0xffa276;
        this.orderIdText.anchorX = 'center';
        this.orderIdText.anchorY = 'middle';
        this.orderIdText.text = '';
        this.orderIdText.sync();
    }

    updateStatus(orderId, status) {
        // Animate the status update
        gsap.to(this.statusText.position, {
            y: this.statusText.position.y - 0.1,
            duration: 0.2,
            ease: 'power2.out',
            onComplete: () => {
                this.statusText.text = status;
                this.orderIdText.text = `Order: ${orderId}`;
                this.statusText.sync();
                this.orderIdText.sync();
                
                gsap.to(this.statusText.position, {
                    y: 0.67,
                    duration: 0.3,
                    ease: 'bounce.out'
                });
            }
        });
    }

    showError(message) {
        const originalColor = this.statusText.color;
        this.statusText.color = 0xff0000;
        this.statusText.text = message;
        this.statusText.sync();

        setTimeout(() => {
            this.statusText.color = originalColor;
            this.statusText.text = 'Type Order ID and press Enter';
            this.statusText.sync();
        }, 2000);
    }
}
