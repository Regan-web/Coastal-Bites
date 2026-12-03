//making the buttons responsive 
const orderOnlineBtn = document.getElementById('primary-order-button');
const orderContainer = document.querySelector('.menu-container');
//const orderUssdBtn = document.getElementById('order-btn2');


orderOnlineBtn.addEventListener('click', async () => {
    window.location.href = '/login';

    
});

orderContainer.addEventListener('click', async (event) => {
if (event.target.classList.contains('order-btn')) {
    window.location.href = '/login';
}
});


//orderUssdBtn.addEventListener('click', () => {});

