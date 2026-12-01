import { prisma } from "@repo/db"
import express from "express";
import { Agent } from "./Agent";

const app = express();

const m = new Map<string, Agent>()

app.post("/message/push", async (req, res) => {
    const { projectId, prompt } = req.body;

    let agent = m.get(projectId);
    if (!agent) {
        agent = new Agent(projectId, async () => {
            m.delete(projectId);
            await prisma.project.update({
                where: {
                    id: projectId,
                },
                data: {
                    aliveAgentNodeId: null
                }
            })
        });
        await agent.initContext()
        agent.messages.push(prompt);

        agent.runLoop()
        m.set(projectId, agent);
    } else {
        agent.pendingMessages.push(prompt);
    }
    
})


app.get("/subscribe", (req, res) => {
    const { projectId } = req.query.projectId;

    const agent = m.get(projectId)

    agent.registerCallback(() => {

    })
    res.send()
})