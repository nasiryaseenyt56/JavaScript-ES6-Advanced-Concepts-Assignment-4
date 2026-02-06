import { useState } from 'react';

function ClosuresDemo() {
    const [logs, setLogs] = useState([]);

    const addLog = (message, type = 'info') => {
        setLogs(prev => [...prev, { message, type, timestamp: Date.now() }]);
    };

    const clearLogs = () => setLogs([]);

    const createSecureVault = (vaultName) => {
        let secretKey = "key_" + Math.random().toString(36).substr(2, 5);
        let items = [];
        let accessCount = 0;

        addLog(`🔒 Created vault: ${vaultName} (secret key hidden in closure)`, 'success');

        return {
            name: vaultName,
            deposit: function (item) {
                items.push(item);
                accessCount++;
                return `Deposited '${item}' into ${vaultName}. Total items: ${items.length}`;
            },
            withdraw: function () {
                accessCount++;
                const item = items.pop();
                return item ? `Withdrew '${item}' from ${vaultName}` : `${vaultName} is empty!`;
            },
            peek: function () {
                accessCount++;
                return `${vaultName} contains: [${items.join(", ")}]`;
            },
            rotateKey: function () {
                const oldKey = secretKey;
                secretKey = "key_" + Math.random().toString(36).substr(2, 5);
                return `Key rotated! Old: ${oldKey} → New: ${secretKey}`;
            },
            getStats: function () {
                return `${vaultName} - Items: ${items.length}, Access count: ${accessCount}`;
            }
        };
    };

    const demoBasicClosure = () => {
        clearLogs();

        const vault = createSecureVault("Vault Alpha");

        addLog(vault.deposit("Gold Bar"), 'success');
        addLog(vault.deposit("Diamond"), 'success');
        addLog(vault.peek(), 'info');

        addLog("\n💡 Attempting to access private variables:", 'warning');
        addLog(`vault.items: ${vault.items}`, 'info');
        addLog(`vault.secretKey: ${vault.secretKey}`, 'info');
        addLog("☝️ Both are undefined! They're hidden in the closure!", 'warning');
    };

    const demoIndependentState = () => {
        clearLogs();

        const vaultA = createSecureVault("Vault A");
        const vaultB = createSecureVault("Vault B");

        addLog("\n📦 Operating on Vault A:", 'info');
        addLog(vaultA.deposit("Ruby"), 'success');
        addLog(vaultA.deposit("Emerald"), 'success');

        addLog("\n📦 Operating on Vault B:", 'info');
        addLog(vaultB.deposit("Sapphire"), 'success');

        addLog("\n🔍 Checking both vaults:", 'info');
        addLog(vaultA.peek(), 'success');
        addLog(vaultB.peek(), 'success');

        addLog("\n💡 Each closure maintains its OWN independent state!", 'warning');
    };

    const demoKeyRotation = () => {
        clearLogs();

        const vault = createSecureVault("Secure Vault");

        addLog(vault.deposit("Secret Document"), 'success');
        addLog("\n🔑 Rotating encryption key:", 'info');
        addLog(vault.rotateKey(), 'warning');
        addLog(vault.rotateKey(), 'warning');

        addLog("\n💡 The closure can modify its own private variables!", 'success');
    };

    const demoCounter = () => {
        clearLogs();

        function createCounter(name) {
            let count = 0;

            return {
                increment: () => {
                    count++;
                    return `${name}: ${count}`;
                },
                decrement: () => {
                    count--;
                    return `${name}: ${count}`;
                },
                reset: () => {
                    count = 0;
                    return `${name} reset to 0`;
                }
            };
        }

        addLog("🔢 Creating independent counters:", 'info');
        const counter1 = createCounter("Counter 1");
        const counter2 = createCounter("Counter 2");

        addLog(counter1.increment(), 'success');
        addLog(counter1.increment(), 'success');
        addLog(counter1.increment(), 'success');

        addLog(counter2.increment(), 'success');

        addLog("\n📊 Final states:", 'info');
        addLog(counter1.increment(), 'warning');
        addLog(counter2.increment(), 'warning');

        addLog("\n💡 Each counter maintains its own 'count' in closure!", 'info');
    };

    return (
        <div className="demo-container">
            <h2 className="demo-title">🔒 Secret Vaults: How JavaScript Remembers!</h2>
            <p className="demo-description">
                Imagine a treasure vault that only YOU can access - nobody else can see what's inside!
                That's what closures do in JavaScript. They create private, secret spaces where data is
                safely hidden. Even after a function finishes running, closures "remember" their secrets.
                Let's unlock some vaults and see the magic! 🗝️✨
            </p>

            <div className="controls">
                <button className="btn" onClick={demoBasicClosure}>
                    Create a Secret Vault 🔐
                </button>
                <button className="btn" onClick={demoIndependentState}>
                    Two Vaults, Two Secrets 🎭
                </button>
                <button className="btn" onClick={demoKeyRotation}>
                    Change the Lock 🔑
                </button>
                <button className="btn" onClick={demoCounter}>
                    Magic Counter 🔢
                </button>
                <button className="btn btn-secondary" onClick={clearLogs}>
                    Clear & Start Fresh
                </button>
            </div>

            {logs.length > 0 && (
                <div className="output-section">
                    <h3 className="output-title">✨ See the Magic Happen!</h3>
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

export default ClosuresDemo;
