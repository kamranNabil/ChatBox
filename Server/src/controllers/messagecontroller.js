import Message from "../models/message.js";

// Send a new message
export const sendMessage = async (req, res) => {

  try {
    const { text } = req.body;
    console.log("text",text)
    const newMessage = new Message({ text });
    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ error: "Failed to save message" });
  }
};

// ✅ Get all messages
export const getMessages = async (req, res) => {

  try {
    const messages = await Message.find().sort({ createdAt: -1 }); // latest first
    console.log("mess",messages)
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
};
