// ----- Classes -----

// Person Class
class Person {
    constructor(name , age) {
        this.name = name
        this.age = age
    }
    introduce() {
        return `Hi, I'm ${this.name}, ${this.age} years old.`
    }
    getRole() {
        return `Person`
    }
    info() {
        return `${this.introduce()} I'm just a Person.`
    }
}

// Student Class
class Student extends Person {
    constructor(name , age , grade) {
        super(name , age)
        this.grade = grade
    }
    getRole() {
        return `Student`
    }
    info() {
        return `${this.introduce()} I'm a Student in grade ${this.grade}.`
    }
}

// Teacher Class
class Teacher extends Person {
    constructor(name , age , subject) {
        super(name , age)
        this.subject = subject
    }
    getRole() {
        return `Teacher`
    }
    info() {
        return `${this.introduce()} I'm a Teacher teaching ${this.subject}.`
    }
}

// --------- UI Elements Variables ---------

const persons = [];
// Three Roles
const role = document.getElementById("role");
// Main Inputs
const nameInp = document.getElementById("nameInp");
const ageInp  = document.getElementById("ageInp");
// Hidden Inputs
const gradeInp= document.getElementById("gradeInp");
const subjectInp = document.getElementById("subjectInp");
// Buttons
const addBtn   = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
// <ul>
const list = document.getElementById("list");

// --------- Render li's ---------

function render() {

    // empty <ul>
    list.innerHTML = ""

    // create <li> and Map Data
    persons.forEach((pers , i) => {

        // Create <li>
        let li = document.createElement("li")
        li.className = "p-3 bg-gray-50 rounded"

        // Info
        let infoDiv = document.createElement("div")
        infoDiv.className = "flex justify-between items-center"

        // Map Name and Info
        let textPart = document.createElement("div")
        textPart.innerHTML =
        `<strong>${pers.name}</strong><div class="text-sm text-gray-600">${pers.info()}</div>`

        // Map Delete Self & Event Listener
        let deletSelf = document.createElement("button")
        deletSelf.textContent = "Remove"
        deletSelf.className = "text-sm text-red-600 ml-4"

        deletSelf.addEventListener("click" , () => {
            persons.splice(i , 1)
            render()
        })

        // li child Information Div
        li.appendChild(infoDiv)
        // Information Div child text and Buttons
        infoDiv.appendChild(textPart)
        infoDiv.appendChild(deletSelf)

        // Extra buttons below [Delete Person & Student]
        let btns = document.createElement("div")
        btns.className = "mt-2 flex gap-2"
        
        // Teacher can delete Students + Persons
        if (pers.getRole() === "Teacher") {

            let delOthers = document.createElement("button")
            delOthers.textContent = "Delete Students & Persons"
            delOthers.className = "text-sm text-blue-600"
            
            delOthers.addEventListener("click" , () => {

                for (let i = persons.length - 1; i >= 0; i--) {
                    if (persons[i].getRole() !== "Teacher") {
                        persons.splice(i, 1);
                    }
                }
                
                render();
            })
            btns.appendChild(delOthers);

        }

        // Student can delete Persons
        if (pers.getRole() === "Student") {

            let delPersons = document.createElement("button")
            delPersons.textContent = "Delete Persons"
            delPersons.className = "text-sm text-green-600"
            
            delPersons.addEventListener("click" , () => {

                for (let i = persons.length - 1; i >= 0; i--) {
                    if (persons[i].getRole() === "Person") {
                        persons.splice(i, 1);
                    }
                }
                render();
            })

            btns.appendChild(delPersons);

        }

        // btns child <li>
        if (btns.children.length > 0) {
            li.appendChild(btns)
        }

        // <ul> child <li>
        list.appendChild(li)
        
    })

}

// Map extra fields
role.addEventListener("change" , () => {

  gradeInp.classList.add("hidden");
  subjectInp.classList.add("hidden");

  if (role.value === "Student") {
    gradeInp.classList.remove("hidden")
  }
  if (role.value === "Teacher") {
    subjectInp.classList.remove("hidden")
  }

})

// Add button
addBtn.addEventListener("click" , () => {

    let roleVal = role.value
    let nameInpVal = nameInp.value.trim()
    let ageInpVal  = ageInp.value.trim()
    let gradInpVal = gradeInp.value.trim()
    let subjInpVal = subjectInp.value.trim()

    if (!nameInpVal || !ageInpVal) {
        alert("Please enter name and age.");
        return;
    }

    // Create Class
    if (roleVal === "Person") {
        persons.push(new Person(nameInpVal , ageInpVal))
    }
    else if (roleVal === "Student") {
        persons.push(new Student(nameInpVal , ageInpVal , gradInpVal))
    }
    else {
        persons.push(new Teacher(nameInpVal , ageInpVal , subjInpVal))
    }

    // Empty All Inputs
    nameInp.value = ""
    ageInp.value  = ""
    gradeInp.value = ""
    subjectInp.value = ""

    render()

})

// Clear button
clearBtn.addEventListener("click" , () => {
    if (!confirm("Clear all?")) {
        return
    }
    persons.length = 0
    render();
})

// Initial render
render()