// ไอเดียการออกแบบ 
// 1object มี Array เพื่อเก็บข้อมูลในตัวเอง
// มีMethodเพื่อจัดการข้อมูลในตัวเอง
//  todo > todoitem Objectที่มีค่ามากกว่า สามารถAssign Objectที่เล็กกว่าเข้าตัวเองได้
// ทำให้ตอนสุดทายสามารถจัดการทุกอย่างได้ผ่านObjectก้อนเดียว

export class projectManagement {
    _projects = [];
    constructor () {
        this._projects.push(new todos("Default"))
    }

    get project() {
        return this._projects;
    }

    addTodo(todoName) {
        this._projects.push(todoName);
    }

    deleteTodo(booktodoNameTitle) {
        for (let item of this._projects) {
            if (item.name === booktodoNameTitle) {  
                this._projects.splice(this._projects.indexOf(item), 1);
                break;
            }
        }
    }
    clearProjects() {
        this._projects = [];
    }
}

export class todos{ // Tested: Work fine
    _todoItems = [];

    constructor(name) {
        this._name = name;
    }

    get todoItems() {
        return this._todoItems;
    }

    get name() {
        return this._name;
    }
    set name(name) {
        this._name = name;
    }

    addTodoItem(todoItems) {
        this._todoItems.push(todoItems);
    }

    deleteTodoItem(bookTitle) {
        for (let item of this._todoItems) {
            
            if (item.title === bookTitle) {
                this._todoItems.splice(this._todoItems.indexOf(item), 1);
                break;
            }
        }
    }
    clearTodos() {
        this._todoItems = [];
    }
}

export class todoItem {
    _priorirtMeaning = ['มาก', 'กลาง', 'น้อย']
    constructor(title, description = "", dueDate = "", priority= "",) {
        this._title = title;
        this._description = description;
        this._dueDate = dueDate;
        this._priority = priority; // 1 2 3
        this._checklist = false;
    }

    get title() {
        return this._title;
    }
    get description() {
        return this._description;
    }
    get dueDate() {
        return this._dueDate;
    }
    get priority() {
        return this._priority;
    }
    get note() {
        return this._note;
    }
    get checklist() {
        return this._checklist;
    }

    set title(title) {
        this._title = title;
    }

    set description(description) {
        this._description = description;
    }
    set dueDate(dueDate) {
        this._dueDate = dueDate;
    }
    set priority(priority) {
        this._priority = priority;
    }
    set note(note){
        this._note = note;
    }
    set checklist(checklist) {
        this._checklist = checklist;
    }

}

