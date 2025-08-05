const mongoose =require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/BusRoute");
mongoose.set('strictQuery', false);


const Schema = mongoose.Schema;

// Define the schema for the data
const BusSchema = new Schema({
    Busname: {
        type: String,
        required: true
    },
    Bustype: {
        type: String
        
    },
    Routes: [String]
      
    
    
     
        
    
});

// Create a model using the schema
const Product = mongoose.model('Product', BusSchema);

module.exports = Product;
