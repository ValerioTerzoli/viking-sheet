////counter constructor

const counters = (() => {

    //factory function to make an object for all elements with counters
    function makeCounterObj(name) {
        let value = 0;
        
        let countersSelector = [...document.querySelectorAll("#" + name.toLowerCase() + "Counters li")];
        
        const changeSelectorOrder = () => {
            countersSelector = [...countersSelector.slice(5), ...countersSelector.slice(0, 5)];
        };

        const getCountersSelector = () => countersSelector;
        return {name, value, changeSelectorOrder, getCountersSelector}
    }

    //function to return an array of all names of stats inside selected statContainer
    function getStatNames(containerName) {
        let returnArr = [];
        [...document.querySelectorAll("#" + containerName + " .statName")].forEach((element) => returnArr.push(element.textContent));
        return returnArr;
    }

    //declaration of all objects
    let HP = makeCounterObj("HP");
    let armor = makeCounterObj("Armor");
    let statsBig = [];
    getStatNames("statContainerMiddle").forEach((name) => statsBig.push(makeCounterObj(name)));
    let statsSmall = [];
    getStatNames("statContainerTop").forEach((name) => statsSmall.push(makeCounterObj(name)));
    statsSmall.forEach((obj) => obj.changeSelectorOrder());
    getStatNames("statContainerBottom").forEach((name) => statsSmall.push(makeCounterObj(name)));

    //function to add event listeners to GUI for counters
    function addToggleCounters(obj){
        const array = obj.getCountersSelector();
        array.forEach((counter, i) => {
            counter.addEventListener("mouseenter", () => {
                array.forEach((element, j) => element.classList.toggle("hover", j <= i));
            });
            counter.addEventListener("mouseleave", () => {
                array.forEach((element) => element.classList.remove("hover"))
            });
            counter.addEventListener("click", () => {
                const isLastActive =
                    counter.classList.contains("active") &&
                    (i === array.length - 1 || !array[i + 1].classList.contains("active"));
                if(isLastActive){
                    array[i].classList.remove("active");
                    obj.value = i;
                }
                else {
                    array.forEach((element, j) => {
                        element.classList.toggle("active", j <= i);
                        obj.value = i + 1;
                    });
                }
                save();
            });
        });
    }

    addToggleCounters(HP);
    addToggleCounters(armor);
    statsBig.forEach((stat) => addToggleCounters(stat));
    statsSmall.forEach((stat) => addToggleCounters(stat));

    return {HP, armor, statsBig, statsSmall};
})();





/*
function changeOrder(string) {
    const arrOne = [...document.querySelectorAll("#" + string + " li")].splice(5);
    const arrTwo = [...document.querySelectorAll("#" + string + " li")].splice(0, 5);
    return [...arrOne, ...arrTwo];
}

//HP bar

let HP = {
    name: "HP",
    value: 0,
    counters: [...document.querySelectorAll("#healthCounters li")]
};
addToggleCounters(HP);

//armor bar

let armor = {
    name: "Armor",
    counters: armorCounters = [...document.querySelectorAll("#armorCounters li")]
};
addToggleCounters(armor);

//statsBig

let statsBig = [
    {name: "Strength",
    value: 0,
    counters: [...document.querySelectorAll("#strengthCounters li")]},
    {name: "Knowledge",
    value: 0,
    counters: [...document.querySelectorAll("#knowledgeCounters li")]},
    {name: "Tenacity",
    value: 0,
    counters: [...document.querySelectorAll("#tenacityCounters li")]},
    {name: "Confidence",
    value: 0,
    counters: [...document.querySelectorAll("#confidenceCounters li")]},
    {name: "Lithe",
    value: 0,
    counters: [...document.querySelectorAll("#litheCounters li")]}
];

statsBig.forEach((obj) => addToggleCounters(obj));

//statsSmall

let statsSmall = [
    {name: "Precision",
    value: 0,
    counters: changeOrder("precisionCounters")},
    {name: "Athletics",
    value: 0,
    counters: changeOrder("athleticsCounters")},
    {name: "Brawl",
    value: 0,
    counters: changeOrder("brawlCounters")},
    {name: "Convince",
    value: 0,
    counters: changeOrder("convinceCounters")},
    {name: "Empathy",
    value: 0,
    counters: changeOrder("empathyCounters")},
    {name: "Hide",
    value: 0,
    counters: changeOrder("hideCounters")},
    {name: "Intimidate",
    value: 0,
    counters: changeOrder("intimidateCounters")},
    {name: "Awareness",
    value: 0,
    counters: changeOrder("awarenessCounters")},
    {name: "Performance",
    value: 0,
    counters: [...document.querySelectorAll("#performanceCounters li")]},
    {name: "Survival",
    value: 0,
    counters: [...document.querySelectorAll("#survivalCounters li")]},
    {name: "Sailing",
    value: 0,
    counters: [...document.querySelectorAll("#sailingCounters li")]},
    {name: "Lore",
    value: 0,
    counters: [...document.querySelectorAll("#loreCounters li")]},
    {name: "Craftsmanship",
    value: 0,
    counters: [...document.querySelectorAll("#craftsmanshipCounters li")]},
    {name: "Guile",
    value: 0,
    counters: [...document.querySelectorAll("#guileCounters li")]},
    {name: "Combat",
    value: 0,
    counters: [...document.querySelectorAll("#combatCounters li")]},
    {name: "Insight",
    value: 0,
    counters: [...document.querySelectorAll("#insightCounters li")]}
];

statsSmall.forEach((obj) => addToggleCounters(obj));*/



