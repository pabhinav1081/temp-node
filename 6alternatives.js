const _=require('lodash')
const items=[1,[2,3,4]]
const niew = _.flattenDeep(items)
console.log(niew)