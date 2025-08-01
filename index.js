
// index.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@omicronx.oj2lwua.mongodb.net/?retryWrites=true&w=majority`;
const client = new MongoClient(uri, {
  serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true },
});

async function run() {
  try {
    await client.connect();
    const plantCollection = client.db("plantDB").collection("plants");

    // CREATE
    app.post('/plants', async (req, res) => {
      const newPlant = req.body;
      try {
        const result = await plantCollection.insertOne(newPlant);
        res.status(201).json(result.ops?.[0] || result); // returns saved doc
      } catch {
        res.status(500).json({ error: "Failed to save plant" });
      }
    });

    // READ all
    app.get('/plants', async (req, res) => {
      const plants = await plantCollection.find().toArray();
      res.json(plants);
    });

    // READ one by ID
    app.get('/plants/:id', async (req, res) => {
      const { id } = req.params;
      const plant = await plantCollection.findOne({ _id: new ObjectId(id) });
      if (!plant) return res.status(404).json({ error: "Plant not found" });
      res.json(plant);
    });

    // UPDATE
    app.put('/plants/:id', async (req, res) => {
      const { id } = req.params;
      const updated = req.body;
      const result = await plantCollection.updateOne(
        { _id: new ObjectId(id) },
        { $set: updated }
      );
      res.json({ modifiedCount: result.modifiedCount });
    });

    // DELETE
    app.delete('/plants/:id', async (req, res) => {
      const { id } = req.params;
      const result = await plantCollection.deleteOne({ _id: new ObjectId(id) });
      res.json({ deletedCount: result.deletedCount });
    });

    await client.db("admin").command({ ping: 1 });
    console.log("✅ MongoDB connected, server listening on port", port);
  } catch (err) {
    console.error("Startup error:", err);
  }
}
run().catch(console.error);

app.get('/', (req, res) => res.send('Plant Server Running'));
app.listen(port);



















// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();
// const { MongoClient, ServerApiVersion } = require('mongodb');

// const app = express();
// const port = process.env.PORT || 3000;

// app.use(cors());
// app.use(express.json());

// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@omicronx.oj2lwua.mongodb.net/?retryWrites=true&w=majority&appName=OmicronX`;

// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// async function run() {
//   try {
//     await client.connect();

//     const plantsCollection = client.db('plantDB').collection('plants')

//     const plantCollection = client.db("plantDB").collection("plants");

//     // ✅ Save plant to MongoDB
//     app.post('/plants', async (req, res) => {
//       const newPlant = req.body;
//       const result = await plantsCollection.insertOne(newPlant);
//       res.send(result);
//       try {
//         const result = await plantCollection.insertOne(newPlant);
//         res.status(200).json(result);
//       } catch (err) {
//         console.error("Error saving plant:", err);
//         res.status(500).json({ error: "Failed to save plant" });
//       }
//     });

//     await client.db("admin").command({ ping: 1 });
//     console.log("✅ Connected to MongoDB");
//   } catch (err) {
//     console.error("MongoDB connection error:", err);
//   }
// }
// run().catch(console.dir);

// app.get('/', (req, res) => {
//   res.send('plant is raising');
// });

// app.listen(port, () => {
//   console.log(`🌱 Plant server is running on port ${port}`);
// });

