
function choiceMakerWorlds () {
    const words = ['yes','no', 'maybe', 'ask me later'];

const randomIndex = Math.floor(Math.random() * words.length);

return words[randomIndex];
}

const choiceWorlds = choiceMakerWorlds();
console.log(choiceWorlds);







