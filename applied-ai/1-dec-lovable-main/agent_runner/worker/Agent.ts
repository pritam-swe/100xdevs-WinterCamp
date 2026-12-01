import { prisma } from "@repo/db";

export class Agent {
    public messages: any[];
    private projectId: string;
    public destroy: any;
    private pendingMessages: [];
    constructor(projectId: string, destroy: any) {
        this.messages = [];
        this.projectId = projectId;
        this.destroy = destroy;
        this.pendingMessages = [];
        this.callback = [];
    }

    function registerCallback(fn) [
        this.callback.push(fn)
    ]

    async initContext() {
        const messages = await prisma.message.findMany({
            where: {
                id: this.projectId
            }
        })
        this.messages = messages;
    }

    async runLoop() {
        while(1) {
            // run agent loop

            this.callbacks.forEach(fn => fn())

            if (Math.random() < 0.05) {
                break;
            }
        }

        while(this.pendingMessages.length != 0) {
            this.messages.push(this.pendingMessages[0]);
            this.pendingMessages.splice(0, 1);
            while(1) {
                // run agent loop

                if (Math.random() < 0.05) {
                    break;
                }
            }

        }
        
        this.destroy()
    }


}