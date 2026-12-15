import mongoose from "mongoose";

const linkRegex = /^https?:\/\/(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+(\/[a-zA-Z0-9._~:/?%#[\]@!$&'()*+,;=-]*)?#?$/;

const cardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  link: {
    type: String,
    required: true,
    validate: {
      validator: (value: string) => linkRegex.test(value),
      message: "no es una direccion web válida"
    }
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  likes: {
    type: [ mongoose.Schema.Types.ObjectId ],
    ref: "User",
    default: [],
  },
  createdAt:{
    type: Date,
    default: Date.now,
  }
});

const Card = mongoose.model("Card", cardSchema);

export default Card;