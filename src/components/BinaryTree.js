import React from 'react';

// A symmetric binary fractal, with sixty-degree splits matching the reference.
const branches = [];
function branch(x, y, length, angle, depth, seed) {
  const endX = x + Math.cos(angle) * length;
  const endY = y + Math.sin(angle) * length;
  branches.push({path: `M${x},${y} L${endX},${endY}`, depth, seed});
  if (depth > 0) {
    branch(endX, endY, length * .61, angle - Math.PI / 3, depth - 1, seed * 2);
    branch(endX, endY, length * .61, angle + Math.PI / 3, depth - 1, seed * 2 + 1);
  }
}
branch(450, 610, 220, -Math.PI / 2, 9, 1);

export default function BinaryTree() {
  return <svg className="binary-tree" viewBox="0 0 900 650" aria-hidden="true" focusable="false">
      <g className="binary-tree-canopy">{branches.map((item, index) => <path key={index} d={item.path} pathLength="1"
        strokeWidth={Math.max(.65, item.depth * .2)} style={{'--branch-delay': `${(9 - item.depth) * .38}s`}} />)}</g>
    </svg>;
}
