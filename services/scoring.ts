export type ScoreWeights={judge:number;peer?:number;coreTeam?:number};
export function validateWeights(weights:ScoreWeights){const total=weights.judge+(weights.peer??0)+(weights.coreTeam??0);if(total!==100)throw new Error("Scoring weights must equal 100%");return true}
export function calculateScore(scores:{judge:number;peer?:number;coreTeam?:number},weights:ScoreWeights){validateWeights(weights);return Number(((scores.judge*weights.judge+(scores.peer??0)*(weights.peer??0)+(scores.coreTeam??0)*(weights.coreTeam??0))/100).toFixed(2))}
export const defaultScoring={standard:{judge:50,peer:50},final:{judge:80,coreTeam:20}} satisfies Record<string,ScoreWeights>;
