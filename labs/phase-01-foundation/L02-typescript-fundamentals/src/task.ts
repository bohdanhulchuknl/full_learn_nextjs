type TaskStatus = "todo" | "in-progress" | "done"

interface Task {
    id: string
    title: string
    status: TaskStatus
}

const newTask:Task = {
    id: "1",
    title: "New Task 1",
    status: "done"
}


function findById<T extends {id: string}> (arr: T [], id:string):T | undefined {
    return arr.find(el => (
        el.id === id
    ))
}

const taskWithId_1 = findById([newTask], "1")
console.log(taskWithId_1 && taskWithId_1.title)

const taskWithId_2 = findById([newTask], "2")
console.log(taskWithId_2 && taskWithId_2.title)

type TaskSummary = Pick<Task, "id" | "title">
type TaskUpdate = Partial< Pick<Task, "title" | "status">>

const NewTaskSummary:TaskSummary = {id: "2", title: "New task summary"}
const NewTaskUpdate:TaskUpdate = {title: "3"}

function isTask(task: unknown):task is Task {
    if (typeof task !== "object" || task === null) return false
    const candidate = task as Record<string, unknown>
    if (typeof candidate.id !== "string" || typeof candidate.title !== "string") return false
  
    if (candidate.status !== "todo" && candidate.status !== "in-progress" && candidate.status !== "done") return false
    return true
}

console.log("valid:", isTask(newTask));
console.log("unknown status:", isTask({ id: "2", title: "Bad status", status: "paused" }));
console.log("missing title:", isTask({ id: "2", status: "todo" }));
console.log("wrong id type:", isTask({ id: 2, title: "Bad id", status: "todo" }));