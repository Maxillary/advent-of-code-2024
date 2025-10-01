import { readFile } from '_utils/file'

const solve = (data) => {
  var lefts = []
  var rights = []
  data.forEach((line) => {
    lefts.push(Number(line[0]))
    rights.push(Number(line[4]))
  })
  lefts.sort()
  rights.sort()
  var distance = 0
  lefts.forEach((left, index) => {
    distance += Math.abs(left - rights[index])
  })
  console.log('> result 1:', distance)

  // and the second part here
  // console.log('> result 2:')
}

export default function () {
  console.log('--- Day 01: Historian Hysteria ---')

  const data = readFile('01/input.in').split('\n')

  return solve(data)
}
