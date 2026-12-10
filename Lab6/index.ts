import mongoose from "mongoose";
import TodoRoutes from "./Todos/routes";

export default function Lab6(app) {
    app.get(["/lab6/connection", "/lab6/status"], (req, res) => {
        const states = ["disconnected", "connected", "connecting", "disconnecting"];
        res.json({
            mongo: mongoose.connection.readyState === 1,
            state: states[mongoose.connection.readyState] ?? "unknown",
            database: mongoose.connection.name,
        });
    });
    TodoRoutes(app);
}