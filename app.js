const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const {Sequelize , DataTypes} = require("sequelize");

// Middleware to parse JSON bodies
app.use(express.json());

const cors = require('cors');
app.use(cors());

const Db = new Sequelize('shopstore', 'root', 'Sanoj@500r7', {
  host: 'localhost',
  dialect: 'mysql',
  
});
const User = Db.define('product', {
    itemName: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.FLOAT, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    quantity: { type: DataTypes.INTEGER, allowNull: false },

});
User.sync({alter : true}).then(() => {
    console.log('Product table created successfully!');
}).catch((error) => {
    console.error('Error creating Product table:', error);
});

Db.authenticate().then(() => {
  console.log('Connection has been established successfully.');
}).catch(err => {
  console.error('Unable to connect to the database:', err);
});


app.post('/addproduct', async (req, res) => {
    
  try {
    const { itemName, price, description, quantity } = req.body;
    const newProduct = await User.create({ itemName, price, description, quantity });
    console.log('New product added:', newProduct.toJSON());
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add product' });
  }
});

app.get('/products', async (req, res) => {
  try {
    const products = await User.findAll();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  } 
}); 





app.get('/', (req, res) => {
  res.send('Hello World!');
}
);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
