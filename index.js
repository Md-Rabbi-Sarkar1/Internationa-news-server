const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion,} = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// rabbisarkars
// bcNYC6g87p0UfN4A


const uri = "mongodb+srv://rabbisarkars:bcNYC6g87p0UfN4A@cluster0.bvoz6tk.mongodb.net/?retryWrites=true&w=majority";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const newses = client.db('newsDB').collection('newses')


    app.get('/newses',async(req,res) =>{
        const cursor=newses.find()
        const result = await cursor.toArray()
        res.send(result);
    })
    app.get('/newses/:id',(req,res) => {
        const id = req.params.id;
        console.log(id)
       const news = newses?.find(news=> news._id==id);
       res.send(news);
    })

    app.get('/newsesCount', async (req, res) => {
      const count = await newses.estimatedDocumentCount();
      res.send({count});
    })

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get ('/',(req,res) => {
    res.send ('connected international news ')
})

app.listen(port,() => {
    console.log(`listen on port:${port}`)
})