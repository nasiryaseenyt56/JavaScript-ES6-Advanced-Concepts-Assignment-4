import { useState } from 'react';

function ContextDemo() {
    const [logs, setLogs] = useState([]);

    const addLog = (message, type = 'info') => {
        setLogs(prev => [...prev, { message, type, timestamp: Date.now() }]);
    };

    const clearLogs = () => setLogs([]);

    const demoCall = () => {
        clearLogs();

        const spectroscope = {
            name: "Spectroscope X-200",
            type: "Optical",
            measure: function (units, accuracy) {
                return `[${this.name}] Measuring in ${units} with ${accuracy}% accuracy. Type: ${this.type}`;
            }
        };

        const quantumSensor = {
            name: "Quantum Sensor Q-1",
            type: "Particle"
        };

        addLog("📌 Original object method call:", 'info');
        addLog(spectroscope.measure("nm", 99.9), 'success');

        addLog("\n🎯 Using .call() to borrow method:", 'info');
        addLog(spectroscope.measure.call(quantumSensor, "qubits", 95.5), 'success');

        addLog("\n💡 Notice how 'this' context changed from Spectroscope to Quantum Sensor!", 'warning');
    };

    const demoApply = () => {
        clearLogs();

        function maintenance(technician, date, priority) {
            return `Maintenance on ${this.name} by ${technician} on ${date}. Priority: ${priority}`;
        }

        const device1 = { name: "Device Alpha" };
        const device2 = { name: "Device Beta" };

        addLog("📌 Using .call() with individual arguments:", 'info');
        addLog(maintenance.call(device1, "Alice", "2024-02-05", "High"), 'success');

        addLog("\n🎯 Using .apply() with arguments array:", 'info');
        const args = ["Bob", "2024-02-06", "Medium"];
        addLog(maintenance.apply(device2, args), 'success');

        addLog("\n💡 apply() is useful when you have arguments in an array!", 'warning');
    };

    const demoBind = () => {
        clearLogs();

        const robot = {
            name: "RoboX-3000",
            greet: function (greeting, punctuation) {
                return `${greeting}, I am ${this.name}${punctuation}`;
            }
        };

        const assistant = { name: "AI Assistant" };

        addLog("📌 Original method:", 'info');
        addLog(robot.greet("Hello", "!"), 'success');

        addLog("\n🎯 Creating bound function with .bind():", 'info');
        const boundGreet = robot.greet.bind(assistant);
        addLog(boundGreet("Hi", "!!!"), 'success');

        addLog("\n🔧 Partial application (currying) with bind:", 'info');
        const partialGreet = robot.greet.bind(assistant, "Greetings");
        addLog(partialGreet("..."), 'success');

        addLog("\n💡 bind() creates a NEW function with permanent context!", 'warning');
    };

    const demoAll = () => {
        clearLogs();

        const calculator = {
            brand: "CalcPro",
            add: function (a, b) {
                return `[${this.brand}] ${a} + ${b} = ${a + b}`;
            }
        };

        const oldCalc = { brand: "VintageCalc" };

        addLog("🎯 CALL - Immediate execution with individual args:", 'info');
        addLog(calculator.add.call(oldCalc, 5, 3), 'success');

        addLog("\n🎯 APPLY - Immediate execution with array args:", 'info');
        addLog(calculator.add.apply(oldCalc, [10, 7]), 'success');

        addLog("\n🎯 BIND - Returns new function, call it later:", 'info');
        const boundAdd = calculator.add.bind(oldCalc);
        addLog(boundAdd(20, 15), 'success');

        addLog("\n✨ Key Difference:", 'warning');
        addLog("• call & apply execute immediately", 'info');
        addLog("• bind returns a new function for later use", 'info');
    };

    return (
        <div className="demo-container">
            <h2 className="demo-title">🎯 Function Magic: Borrowing Powers!</h2>
            <p className="demo-description">
                Ever wanted to let one object use another object's methods? That's exactly what
                <strong> call()</strong>, <strong>apply()</strong>, and <strong>bind()</strong> do!
                They're like giving superpowers from one object to another. Click the buttons below
                and watch how we can make objects share their abilities! 🪄
            </p>

            <div className="controls">
                <button className="btn" onClick={demoCall}>
                    Try call() 👉
                </button>
                <button className="btn" onClick={demoApply}>
                    Try apply() 📦
                </button>
                <button className="btn" onClick={demoBind}>
                    Try bind() 🔗
                </button>
                <button className="btn" onClick={demoAll}>
                    Show Me All Three!
                </button>
                <button className="btn btn-secondary" onClick={clearLogs}>
                    Clear & Start Fresh
                </button>
            </div>

            {logs.length > 0 && (
                <div className="output-section">
                    <h3 className="output-title">✨ Watch What Happens!</h3>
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

export default ContextDemo;
