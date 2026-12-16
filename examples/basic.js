import { layoutRanking } from 'motion-graphics-core';

const result = layoutRanking([
  { id: 'C', value: 4 }, { id: 'A', value: 8 }, { id: 'B', value: 8 }
]);
console.log(JSON.stringify(result, null, 2));
