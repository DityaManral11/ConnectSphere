
import { EventEmitter } from "events";

const eventEmitter = new EventEmitter();

// Listen for chat messages
eventEmitter.on("messageSent", (data) => {
    console.log(
        `[EventEmitter] ${data.username} sent: ${data.text}`
    );
});

// Export EventEmitter
export default eventEmitter;
