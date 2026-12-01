import { prisma } from "@repo/db"
import axios from "axios";
import express from "express"
import { resolveProjectReferencePath } from "typescript";

const app = express();
app.use(express.json())

app.post("/message/push", async (req, res) => {
    const { projectId, prompt } = req.body;

    const projectDb = await prisma.project.findUnique({ where: { id: projectId }});

    if (!projectDb) {
        res.status(411).json({
            message: "Project doesnt exist"
        })
        return;
    }

    if (projectDb.aliveAgentNodeId) {
        const node = await prisma.workerNode.findUnique({
            where: {id: projectDb.aliveAgentNodeId}
        })

        if (!node) {
            throw new Error("Node not found?")
        }

        await axios.post(`${node.ip}/messages/push`, {
            projectId, prompt
        })


    } else {
        const nodes = await prisma.workerNode.findMany({orderBy: {cpu: "asc"}});
        const assignedNode = nodes[0];

        if (!assignedNode) {
            throw new Error("No worker node found")   
        }

        await prisma.project.update({
            where: {
                id: projectId,
            }, 
            data: {
                aliveAgentNodeId: assignedNode.id
            }
        })

        await axios.post(`${assignedNode.ip}/messages/push`, {
            projectId, prompt
        })
    }

})


app.listen(3001);