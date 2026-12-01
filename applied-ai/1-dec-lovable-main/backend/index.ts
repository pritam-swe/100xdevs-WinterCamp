import express from "express"
import { Sandbox } from '@e2b/code-interpreter'
import { prisma } from "@repo/db"
import axios from "axios";

const app = express();
app.use(express.json());

const ORCHESTRATOR_URL = `http://localhost:3001`;

app.post("/prompt", (req, res) => {
    let projectDb = await prisma.project.findFirst({ where: {id: req.body.id}});
    if (!projectDb) {
        projectDb = await prisma.project.create({ 
            data: {
                id: req.body.id,
                initialPrompt: req.body.prompt,
                title: req.body.prompt
            } 
        });
    }
    if (!projectDb.activeSandboxId) {
        const s = await Sandbox.create({
            template: "harkirat.iitr/react"
        }) // Creates a persistent sandbox session
        await prisma.project.update({
            where: {
                id: req.body.id,
            }, 
            data: {
                activeSandboxId: s.sandboxId
            }
        })
    }

    await axios.post(`${ORCHESTRATOR_URL}/message/push`, {
        projectId: req.body.id,
        prompt: req.body.prompt
    });
    
    res.json({message: "queued message"})
}

app.get("/es", (req, res) => {
    const messages = agentOrchestrator.get(req.query.projectId)
    res.pipe(es)
}

app.get("/sandboxurl", () => {
    res.json({url: agentOrchetrator.getUrl(req.query.projectId)})  
})

app.get("/agentWorkerUrl", () => {
    res.json({url: ""})  
})