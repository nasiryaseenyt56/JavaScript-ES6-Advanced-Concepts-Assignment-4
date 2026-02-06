import { useState } from 'react';

function OOPDemo() {
    const [logs, setLogs] = useState([]);

    const addLog = (message, type = 'info') => {
        setLogs(prev => [...prev, { message, type, timestamp: Date.now() }]);
    };

    const clearLogs = () => setLogs([]);

    const demoInheritance = () => {
        clearLogs();

        class Employee {
            constructor(name, id) {
                this.name = name;
                this.id = id;
                this.type = "Generic";
            }

            work() {
                return `${this.name} is working...`;
            }

            getDetails() {
                return `${this.name} (ID: ${this.id}) - ${this.type}`;
            }
        }

        class Manager extends Employee {
            constructor(name, id, department) {
                super(name, id);
                this.department = department;
                this.type = "Manager";
            }

            work() {
                return super.work() + ` and managing ${this.department}`;
            }
        }

        const emp = new Employee("Alice", 101);
        const mgr = new Manager("Bob", 102, "Engineering");

        addLog("👤 Regular Employee:", 'info');
        addLog(emp.getDetails(), 'success');
        addLog(emp.work(), 'success');

        addLog("\n👔 Manager (inherits from Employee):", 'info');
        addLog(mgr.getDetails(), 'success');
        addLog(mgr.work(), 'success');

        addLog("\n💡 Manager gets all Employee powers PLUS extra abilities!", 'warning');
    };

    const demoPolymorphism = () => {
        clearLogs();

        class Animal {
            constructor(name) {
                this.name = name;
            }

            speak() {
                return `${this.name} makes a sound`;
            }
        }

        class Dog extends Animal {
            speak() {
                return `${this.name} barks: Woof! Woof!`;
            }
        }

        class Cat extends Animal {
            speak() {
                return `${this.name} meows: Meow~`;
            }
        }

        const animals = [
            new Animal("Generic Animal"),
            new Dog("Buddy"),
            new Cat("Whiskers")
        ];

        addLog("🐾 Same method name, different behaviors:", 'info');
        animals.forEach(animal => {
            addLog(animal.speak(), 'success');
        });

        addLog("\n💡 Each animal speaks in its own way - that's polymorphism!", 'warning');
    };

    const demoEncapsulation = () => {
        clearLogs();

        class BankAccount {
            #balance;

            constructor(owner, initialBalance) {
                this.owner = owner;
                this.#balance = initialBalance;
            }

            deposit(amount) {
                if (amount > 0) {
                    this.#balance += amount;
                    return `Deposited $${amount}. New balance: $${this.#balance}`;
                }
                return "Invalid amount!";
            }

            withdraw(amount) {
                if (amount > 0 && amount <= this.#balance) {
                    this.#balance -= amount;
                    return `Withdrew $${amount}. Remaining: $${this.#balance}`;
                }
                return "Insufficient funds or invalid amount!";
            }

            getBalance() {
                return `${this.owner}'s balance: $${this.#balance}`;
            }
        }

        const account = new BankAccount("Alice", 1000);

        addLog("💰 Bank Account Operations:", 'info');
        addLog(account.deposit(500), 'success');
        addLog(account.withdraw(200), 'success');
        addLog(account.getBalance(), 'success');

        addLog("\n🔒 Trying to access private field:", 'warning');
        addLog(`Direct access: ${account.balance} (undefined!)`, 'info');

        addLog("\n💡 Private fields (#balance) keep your data safe!", 'warning');
    };

    const demoComposition = () => {
        clearLogs();

        class Engine {
            constructor(type) {
                this.type = type;
            }

            start() {
                return `${this.type} engine started`;
            }
        }

        class Car {
            constructor(brand, engineType) {
                this.brand = brand;
                this.engine = new Engine(engineType);
            }

            drive() {
                return `${this.brand} is driving. ${this.engine.start()}`;
            }
        }

        const tesla = new Car("Tesla", "Electric");
        const ford = new Car("Ford", "V8");

        addLog("🚗 Cars HAVE engines (composition):", 'info');
        addLog(tesla.drive(), 'success');
        addLog(ford.drive(), 'success');

        addLog("\n💡 Objects can contain other objects - like LEGO blocks!", 'warning');
    };

    const demoCompanyHierarchy = () => {
        clearLogs();

        class Employee {
            constructor(name, id) {
                this.name = name;
                this.id = id;
            }

            work() {
                return `${this.name} is working`;
            }
        }

        class Manager extends Employee {
            constructor(name, id, department) {
                super(name, id);
                this.department = department;
                this.team = [];
            }

            addTeamMember(employee) {
                this.team.push(employee);
                return `${employee.name} joined ${this.name}'s team`;
            }

            getTeamInfo() {
                return `${this.name} manages ${this.team.length} people in ${this.department}`;
            }
        }

        class Developer extends Employee {
            constructor(name, id, stack) {
                super(name, id);
                this.stack = stack;
            }

            code() {
                return `${this.name} is coding in ${this.stack}`;
            }
        }

        const alice = new Manager("Alice", 1, "Engineering");
        const bob = new Developer("Bob", 2, "React");
        const charlie = new Developer("Charlie", 3, "Python");

        addLog("🏢 Building a Company:", 'info');
        addLog(alice.addTeamMember(bob), 'success');
        addLog(alice.addTeamMember(charlie), 'success');

        addLog("\n👥 Team Information:", 'info');
        addLog(alice.getTeamInfo(), 'success');
        addLog(bob.code(), 'success');
        addLog(charlie.code(), 'success');

        addLog("\n🔍 Checking relationships:", 'info');
        addLog(`Is Bob a Developer? ${bob instanceof Developer}`, 'success');
        addLog(`Is Bob an Employee? ${bob instanceof Employee}`, 'success');
        addLog(`Is Bob a Manager? ${bob instanceof Manager}`, 'warning');
    };

    return (
        <div className="demo-container">
            <h2 className="demo-title">🏗️ Building Objects: Like LEGO for Code!</h2>
            <p className="demo-description">
                Object-Oriented Programming (OOP) is like building with LEGO blocks! You create blueprints (classes),
                build objects from them, and make them work together. Objects can inherit powers from parents,
                have private secrets, and combine to create amazing things. Let's build something cool! 🎨
            </p>

            <div className="controls">
                <button className="btn" onClick={demoInheritance}>
                    Parent & Child Powers 👨‍👦
                </button>
                <button className="btn" onClick={demoPolymorphism}>
                    Same Name, Different Actions 🎭
                </button>
                <button className="btn" onClick={demoEncapsulation}>
                    Keep Secrets Safe 🔐
                </button>
                <button className="btn" onClick={demoComposition}>
                    Build with Blocks 🧱
                </button>
                <button className="btn" onClick={demoCompanyHierarchy}>
                    Full Company Example 🏢
                </button>
                <button className="btn btn-secondary" onClick={clearLogs}>
                    Clear & Start Fresh
                </button>
            </div>

            {logs.length > 0 && (
                <div className="output-section">
                    <h3 className="output-title">✨ Watch the Objects Come to Life!</h3>
                    <div className="output-log">
                        {logs.map((log, index) => (
                            <div key={index} className={`log-entry ${log.type}`}>
                                {log.message}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default OOPDemo;
