import TodosDao from "./dao";

export default function TodoRoutes(app) {
    const dao = TodosDao();

    app.get("/lab6/todos", async (req, res) => {
        const { completed } = req.query;
        if (completed !== undefined) {
            res.json(await dao.findTodosByCompleted(completed === "true"));
            return;
        }
        res.json(await dao.findAllTodos());
    });
    app.get("/lab6/todos/:todoId", async (req, res) => {
        res.json(await dao.findTodoById(req.params.todoId));
    });
    app.post("/lab6/todos", async (req, res) => {
        res.json(await dao.createTodo(req.body));
    });
    app.put("/lab6/todos/:todoId", async (req, res) => {
        await dao.updateTodo(req.params.todoId, req.body);
        res.json(await dao.findTodoById(req.params.todoId));
    });
    app.delete("/lab6/todos/:todoId", async (req, res) => {
        res.json(await dao.deleteTodo(req.params.todoId));
    });
}