const express = require('express');
const cors = require('cors');
require('dotenv').config()
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.woyzte5.mongodb.net/?retryWrites=true&w=majority`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    // Make collection global
    const productCollection = client.db('pagination').collection('products');

    // ROUTES HERE
    app.get('/products', async (req, res) => {
      const page = parseInt(req.query.page);
      const size = parseInt(req.query.size);
      console.log('pagination query', page, size)
      console.log('pagination qurey', req.query)
      const result = await productCollection.find().skip(page * size).limit(size).toArray();
      res.send(result);
    });

    app.get('/productsCount', async (req, res) => {
      const count = await productCollection.estimatedDocumentCount();
      res.send({ count });
    });

  } catch (err) {
    console.log(err);
  }
}
run();

app.get('/', (req, res) => {
  res.send("john is busy shopping");
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