// Unified list of all counter groups from the object declarations
const allGroups = [
    { key: "health", obj: counters.HP },
    { key: "armor", obj: counters.armor },
    ...counters.statsBig.map((obj, i) => ({ key: obj.name.toLowerCase(), obj })),
    ...counters.statsSmall.map((obj, i) => ({ key: obj.name.toLowerCase(), obj })),
];

// --- SAVE ---
function save() {
    const data = {};

    allGroups.forEach(({ key, obj }) => {
        data[key] = obj.counters.filter(c => c.classList.contains("active")).length;
    });

    const textareas = document.querySelectorAll("#text textarea");
    data["text_0"] = textareas[0].value;
    data["text_1"] = textareas[1].value;

    data["shieldValue"] = document.getElementById("shieldValue").value;
    data["shieldCurrent"] = document.querySelector("#shieldDurabilityContainer #current").value;
    data["shieldMax"] = document.querySelector("#shieldDurabilityContainer #max").value;
    data["reflexCurrent"] = document.querySelector("#reflexContainer #current").value;
    data["reflexMax"] = document.querySelector("#reflexContainer #max").value;

    data["incrementCounter"] = document.getElementById("incrementCounter").value;
    data["stun"] = document.getElementById("stun").value;
    data["knockdown"] = knockdownBtn.classList.contains("newActive");
    data["bleed"] = document.getElementById("bleed").value;
    data["burn"] = document.getElementById("burn").value;

    localStorage.setItem("pongersSheet", JSON.stringify(data));
}


// --- RESTORE ---
function restore() {
    const raw = localStorage.getItem("pongersSheet");
    if (!raw) return;
    const data = JSON.parse(raw);

    allGroups.forEach(({ key, obj }) => {
        const count = data[key] || 0;
        obj.getCountersSelector().forEach((c, i) => c.classList.toggle("active", i < count));
        obj.value = count;
    });

    const textareas = document.querySelectorAll("#text textarea");
    if (data["text_0"]) textareas[0].value = data["text_0"];
    if (data["text_1"]) textareas[1].value = data["text_1"];

    if (data["shieldValue"]) document.getElementById("shieldValue").value = data["shieldValue"];
    if (data["shieldCurrent"]) document.querySelector("#shieldDurabilityContainer #current").value = data["shieldCurrent"];
    if (data["shieldMax"]) document.querySelector("#shieldDurabilityContainer #max").value = data["shieldMax"];
    if (data["reflexCurrent"]) document.querySelector("#reflexContainer #current").value = data["reflexCurrent"];
    if (data["reflexMax"]) document.querySelector("#reflexContainer #max").value = data["reflexMax"];

    if (data["incrementCounter"]) document.getElementById("incrementCounter").value = data["incrementCounter"];
    if (data["stun"]) document.getElementById("stun").value = data["stun"];
    if (data["knockdown"]) document.getElementById("knockdown").classList.add("newActive");
    if (data["bleed"]) document.getElementById("bleed").value = data["bleed"];
    if (data["burn"]) document.getElementById("burn").value = data["burn"];
}

