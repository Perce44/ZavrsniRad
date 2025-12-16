const mongoose = require("mongoose");

var mongoURL = 'mongodb+srv://<username>:<password>@cluster0.qgx1r40.mongodb.net/<route>'

mongoose.connect(mongoURL, {useUnifiedTopology: true, useNewUrlParser: true})

var db = mongoose.connection

db.on('connected', () => {
    console.log('Mongo db connection successfull');
})

db.on('error', () => {
    console.log('Mongo db connection failed');
})

module.exports = mongoose;