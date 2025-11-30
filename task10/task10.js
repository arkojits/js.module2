const candidateCount = Number(prompt("How many candidates?"));
const candidates = [];


for (let i = 0; i < candidateCount; i++) {
  const name = prompt(`Name for candidate ${i+1}:`);
  candidates.push({ name: name, votes: 0 });
}


const voterCount = Number(prompt("How many voters?"));


for (let i = 0; i < voterCount; i++) {
  const vote = prompt(`Voter ${i+1}, who do you vote for? (leave empty for blank vote)`);

  if (vote === "") continue;

  const candidate = candidates.find(c => c.name === vote);
  if (candidate) {
    candidate.votes++;
  }
}


candidates.sort((a, b) => b.votes - a.votes);


console.log(`The winner is ${candidates[0].name} with ${candidates[0].votes} votes.`);
console.log("results:");

for (const c of candidates) {
  console.log(`${c.name}: ${c.votes} votes`);
}
