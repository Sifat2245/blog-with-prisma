import express, {Application} from "express"
import { PostRouter } from "./modules/post/post.router"
import { auth } from "./lib/auth";
import { toNodeHandler } from "better-auth/node";
import cors from "cors";

const app: Application =  express()

app.use(express.json())
app.use(cors({
    origin: process.env.WEB_UR || "http://localhost:4000",
    credentials: true
}))
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use('/posts', PostRouter)

app.get('/', (req, res) =>[
    res.send("welcome to the application")
])

export default app