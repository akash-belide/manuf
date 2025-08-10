// Service to handle order status API calls
const API_BASE_URL = 'http://localhost:3000/api'; // Change this to match your backend URL

export class OrderService {
    static async getOrderStatus(orderId) {
        try {
            const response = await fetch(`${API_BASE_URL}/orders/${orderId}/status`);
            if (!response.ok) {
                throw new Error(`Failed to fetch order status: ${response.statusText}`);
            }
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching order status:', error);
            throw error;
        }
    }

    // Mock method for testing without a backend
    static async getMockOrderStatus(orderId) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        return {
            orderId: orderId,
            status: "Pressing Complete" // You can randomize this for testing
        };
    }
}