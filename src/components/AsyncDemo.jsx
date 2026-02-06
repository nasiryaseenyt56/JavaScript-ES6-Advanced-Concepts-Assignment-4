import { useState } from 'react';

function AsyncDemo() {
    const [logs, setLogs] = useState([]);
    const [isRunning, setIsRunning] = useState(false);

    const addLog = (message, type = 'info') => {
        setLogs(prev => [...prev, { message, type, timestamp: Date.now() }]);
    };

    const clearLogs = () => setLogs([]);

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const demoEventLoop = async () => {
        clearLogs();
        setIsRunning(true);

        addLog("1️⃣ Script Start (Runs immediately)", 'success');
        await sleep(500);

        setTimeout(() => {
            addLog("6️⃣ setTimeout 0ms (Waits in line - Macrotask)", 'warning');
        }, 0);

        setTimeout(() => {
            addLog("8️⃣ setTimeout 100ms (Waits even longer)", 'warning');
        }, 100);

        Promise.resolve().then(() => {
            addLog("4️⃣ Promise 1 (Cuts in line - Microtask!)", 'info');
        });

        queueMicrotask(() => {
            addLog("5️⃣ queueMicrotask (Also cuts in line!)", 'info');
        });

        await sleep(500);
        addLog("2️⃣ Script continues (Still immediate)", 'success');

        await sleep(500);
        addLog("3️⃣ Script End (Last immediate thing)", 'success');

        await sleep(200);
        addLog("\n💡 Microtasks always jump ahead of Macrotasks!", 'warning');

        setIsRunning(false);
    };

    const demoPromises = async () => {
        clearLogs();
        setIsRunning(true);

        addLog("🔄 Creating a Promise chain...", 'info');
        await sleep(500);

        Promise.resolve("Step 1")
            .then(result => {
                addLog(`✅ ${result} completed`, 'success');
                return "Step 2";
            })
            .then(result => {
                addLog(`✅ ${result} completed`, 'success');
                return "Step 3";
            })
            .then(result => {
                addLog(`✅ ${result} completed`, 'success');
                addLog("\n💡 Promises chain together like dominos!", 'warning');
            });

        await sleep(1000);
        setIsRunning(false);
    };

    const demoAsyncAwait = async () => {
        clearLogs();
        setIsRunning(true);

        const fetchData = (name, delay) => {
            return new Promise(resolve => {
                setTimeout(() => {
                    resolve(`Data from ${name}`);
                }, delay);
            });
        };

        addLog("🚀 Starting async operations...", 'info');
        await sleep(500);

        addLog("⏳ Fetching user data...", 'info');
        const userData = await fetchData("User API", 800);
        addLog(`✅ ${userData}`, 'success');

        addLog("⏳ Fetching posts...", 'info');
        const postsData = await fetchData("Posts API", 600);
        addLog(`✅ ${postsData}`, 'success');

        addLog("⏳ Fetching comments...", 'info');
        const commentsData = await fetchData("Comments API", 400);
        addLog(`✅ ${commentsData}`, 'success');

        addLog("\n💡 async/await makes waiting look like regular code!", 'warning');
        setIsRunning(false);
    };

    const demoParallelAsync = async () => {
        clearLogs();
        setIsRunning(true);

        const fetchData = (name, delay) => {
            return new Promise(resolve => {
                setTimeout(() => {
                    resolve(`Data from ${name}`);
                }, delay);
            });
        };

        addLog("🚀 Let's compare speeds:", 'info');
        await sleep(500);

        addLog("\n⏱️ One at a time (Sequential):", 'info');
        const start1 = Date.now();
        await fetchData("API 1", 500);
        await fetchData("API 2", 500);
        await fetchData("API 3", 500);
        const time1 = Date.now() - start1;
        addLog(`✅ Took ${time1}ms (slow!)`, 'success');

        await sleep(500);

        addLog("\n⚡ All at once (Parallel):", 'info');
        const start2 = Date.now();
        await Promise.all([
            fetchData("API 1", 500),
            fetchData("API 2", 500),
            fetchData("API 3", 500)
        ]);
        const time2 = Date.now() - start2;
        addLog(`✅ Took ${time2}ms (fast!)`, 'success');

        addLog(`\n💡 Parallel is ${Math.round(time1 / time2)}x faster!`, 'warning');
        setIsRunning(false);
    };

    const demoMicrotaskVsMacrotask = async () => {
        clearLogs();
        setIsRunning(true);

        addLog("📊 Let's see who goes first:", 'info');
        await sleep(500);

        addLog("1. Synchronous code (I go first!)", 'success');

        setTimeout(() => addLog("5. Macrotask (I wait in the slow line)", 'warning'), 0);

        Promise.resolve().then(() => addLog("3. Microtask (I cut in line!)", 'info'));

        queueMicrotask(() => addLog("4. Another Microtask (Me too!)", 'info'));

        await sleep(300);
        addLog("2. More synchronous code (Still going!)", 'success');

        await sleep(500);
        addLog("\n💡 Order: Sync → Microtasks → Macrotasks", 'warning');

        setIsRunning(false);
    };

    const demoRaceCondition = async () => {
        clearLogs();
        setIsRunning(true);

        addLog("🏁 Three APIs are racing - who wins?", 'info');
        await sleep(500);

        const slowAPI = new Promise(resolve =>
            setTimeout(() => resolve("Slow API (2 seconds)"), 2000)
        );

        const fastAPI = new Promise(resolve =>
            setTimeout(() => resolve("Fast API (0.5 seconds)"), 500)
        );

        const mediumAPI = new Promise(resolve =>
            setTimeout(() => resolve("Medium API (1 second)"), 1000)
        );

        addLog("⏳ Ready... Set... Go!", 'info');
        const winner = await Promise.race([slowAPI, fastAPI, mediumAPI]);
        addLog(`🏆 Winner: ${winner}`, 'success');

        addLog("\n💡 Promise.race() picks the fastest one!", 'warning');
        setIsRunning(false);
    };

    return (
        <div className="demo-container">
            <h2 className="demo-title">⚡ Time Travel: Understanding Async JavaScript!</h2>
            <p className="demo-description">
                JavaScript is like a busy restaurant kitchen - some tasks happen right away, some wait in line,
                and some cut to the front! Learn how JavaScript juggles multiple tasks, who goes first,
                and how to make things run super fast. Watch the timing carefully! ⏰✨
            </p>

            <div className="controls">
                <button
                    className="btn"
                    onClick={demoEventLoop}
                    disabled={isRunning}
                >
                    The Event Loop 🔄
                </button>
                <button
                    className="btn"
                    onClick={demoPromises}
                    disabled={isRunning}
                >
                    Promise Chain 🔗
                </button>
                <button
                    className="btn"
                    onClick={demoAsyncAwait}
                    disabled={isRunning}
                >
                    Async/Await Magic ✨
                </button>
                <button
                    className="btn"
                    onClick={demoParallelAsync}
                    disabled={isRunning}
                >
                    Fast vs Slow ⚡🐌
                </button>
                <button
                    className="btn"
                    onClick={demoMicrotaskVsMacrotask}
                    disabled={isRunning}
                >
                    Who Goes First? 🏃
                </button>
                <button
                    className="btn"
                    onClick={demoRaceCondition}
                    disabled={isRunning}
                >
                    Race to the Finish! 🏁
                </button>
                <button
                    className="btn btn-secondary"
                    onClick={clearLogs}
                    disabled={isRunning}
                >
                    Clear & Start Fresh
                </button>
            </div>

            {isRunning && (
                <div className="loading-indicator">
                    <div className="spinner"></div>
                    <span>Running async operations... Watch the timing! ⏱️</span>
                </div>
            )}

            {logs.length > 0 && (
                <div className="output-section">
                    <h3 className="output-title">✨ Watch the Timing!</h3>
                    <div className="output-log">
                        {logs.map((log, index) => (
                            <div key={index} className={`log-entry ${log.type}`}>
                                {log.message}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <style>{`
        .loading-indicator {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: var(--bg-secondary);
          border: 2px solid var(--accent-primary);
          border-radius: 8px;
          margin-top: 1rem;
        }

        .spinner {
          width: 24px;
          height: 24px;
          border: 3px solid var(--bg-primary);
          border-top-color: var(--accent-primary);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
        </div>
    );
}

export default AsyncDemo;
