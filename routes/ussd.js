const express = require('express');
const router = express.Router();
const pool = require('../database/db');
router.post('/', async (req, res) => {
    const { text = '', phoneNumber } = req.body;
    let response = '';

    const meals = {
        '1': { name: 'Mutton Biryani', price: 800 },
        '2': { name: 'Grilled Fish', price: 600 },
        '3': { name: 'Nyama Choma', price: 1000 },
        '4': { name: 'Beef Pilau', price: 750 }
    };

    // Main menu
    if (text === '') {
        response = `
        CON Welcome to Coastal-Bites
        1. Order a Meal
        2.Track your order
        3.Report a complain/review
        `;
    }

    // Meal selection
    else if (text === '1') {
        response = `
        CON Choose your meal
        1. Mutton Biryani - KSh 800
        2. Grilled Fish - KSh 600
        3. Nyama Choma - KSh 1000
        4. Beef Pilau - KSh 750
        `;
    }

    // Place order
    else if (text.startsWith('1*')) {
        const choice = text.split('*')[1];
        const meal = meals[choice];

        if (!meal) {
            response = 'END Invalid meal selection.';
        } else {
            try {
                const result = await pool.query(
                    `INSERT INTO orders
                    (user_id, item, total, channel, status)
                    SELECT id, $2, $3, $4, $5
                    FROM users
                    WHERE phone = $1
                    RETURNING id`,
                    [
                        phoneNumber,
                        meal.name,
                        meal.price,
                        'ussd',
                        'pending'
                    ]
                );

                if (result.rowCount === 0) {
                    response = 'END Your phone number is not registered. Please register on our website first.';
                } else {
                    response = `
                    END Order placed successfully!
                    Meal: ${meal.name}
                    Total: KSh ${meal.price}
                    Status: Pending
                    Thank you for choosing Coastal-Bites!
                    `;
                }

            } catch (error) {
                console.error(error);
                response = 'END Unable to place your order. Please try again.';
            }
        }
    }

    else {
        response = 'END Invalid selection. Please try again.';
    }

    res.status(200).send(response);
});

module.exports = router;
