const express = require("express");

const Meal = require('./models/mealModel');

const app = express();
const db = require("./db");
app.use(express.json());

const mealsRoute = require('./routes/mealsRoute');
const userRoute = require('./routes/userRoute');
const ordersRoute = require('./routes/ordersRoute');


app.use('/api/meals/', mealsRoute);
app.use('/api/users/', userRoute);
app.use('/api/orders/', ordersRoute);

app.get("/", (req, res) => {
    res.send("Server working...");
});




const port = process.env.PORT || 5000;

app.listen(port, () => console.log(`Server running on port ${port}`));