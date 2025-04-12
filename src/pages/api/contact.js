import { MongoClient } from 'mongodb';

async function handler(req, res) {
  if (req.method === "POST") {
    const { email, name, message } = req.body;
    if (
      !email ||
      !email.includes("@") ||
      !name ||
      !name.trim() === "" ||
      !message ||
      !message.trim() === ""
    ) {
      return res
        .status(400)
        .json({ message: "Please provide all the required fields" });
    }

    const newMessage = {
      email,
      name,
      message,
    };

    let client;
    console.log("process.env.MONGO_CLIENT", process.env.MONGO_CLIENT)
    const connectionString = process.env.MONGO_CLIENT;

    try {
      client = await MongoClient.connect(connectionString);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: 'Could not connect to database.' });
      return;
    }

    const db = client.db();

    try {
      const result = await db.collection('messages').insertOne(newMessage);
      newMessage.id = result.insertedId;
    } catch (error) {
      client.close();
      res.status(500).json({ message: 'Storing message failed!' });
      return;
    }

    client.close();

    res
      .status(201)
      .json({ message: 'Successfully stored message!', message: newMessage });
  }


}


export default handler;
