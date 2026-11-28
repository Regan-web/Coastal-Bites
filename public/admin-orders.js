const receivedCount = document.getElementById('received-orders');
const pendingCount = document.getElementById('pending-orders');
const completedCount = document.getElementById('completed-orders');
const orderList = document.getElementById('order-list');

const networkList = document.getElementById('network-list');
const logoutLink = document.querySelector('.nav-link');


let receivedOrders = [];
let pendingOrders = [];
let completedOrders = [];





const updateOrders= async () => {
  
const updateOrders = async () => {
    try {
        const response = await fetch('/customer/orders');

        if (!response.ok) {
            console.log('Failed to fetch orders:', response.status);
            return;
        }

        const orders = await response.json();

        receivedCount.innerHTML = orders.length;

        const pendingOrders = orders.filter(order => order.status === 'pending');
        const preparingOrders = orders.filter(order => order.status === 'preparing');
        const completedOrders = orders.filter(order => order.status === 'completed');

        pendingCount.innerHTML = pendingOrders.length;

        orderList.innerHTML = '';

        orders.forEach((order) => {
            const listHTML = `
                <tr>
                    <td>${order.id}</td>
                    
                    <td>${order.user_id}</td>
                    <td>KSh ${order.total}</td>
                    <td>${order.channel}</td>
                    <td>${order.order_date}</td>
                    <td>${order.status}</td>
                    <td><button class="update">Update</button></td>
                </tr>
            `;

            orderList.innerHTML += listHTML;
        });

    } catch (error) {
        console.log(error);
    }
};

updateOrders();

       }

updateOrders();