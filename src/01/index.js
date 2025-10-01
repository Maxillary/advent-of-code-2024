import { readFile } from '_utils/file'

const solve = (data) => {
  var lefts = []
  var rights = []
  data.forEach((line) => {
    const parts = line.split('   ')
    lefts.push(Number(parts[0]))
    rights.push(Number(parts[1]))
  })
  lefts.sort()
  rights.sort()
  var distance = 0
  lefts.forEach((left, index) => {
    distance += Math.abs(left - rights[index] || 0)
  })
  console.log('> result 1:', distance)

  const quantities = rights.reduce((counts, currentValue) => {
    counts[currentValue] = (counts[currentValue] || 0) + 1
    return counts
  }, {})
  var similarity = 0
  lefts.forEach((left) => {
    similarity += left * quantities[left] || 0
  })
  console.log('> result 2:', similarity)
}

export default function () {
  console.log('--- Day 01: Historian Hysteria ---')

  const data = readFile('01/input.in').split('\n')

  return solve(data)
}
