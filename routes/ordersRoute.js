const express = require("express");
const router = express.Router();
const {v4 : uuidv4} = require("uuid");
const Order = require("../models/orderModel");
const stripe = require("stripe")("sk_test_51Nn3kaAyvGhGYWANfMlzdzxFKnGg8ax2vdh53YPAdoJCw7dBxK7v3akcO7VLQahJ1SrdyC5ntpsQuQQt0sVT2kuG00MTeCvkgO");


router.post("/placeorder", async(req, res) =>{

    const {token, subtotal, currentUser, cartItems} = req.body;
 

    try {
         
        const customer = await stripe.customers.create({
            email : token.email,
            source : token.id
        })
        const payment = await stripe.charges.create({
            amount : subtotal * 100,
            currency : 'eur',
            customer : customer.id,
            receipt_email : token.email
        },{
            idempotencyKey : uuidv4()
        })

        if(payment){

            const neworder = new Order({
                name : currentUser.name,
                email : currentUser.email,
                userid : currentUser._id,
                orderItems : cartItems,
                orderAmount : subtotal,
                shippingAddress : {
                    street : token.card.address_line1,
                    city : token.card.address_city,
                    country : token.card.address_country,
                    pincode : token.card.address_zip
                },
                transactionId : payment.source.id
            })
            
            neworder.save();

            res.send('Narudžba uspješna');
        }
        else{
            res.send('Greška pri plaćanju');
        }

    } catch (error) {
        return res.status(400).json({message: 'Greška pri dohvaćanju ' + error});
    }

});


router.post("/getuserorders", async(req, res) => {

    const {userid} = req.body;

    try {
        
        const orders = await Order.find({ userid: userid }).sort({ createdAt: -1 });
        res.send(orders);

    } catch (error) {
        return res.status(400).json({ message: 'Greška'});
    }
});

module.exports = router;