restore();

// --- RESET ---
function reset() {
    allGroups.forEach(({ obj }) => {
        obj.getCountersSelector().forEach(c => c.classList.remove("active", "hover"));
        obj.value = 0;
    });

    document.querySelectorAll("#sheet input[type='number']").forEach(input => input.value = "");
    document.querySelectorAll("#text textarea").forEach(ta => ta.value = "");

    document.getElementById("extraDice").value = "0";
    document.getElementById("incrementCounter").value = "0";
    document.getElementById("stun").value = "0";
    document.getElementById("knockdown").value = "0";
    document.getElementById("bleed").value = "0";
    document.getElementById("burn").value = "0";
    document.getElementById("statOne").value = "None";
    document.getElementById("statTwo").value = "None";
    currentBigStat = none;
    currentSmallStat = none;

    newApproachBtn.classList.remove("newActive");
    passToCounterBtn.classList.remove("newActive");
    knockdownBtn.classList.remove("newActive");

    localStorage.removeItem("pongersSheet");
    window.location.reload(true);
}

document.getElementById("reset").addEventListener("click", () => {
    if (confirm("Reset all values?")) reset();
});  



//dice roller
const display = document.getElementById("display");
const displayFinal = document.getElementById("displayFinal");
const newApproachBtn = document.getElementById("newApproach");
newApproachBtn.addEventListener("click", () => {
    newApproachBtn.classList.toggle("newActive");
});
const passToCounterBtn = document.getElementById("passToCounter");
passToCounterBtn.addEventListener("click", () => {
    passToCounterBtn.classList.toggle("newActive");
});
let exploded = 0;
function rollDice(n){
    let total = 0;
    if(n == 0) display.innerHTML += "0";
    else {
        for(let i = 0;i < n; i++) {
            const currentRoll = Math.floor(Math.random() * 10) + 1;
            const currentRollPrint = currentRoll === 10 ? '<span style="color:rgb(48, 222, 48)">10</span>' : `${currentRoll}`;
            total += currentRoll;
            if(!(i == n - 1)) display.innerHTML += `${currentRollPrint} + `;
            else display.innerHTML += `${currentRollPrint}`;
            if(currentRoll == 10) exploded++;
        }
    }
    return total;
}

function rollExploded() {
    let total = 0;
    let currentExploded = exploded;
    for(let isFirst = true;!(exploded == 0);isFirst = false) {
        if(!isFirst) display.innerHTML += " + ";
        total += rollDice(currentExploded);
        exploded = exploded - currentExploded;
        currentExploded = exploded;
    }
    return total;
}

function rollWithStats(statOne, statTwo) {
    display.innerHTML = "";
    let total = 0;
    let isFirstLine = true;
    if(!(statOne.name == undefined)){
        display.innerHTML += `${statOne.name}: `;
        total += rollDice(statOne.value);
        isFirstLine = false;
    }
    if(!(statTwo.name == undefined)){
        if(!isFirstLine) display.innerHTML += `\n`;
        display.innerHTML += `${statTwo.name}: `;
        total += rollDice(statTwo.value);
        isFirstLine = false;
    }
    if(HP.value <= 24) {
        if(!isFirstLine) display.innerHTML += `\n`;
        let adrenaline = 1;
        if(HP.value <=12) adrenaline++;
        if(HP.value <=6) adrenaline++;
        display.innerHTML += `Adrenaline: `;
        total += rollDice(adrenaline);
        isFirstLine = false;
    }
    if(!(document.getElementById("extraDice").valueAsNumber == 0)) {
        if(!isFirstLine) display.innerHTML += `\n`;
        display.innerHTML += `Extra: `;
        total += rollDice(document.getElementById("extraDice").valueAsNumber);
        isFirstLine = false;
    }
    if(newApproachBtn.classList.contains("newActive")) {
        if(!isFirstLine) display.innerHTML += `\n`;
        display.innerHTML += `New Approach: `;
        total += rollDice(1);
        isFirstLine = false;
    }
    if(!(exploded == 0)) {
        if(!isFirstLine) display.innerHTML += `\n`;
        display.innerHTML += `Exploded: `;
        total += rollExploded();
        isFirstLine = false;
    }
    displayFinal.innerHTML = `Total: ${total}`;
    displayFinal.innerHTML += `\nIncrements: ${Math.floor(total / 10)}`;
    if(passToCounterBtn.classList.contains("newActive")) {
        document.getElementById("incrementCounter").value = Math.floor(total / 10);
        save();
    }
}

