import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const uri = process.env.MONGODB_URI;

if(!uri) {
  throw new Error("MONGODB_URI is not defined in the environment variables.");
}  

const client = new MongoClient(uri);
const db = client.db(process.env.DB_NAME || "PercelPro");

export const auth = betterAuth({
   emailAndPassword: {
   enabled: true,
  },
  database: mongodbAdapter(db, {
    client,
  }),
});
