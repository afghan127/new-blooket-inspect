(() => {
    console.log('🎮 RMxCHEATS Loading...');
    
    // Simple guaranteed working menu
    let gui = null;
    
    function createSimpleMenu() {
        if (gui) {
            gui.remove();
        }
        
        // Create basic menu
        gui = document.createElement('div');
        gui.style.position = 'fixed';
        gui.style.top = '50px';
        gui.style.left = '50px';
        gui.style.width = '400px';
        gui.style.height = '300px';
        gui.style.background = 'black';
        gui.style.border = '3px solid red';
        gui.style.color = 'white';
        gui.style.fontFamily = 'monospace';
        gui.style.fontSize = '14px';
        gui.style.padding = '10px';
        gui.style.zIndex = '999999';
        gui.style.display = 'block';
        
        // Header
        const header = document.createElement('div');
        header.innerHTML = '🎮 RMxCHEATS - WORKING MENU';
        header.style.fontWeight = 'bold';
        header.style.marginBottom = '10px';
        header.style.textAlign = 'center';
        header.style.color = 'lime';
        
        // Game mode selector
        const modeSelector = document.createElement('div');
        modeSelector.style.marginBottom = '10px';
        modeSelector.innerHTML = `
            <select id="gameMode" style="background: #333; color: white; border: 1px solid red; padding: 3px; width: 100%;">
                <option value="global">🌍 Global</option>
                <option value="gold">⚡ Gold Quest</option>
                <option value="crypto">💻 Crypto Hack</option>
                <option value="fishing">🎣 Fishing Frenzy</option>
                <option value="pirate">🏴 Pirate's Voyage</option>
                <option value="defense2">🏯 Tower Defense 2</option>
                <option value="cafe">☕ Cafe</option>
                <option value="factory">🏭 Factory</option>
                <option value="racing">🏁 Racing</option>
                <option value="rush">📦 Rush</option>
                <option value="kingdom">👑 Kingdom</option>
                <option value="santa">🎅 Santa</option>
                <option value="flappy">🐦 Flappy</option>
            </select>
        `;
        
        // Helper function to get React state - exact from original
        function getStateNode() {
            return Object.values(
                (function react(r = document.querySelector("body>div")) {
                    return Object.values(r)[1]?.children?.[0]?._owner.stateNode ? r : react(r.querySelector(":scope>div"));
                })()
            )[1].children[0]._owner.stateNode;
        }
        
        // Original cheats from inspect console.txt - EXACT COPY
        const originalCheats = {
            global: [
                {
                    name: "Auto Answer",
                    description: "Toggles auto answer on",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(() => {
                                const stateNode = getStateNode();
                                const Question = stateNode.state.question || stateNode.props.client.question;
                                if (stateNode.state.question.qType != "typing") {
                                    if (stateNode.state.stage != "feedback" && !stateNode.state.feedback) {
                                        let ind;
                                        for (ind = 0; ind < Question.answers.length; ind++) {
                                            let found = false;
                                            for (let j = 0; j < Question.correctAnswers.length; j++)
                                                if (Question.answers[ind] == Question.correctAnswers[j]) {
                                                    found = true;
                                                    break;
                                                }
                                            if (found) break;
                                        }
                                        document.querySelectorAll("[class*='answerContainer']")[ind].click();
                                    } else document.querySelector("[class*='feedback'], [id*='feedback']").firstChild.click();
                                } else Object.values(document.querySelector("[class*='typingAnswerWrapper']"))[1].children._owner.stateNode.sendAnswer(Question.answers[0]);
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Highlight Answers",
                    description: "Toggles highlight answers on",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(() => {
                                const stateNode = getStateNode();
                                const Question = stateNode.state.question || stateNode.props.client.question;
                                let ind = 0;
                                while (ind < Question.answers.length) {
                                    let found = false;
                                    for (let j = 0; j < Question.correctAnswers.length; j++)
                                        if (Question.answers[ind] == Question.correctAnswers[j]) {
                                            found = true;
                                            break;
                                        }
                                    ind++;
                                    document.querySelector("[class*='answersHolder'] :nth-child(" + ind + ") > div").style.backgroundColor = found ? "rgb(0, 207, 119)" : "rgb(189, 15, 38)";
                                }
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Subtle Highlight Answers",
                    description: "Toggles subtle highlight answers on",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(() => {
                                const stateNode = getStateNode();
                                const Question = stateNode.state.question || stateNode.props.client.question;
                                let ind = 0;
                                while (ind < Question.answers.length) {
                                    let j = 0;
                                    let found = false;
                                    while (j < Question.correctAnswers.length) {
                                        if (Question.answers[ind] == Question.correctAnswers[j]) {
                                            found = true;
                                            break;
                                        }
                                        j++;
                                    }
                                    ind++;
                                    if (found) document.querySelector("[class*='answersHolder'] :nth-child(" + ind + ") > div").style.boxShadow = "unset";
                                }
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Percent Auto Answer",
                    description: "Answers questions correctly or incorrectly depending on the goal grade given",
                    inputs: [{ name: "Target Grade", type: "number" }],
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function (target) {
                        if (!this.enabled) {
                            this.enabled = true;
                            const stateNode = getStateNode();
                            this.data = setInterval(
                                (TARGET) => {
                                    try {
                                        const question = stateNode.state.question || stateNode.props.client.question;
                                        if (stateNode.state.stage == "feedback" || stateNode.state.feedback) return document.querySelector('[class*="feedback"], [id*="feedback"]')?.firstChild?.click?.();
                                        else if (document.querySelector("[class*='answerContainer']") || document.querySelector("[class*='typingAnswerWrapper']")) {
                                            let correct = 0, total = 0;
                                            for (let corrects in stateNode.corrects) correct += stateNode.corrects[corrects];
                                            for (let incorrect in stateNode.incorrects) total += stateNode.incorrects[incorrect];
                                            total += correct;
                                            const yes = total == 0 || Math.abs(correct / (total + 1) - TARGET) >= Math.abs((correct + 1) / (total + 1) - TARGET);
                                            if (stateNode.state.question.qType != "typing") {
                                                const answerContainers = document.querySelectorAll("[class*='answerContainer']");
                                                for (let i = 0; i < answerContainers.length; i++) {
                                                    const contains = question.correctAnswers.includes(question.answers[i]);
                                                    if (yes == contains) return answerContainers[i]?.click?.();
                                                }
                                                answerContainers[0].click();
                                            } else Object.values(document.querySelector("[class*='typingAnswerWrapper']"))[1].children._owner.stateNode.sendAnswer(yes ? question.answers[0] : Math.random().toString(36).substring(2));
                                        }
                                    } catch {}
                                },
                                100,
                                (target ?? 100) / 100
                            );
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                }
            ],
            gold: [
                {
                    name: "Always Triple",
                    description: "Always get triple gold",
                    type: "toggle",
                    enabled: false,
                    data: { type: "multiply", val: 3, text: "Triple Gold!", blook: "Unicorn" },
                    run: function () {
                        let stateNode = getStateNode();
                        stateNode._choosePrize ||= stateNode.choosePrize;
                        if (!this.enabled) {
                            this.enabled = true;
                            stateNode.choosePrize = (i) => {
                                stateNode.state.choices[i] = this.data;
                                stateNode._choosePrize(i);
                            };
                        } else {
                            this.enabled = false;
                            if (stateNode._choosePrize) stateNode.choosePrize = stateNode._choosePrize;
                        }
                    },
                },
                {
                    name: "Auto Choose",
                    description: "Automatically picks the option that would give you the most gold",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(async () => {
                                let stateNode = getStateNode();
                                if (stateNode.state.stage == "prize") {
                                    stateNode.props.liveGameController.getDatabaseVal("c", (players) => {
                                        try {
                                            if (players == null) return;
                                            players = Object.entries(players);
                                            let most = 0, max = 0, index = -1;
                                            for (let i = 0; i < players.length; i++) if (players[i][0] != stateNode.props.client.name && players[i][1] > most) most = players[i][1];
                                            for (let i = 0; i < stateNode.state.choices.length; i++) {
                                                const choice = stateNode.state.choices[i];
                                                let value = stateNode.state.gold;
                                                if (choice.type == "gold") value = stateNode.state.gold + choice.val || stateNode.state.gold;
                                                else if (choice.type == "multiply" || choice.type == "divide") value = Math.round(stateNode.state.gold * choice.val) || stateNode.state.gold;
                                                else if (choice.type == "swap") value = most || stateNode.state.gold;
                                                else if (choice.type == "take") value = stateNode.state.gold + most * choice.val || stateNode.state.gold;
                                                if ((value || 0) <= max) continue;
                                                max = value;
                                                index = i + 1;
                                            }
                                            document.querySelector("div[class*='choice" + index + "']")?.click();
                                        } catch {}
                                    });
                                }
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Chest ESP",
                    description: "Shows what each chest will give you",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(() => {
                                getStateNode().state.choices.forEach(({ text }, index) => {
                                    let chest = document.querySelector(`div[class*='choice${index + 1}']`);
                                    if (!chest || chest.querySelector("div")) return;
                                    let choice = document.createElement("div");
                                    choice.style.color = "white";
                                    choice.style.fontFamily = "Eczar";
                                    choice.style.fontSize = "2em";
                                    choice.style.display = "flex";
                                    choice.style.justifyContent = "center";
                                    choice.style.transform = "translateY(200px)";
                                    choice.innerText = text;
                                    chest.append(choice);
                                });
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Remove Bad Choices",
                    description: "Removes the chance of getting Lose 25%, Lose 50%, and Nothing",
                    run: function () {
                        let iterator = Array.prototype[Symbol.iterator];
                        Array.prototype[Symbol.iterator] = function* values() {
                            if (this[0]?.type == "gold") {
                                Array.prototype[Symbol.iterator] = iterator;
                                console.log(this);
                                for (let i = 0; i < this.length; i++) if (this[i].type == "divide" || this[i].type == "nothing") this.splice(i--, 1);
                            }
                            yield* iterator.apply(this);
                        };
                        getStateNode().constructor.prototype.answerNext.call({ nextReady: true, here: true, state: { correct: true }, setState() {} });
                    },
                },
                {
                    name: "Set Gold",
                    description: "Sets amount of gold",
                    inputs: [{ name: "Gold", type: "number" }],
                    run: function (gold) {
                        let stateNode = getStateNode();
                        stateNode.setState({ gold, gold2: gold });
                        stateNode.props.liveGameController.setVal({
                            path: "c/" + stateNode.props.client.name + "/g",
                            val: gold,
                        });
                    },
                }
            ],
            crypto: [
                {
                    name: "Choice ESP",
                    description: "Shows what each choice will give you",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(() => {
                                let chest = document.querySelector("[class*=feedbackContainer]");
                                if (chest.children.length <= 4) {
                                    let choice = document.createElement("div");
                                    choice.style.color = "white";
                                    choice.style.fontFamily = "Inconsolata,Helvetica,monospace,sans-serif";
                                    choice.style.fontSize = "2em";
                                    choice.style.display = "flex";
                                    choice.style.justifyContent = "center";
                                    choice.style.marginTop = "675px";
                                    choice.innerText = getStateNode().state.choices[0].text;
                                    chest.append(choice);
                                }
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Password ESP",
                    description: "Highlights the correct password",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(() => {
                                let { state } = getStateNode();
                                if (state.stage == "hack")
                                    for (const button of document.querySelector("div[class*=buttonContainer]").children) {
                                        if (button.innerText == state.correctPassword) continue;
                                        button.style.outlineColor = "rgba(255, 64, 64, 0.8)";
                                        button.style.backgroundColor = "rgba(255, 64, 64, 0.8)";
                                        button.style.textShadow = "0 0 1px #f33";
                                    }
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Always Triple",
                    description: "Always get triple crypto",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval((state) => getStateNode().setState(state), 25, { choices: [{ type: "mult", val: 3, rate: 0.075, blook: "Brainy Bot", text: "Triple Crypto" }] });
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Auto Guess",
                    description: "Automatically guess the correct password",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(() => {
                                let { state } = getStateNode();
                                if (state.stage == "hack") for (const button of document.querySelector("div[class*=buttonContainer]").children) button.innerText == state.correctPassword && button.click();
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Remove Hack",
                    description: "Removes an attacking hack",
                    run: function () {
                        getStateNode().setState({ hack: "" });
                    },
                },
                {
                    name: "Set Crypto",
                    description: "Sets crypto",
                    inputs: [{ name: "Amount", type: "number" }],
                    run: function (amount) {
                        let stateNode = getStateNode();
                        stateNode.setState({ crypto: amount, crypto2: amount });
                        stateNode.props.liveGameController.setVal({
                            path: `c/${stateNode.props.client.name}/cr`,
                            val: amount,
                        });
                    },
                },
                {
                    name: "Set Password",
                    description: "Sets hacking password",
                    inputs: [{ name: "Custom Password", type: "string" }],
                    run: function (password) {
                        let stateNode = getStateNode();
                        stateNode.setState({ password });
                        stateNode.props.liveGameController.setVal({
                            path: `c/${stateNode.props.client.name}/p`,
                            val: password,
                        });
                    },
                }
            ],
            fishing: [
                {
                    name: "Remove Distractions",
                    description: "Removes distractions",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(() => {
                                getStateNode().setState({ party: "" });
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Frenzy",
                    description: "Sets everyone to frenzy mode",
                    run: function () {
                        let stateNode = getStateNode();
                        stateNode.props.liveGameController.setVal({
                            path: `c/${stateNode.props.client.name}`,
                            val: {
                                b: stateNode.props.client.blook,
                                w: stateNode.state.weight,
                                f: "Frenzy",
                                s: true,
                            },
                        });
                    },
                },
                {
                    name: "Send Distraction",
                    description: "Sends a distraction to everyone",
                    inputs: [{ name: "Distraction", type: "options", options: ["Crab", "Jellyfish", "Frog", "Pufferfish", "Octopus", "Narwhal", "Megalodon", "Blobfish", "Baby Shark"] }],
                    run: function (f) {
                        let stateNode = getStateNode();
                        stateNode.safe = true;
                        stateNode.props.liveGameController.setVal({
                            path: `c/${stateNode.props.client.name}`,
                            val: {
                                b: stateNode.props.client.blook,
                                w: stateNode.state.weight,
                                f,
                                s: true,
                            },
                        });
                    },
                },
                {
                    name: "Set Lure",
                    description: "Sets fishing lure (range 1 - 5)",
                    inputs: [{ name: "Lure (1 - 5)", type: "number", min: 1, max: 5 }],
                    run: function (lure) {
                        getStateNode().setState({ lure: Math.max(Math.min(lure - 1, 4), 0) });
                    },
                },
                {
                    name: "Set Weight",
                    description: "Sets weight",
                    inputs: [{ name: "Weight", type: "number" }],
                    run: function (weight) {
                        let stateNode = getStateNode();
                        stateNode.setState({ weight, weight2: weight });
                        stateNode.props.liveGameController.setVal({
                            path: `c/${stateNode.props.client.name}`,
                            val: {
                                b: stateNode.props.client.blook,
                                w: weight,
                                f: ["Crab", "Jellyfish", "Frog", "Pufferfish", "Octopus", "Narwhal", "Megalodon", "Blobfish", "Baby Shark"][Math.floor(Math.random() * 9)],
                            },
                        });
                    },
                }
            ],
            pirate: [
                {
                    name: "Heist ESP",
                    description: "Shows you what's under each chest during a heist",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    imgs: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(() => {
                                const stateNode = getStateNode();
                                if (stateNode.state.stage != "heist") return;
                                if (this.imgs == null) this.imgs = Array.prototype.map.call(Array.prototype.slice.call(document.querySelector("[class*=prizesList]").children, 1, 4), (x) => x.querySelector("img").src);
                                const esp = Object.values(document.querySelector("[class*=modal]"))[0].return.memoizedState.memoizedState;
                                for (const e of document.querySelectorAll("[class*=boxContent] > div")) e.remove();
                                const open = Object.values(document.querySelector("[class*=modal]"))[0].return.memoizedState.next.next.memoizedState;
                                Array.prototype.forEach.call(document.querySelector("[class*=chestsWrapper]").children, (container, i) => {
                                    const box = container.firstChild.firstChild;
                                    if (open.includes(i)) return (box.style.opacity = "");
                                    box.style.opacity = "0.5";
                                    let d = document.createElement("div");
                                    d.innerHTML = "<img src='" + this.imgs[2 - esp[i]] + "' style='max-width: 75%; max-height: 75%'></img>";
                                    d.className = "chestESP";
                                    d.style.position = "absolute";
                                    d.style.inset = "0";
                                    d.style.display = "grid";
                                    d.style.placeItems = "center";
                                    d.style.pointerEvents = "none";
                                    container.onclick = () => {
                                        d.remove();
                                        box.style.opacity = "";
                                    };
                                    container.firstChild.prepend(d);
                                });
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Max Levels",
                    description: "Maxes out all islands and your boat",
                    run: function () {
                        let stateNode = getStateNode();
                        stateNode.setState({ islandLevels: new Array(stateNode.state.islandLevels.length).fill(5) }, stateNode.updateBoatLevel);
                    },
                },
                {
                    name: "Set Doubloons",
                    description: "Sets Doubloons",
                    inputs: [{ name: "Amount", type: "number" }],
                    run: function (doubloons) {
                        let stateNode = getStateNode();
                        stateNode.setState({ doubloons });
                        stateNode.props.liveGameController.setVal({
                            path: `c/${stateNode.props.client.name}/d`,
                            val: doubloons,
                        });
                    },
                },
                {
                    name: "Start Heist",
                    description: "Starts a heist on someone",
                    inputs: [{ name: "Player", type: "options", options: () => {
                        let stateNode = getStateNode();
                        return stateNode.props.liveGameController._liveApp ? new Promise((res) => stateNode.props.liveGameController.getDatabaseVal("c", (players) => players && res(Object.keys(players)))) : [];
                    }}],
                    run: function (target) {
                        let stateNode = getStateNode();
                        stateNode.props.liveGameController.getDatabaseVal("c", function (val) {
                            if (val?.[target])
                                stateNode.setState({
                                    stage: "heist",
                                    heistInfo: { name: target, blook: val[target].b },
                                    prizeAmount: Math.max(1000, val[target].d || 0),
                                });
                        });
                    },
                }
            ],
            defense2: [
                {
                    name: "Max Tower Stats",
                    description: "Makes all placed towers overpowered",
                    run: function () {
                        getStateNode().state.towers.forEach((tower) => {
                            tower.stats.dmg = 1e6;
                            tower.stats.fireRate = 50;
                            tower.stats.ghostDetect = true;
                            tower.stats.maxTargets = 1e6;
                            tower.stats.numProjectiles &&= 100;
                            tower.stats.range = 100;
                            if (tower.stats.auraBuffs) for (const buff in tower.stats.auraBuffs) tower.stats.auraBuffs[buff] *= 100;
                        });
                    },
                },
                {
                    name: "Kill Enemies",
                    description: "Kills all the enemies",
                    run: function () {
                        let stateNode = getStateNode();
                        stateNode.game.current.config.sceneConfig.enemyQueue.length = 0;
                        stateNode.game.current.config.sceneConfig.physics.world.bodies.entries.forEach((x) => x?.gameObject?.receiveDamage?.(x.gameObject.hp, 1));
                    },
                },
                {
                    name: "Set Health",
                    description: "Sets your health",
                    inputs: [{ name: "Health", type: "number" }],
                    run: function (health) {
                        getStateNode().setState({ health });
                    },
                },
                {
                    name: "Set Coins",
                    description: "Sets your coins",
                    inputs: [{ name: "Coins", type: "number" }],
                    run: function (coins) {
                        getStateNode().setState({ coins });
                    },
                }
            ],
            cafe: [
                {
                    name: "Max Items",
                    description: "Maxes out all items",
                    run: function () {
                        let stateNode = getStateNode();
                        stateNode.state.items.forEach((item) => {
                            for (let i = 0; i < 5; i++) stateNode.state.upgrades[item]++;
                        });
                    },
                },
                {
                    name: "Set Customers",
                    description: "Sets amount of customers",
                    inputs: [{ name: "Customers", type: "number" }],
                    run: function (customers) {
                        getStateNode().setState({ customers });
                    },
                },
                {
                    name: "Set Money",
                    description: "Sets money",
                    inputs: [{ name: "Money", type: "number" }],
                    run: function (money) {
                        getStateNode().setState({ money });
                    },
                }
            ],
            factory: [
                {
                    name: "Max Blooks",
                    description: "Maxes out all blooks",
                    run: function () {
                        let stateNode = getStateNode();
                        stateNode.state.blooks.forEach((blook) => {
                            stateNode.state.blooks[blook.id] = 100;
                        });
                    },
                },
                {
                    name: "Set Level",
                    description: "Sets level",
                    inputs: [{ name: "Level", type: "number" }],
                    run: function (level) {
                        getStateNode().setState({ level });
                    },
                },
                {
                    name: "Set Money",
                    description: "Sets money",
                    inputs: [{ name: "Money", type: "number" }],
                    run: function (money) {
                        getStateNode().setState({ money });
                    },
                }
            ],
            racing: [
                {
                    name: "Instant Win",
                    description: "Instantly win the race",
                    run: function () {
                        let stateNode = getStateNode();
                        stateNode.state.progress = 100;
                    },
                },
                {
                    name: "Set Speed",
                    description: "Sets speed",
                    inputs: [{ name: "Speed", type: "number" }],
                    run: function (speed) {
                        getStateNode().setState({ speed });
                    },
                }
            ],
            rush: [
                {
                    name: "Max Points",
                    description: "Maxes out points",
                    run: function () {
                        getStateNode().setState({ points: 1000 });
                    },
                },
                {
                    name: "Set Points",
                    description: "Sets points",
                    inputs: [{ name: "Points", type: "number" }],
                    run: function (points) {
                        getStateNode().setState({ points });
                    },
                }
            ],
            kingdom: [
                {
                    name: "Max Resources",
                    description: "Maxes out all resources",
                    run: function () {
                        let stateNode = getStateNode();
                        stateNode.state.resources.forEach((resource) => {
                            stateNode.state.resources[resource.id] = 1000;
                        });
                    },
                },
                {
                    name: "Set Gold",
                    description: "Sets gold",
                    inputs: [{ name: "Gold", type: "number" }],
                    run: function (gold) {
                        getStateNode().setState({ gold });
                    },
                }
            ],
            santa: [
                {
                    name: "Max Gifts",
                    description: "Maxes out all gifts",
                    run: function () {
                        let stateNode = getStateNode();
                        stateNode.state.gifts.forEach((gift) => {
                            stateNode.state.gifts[gift.id] = 100;
                        });
                    },
                },
                {
                    name: "Set Nice",
                    description: "Sets nice level",
                    inputs: [{ name: "Nice", type: "number" }],
                    run: function (nice) {
                        getStateNode().setState({ nice });
                    },
                }
            ],
            flappy: [
                {
                    name: "Invincibility",
                    description: "Makes you invincible",
                    type: "toggle",
                    enabled: false,
                    data: null,
                    run: function () {
                        if (!this.enabled) {
                            this.enabled = true;
                            this.data = setInterval(() => {
                                getStateNode().setState({ invincible: true });
                            }, 50);
                        } else {
                            this.enabled = false;
                            clearInterval(this.data);
                            this.data = null;
                        }
                    },
                },
                {
                    name: "Set Score",
                    description: "Sets score",
                    inputs: [{ name: "Score", type: "number" }],
                    run: function (score) {
                        getStateNode().setState({ score });
                    },
                }
            ]
        };
        
        // Function to create cheat item with button
        function createCheatItem(cheat, index) {
            const item = document.createElement('div');
            item.style.margin = '3px 0';
            item.style.fontSize = '12px';
            item.style.display = 'flex';
            item.style.justifyContent = 'space-between';
            item.style.alignItems = 'center';
            
            const name = document.createElement('span');
            name.textContent = `${index + 1}. ${cheat.name}`;
            
            const button = document.createElement('button');
            button.style.background = cheat.type === 'toggle' && cheat.enabled ? 'green' : 'red';
            button.style.color = 'white';
            button.style.border = 'none';
            button.style.padding = '2px 6px';
            button.style.fontSize = '10px';
            button.style.cursor = 'pointer';
            button.textContent = cheat.type === 'toggle' ? (cheat.enabled ? 'DISABLE' : 'ENABLE') : 'EXECUTE';
            
            button.onclick = () => {
                if (cheat.type === 'toggle') {
                    // Toggle the cheat state first
                    cheat.enabled = !cheat.enabled;
                    // Update button text and color
                    button.textContent = cheat.enabled ? 'DISABLE' : 'ENABLE';
                    button.style.background = cheat.enabled ? 'green' : 'red';
                    // Call the cheat run function
                    cheat.run();
                    console.log(`${cheat.name} ${cheat.enabled ? 'enabled' : 'disabled'}`);
                } else {
                    // For execute buttons, just call run without parameters
                    cheat.run();
                    console.log(`${cheat.name} executed`);
                }
            };
            
            item.appendChild(name);
            item.appendChild(button);
            return item;
        }
        
        // Simple cheats list
        const cheats = document.createElement('div');
        cheats.id = 'cheatsList';
        
        // Function to update cheats display
        function updateCheatsDisplay(mode) {
            cheats.innerHTML = '';
            const cheatsList = originalCheats[mode] || originalCheats.global;
            cheatsList.forEach((cheat, index) => {
                cheats.appendChild(createCheatItem(cheat, index));
            });
        }
        
        // Update cheats when mode changes
        modeSelector.querySelector('#gameMode').addEventListener('change', (e) => {
            updateCheatsDisplay(e.target.value);
        });
        
        // Initial display
        updateCheatsDisplay('global');
        
        // Close button
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = 'X';
        closeBtn.style.position = 'absolute';
        closeBtn.style.top = '5px';
        closeBtn.style.right = '5px';
        closeBtn.style.background = 'red';
        closeBtn.style.color = 'white';
        closeBtn.style.border = 'none';
        closeBtn.style.padding = '5px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.onclick = () => {
            gui.style.display = 'none';
        };
        
        // Add everything
        gui.appendChild(header);
        gui.appendChild(modeSelector);
        gui.appendChild(cheats);
        gui.appendChild(closeBtn);
        
        // Make draggable
        let isDragging = false;
        let currentX, currentY, initialX, initialY, xOffset = 0, yOffset = 0;
        
        header.addEventListener('mousedown', dragStart);
        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', dragEnd);
        
        function dragStart(e) {
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
            
            if (e.target === header) {
                isDragging = true;
            }
        }
        
        function drag(e) {
            if (isDragging) {
                e.preventDefault();
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;
                xOffset = currentX;
                yOffset = currentY;
                
                gui.style.transform = `translate(${currentX}px, ${currentY}px)`;
            }
        }
        
        function dragEnd(e) {
            initialX = currentX;
            initialY = currentY;
            isDragging = false;
        }
        
        // Add to page
        document.body.appendChild(gui);
        
        console.log('✅ RMxCHEATS Menu Created Successfully!');
    }
    
    // Auto create menu
    setTimeout(() => {
        createSimpleMenu();
        console.log('🎮 RMxCHEATS LOADED! Menu should be visible now.');
    }, 1000);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key.toLowerCase() === 'e') {
            e.preventDefault();
            if (gui) {
                gui.style.display = gui.style.display === 'none' ? 'block' : 'none';
            } else {
                createSimpleMenu();
            }
        }
    });
    
    console.log('🎮 RMxCHEATS Script Loaded - Menu will appear in 1 second');
    
})();