const none = {};
let currentBigStat = none;
document.getElementById("statOne").addEventListener("change", (e) => {
    if(e.target.value == "None") currentBigStat = none;
    else currentBigStat = statsBig.find((element) => element.name === e.target.value);
});

let currentSmallStat = none;
document.getElementById("statTwo").addEventListener("change", (e) => {
    if(e.target.value == "None") currentSmallStat = none;
    else currentSmallStat = statsSmall.find((element) => element.name === e.target.value);
});

document.getElementById("rollBtn").addEventListener("click", () => rollWithStats(currentBigStat, currentSmallStat)); 

document.querySelectorAll("input[type='number']").forEach(input => {
    input.addEventListener("input", save);
});

document.querySelectorAll("textarea").forEach(ta => {
    ta.addEventListener("input", save);
});



//stun
document.getElementById("stunImg").addEventListener("click", () => {
    const stunCounter = document.getElementById("stun");
    if(stunCounter.value > 0) {
        if(confirm("Update stun?")) {
            const increments = document.getElementById("incrementCounter");
            if(increments.valueAsNumber < stunCounter.valueAsNumber) increments.valueAsNumber = 0;
            else increments.valueAsNumber = increments.valueAsNumber - stunCounter.valueAsNumber;
            if(stunCounter.valueAsNumber < 2) stunCounter.valueAsNumber = 0;
            else stunCounter.valueAsNumber = stunCounter.valueAsNumber - 2;
            save();
        }
    }
});

//knockdown
const knockdownBtn = document.getElementById("knockdown");
knockdownBtn.addEventListener("click", () => {
    if(knockdownBtn.classList.contains("newActive")) {
        if(document.getElementById("incrementCounter").value >= 2) {
            if(confirm("Spend 2 increments to get up?")) {
                document.getElementById("incrementCounter").value = document.getElementById("incrementCounter").value - 2;
                knockdownBtn.classList.toggle("newActive");
            }
        }
        else alert("Not enough increments to get up");
    }
    else knockdownBtn.classList.toggle("newActive");
    save();
});

//bleed
document.getElementById("bleedImg").addEventListener("click", () => {
    const bleedCounter = document.getElementById("bleed");
    if(bleedCounter.value > 0) {
        if(confirm("Update bleed?")) {
            HP.value = HP.value - bleedCounter.value;
            HP.counters.forEach((element, j) => {
                element.classList.toggle("active", j < HP.value);
            });
            if(bleedCounter.valueAsNumber < 2) bleedCounter.valueAsNumber = 0;
            else bleedCounter.valueAsNumber = bleedCounter.valueAsNumber - 2;
            save();
        }
    }
});

//burn
document.getElementById("burnImg").addEventListener("click", () => {
    const burnCounter = document.getElementById("burn");
    if(burnCounter.value > 0) {
        if(confirm("Update burn?")) {
            HP.value = HP.value - burnCounter.value;
            HP.counters.forEach((element, j) => {
                element.classList.toggle("active", j < HP.value);
            });
            if(burnCounter.valueAsNumber >= 1 && burnCounter.valueAsNumber < 5) burnCounter.valueAsNumber++;
            else if(burnCounter.valueAsNumber >= 5) burnCounter.valueAsNumber = burnCounter.valueAsNumber + 3;
            save();
        }
    }
});