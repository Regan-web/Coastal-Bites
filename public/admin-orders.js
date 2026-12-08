const receivedCount = document.getElementById('received-orders');
const pendingCount = document.getElementById('pending-orders');
const completedCount = document.getElementById('completed-orders');
const orderList = document.getElementById('order-list');

const networkList = document.getElementById('network-list');
const logoutLink = document.querySelector('.nav-link');

//importing the refresh token function
import {refreshToken} from './refreshTokenFe.js';


let receivedOrders = [];
let pendingOrders = [];
let completedOrders = [];





const updateOrders= async () => {
  
const updateOrders = async () => {
    try {
        let response = await fetch('/customer/orders',{
            method: 'GET',
            credentials: 'include'
        });
       
        const orders = await response.json();
        

        if (!response.ok) {
            console.log('Failed to fetch orders:', response.status);
            return;
        }

        //checking if the access token has expired 
        if(orders.message === 'Access token has expired'){

            const refresh = await refreshToken();

            if(refresh){
             //retrying the old request again;
            response = await fetch('/customer/orders',{

            method: 'GET',
            credentials: 'include'

             });
            } else {

            //logging the user out if the refresh fails
            return window.location.href = '/login';
            }
        }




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

//logging out the admin in admin's dashboard page
const logOutBtn = document.querySelector('.header-logout-btn');

logOutBtn.addEventListener('click' , async () => {
    //sending a request to logout the user 
    const response = await fetch('/logout', {
        method: 'POST',
        credentials: 'include'
    });

    const data = await response.json();

    window.location.href = data.redirect;
});


//logging out the admin in the admin's orders page
const logOutBtn2 = document.querySelector('.header-logout-btn');

logOutBtn2.addEventListener('click', async() => {
        const response = await fetch('/logout', {
        method: 'POST',
        credentials: 'include'
    });

    const data = await response.json();

    window.location.href = data.redirect;
});


//logging the user out using the logout sidebar link 
const logOutLink = document.getElementById('logout-sb-link');
logOutLink.addEventListener('click' , async () => {
     const response = await fetch('/logout', {
        method: 'POST',
        credentials: 'include'
    });

    const data = await response.json();

    window.location.href = data.redirect;
});