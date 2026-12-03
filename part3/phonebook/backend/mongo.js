const mongoose = require('mongoose')

const username = 'phonebook'
const password = process.argv[2]
const databaseName = 'phonebook'
const appName = 'FullstackOpen'

const url = `mongodb+srv://${username}:${password}@fullstackcluster.mygiplf.mongodb.net/${databaseName}?retryWrites=true&w=majority&appName=${appName}`

mongoose.set('strictQuery', false)

mongoose.connect(url, { family: 4 })

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

if (process.argv.length === 3) {
  Person.find({}).then(result => {
    console.log('phonebook:')

    result.forEach(person => {
      console.log(person.name, person.number)
    })

    mongoose.connection.close()
  })
} else {
  const person = new Person({
    name: process.argv[3],
    number: process.argv[4],
  })

  person.save().then(result => {
    console.log(`added ${result.name} number ${result.number} to phonebook`)

    mongoose.connection.close()
  })
}