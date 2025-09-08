import { useState, useEffect } from 'react'
import axios from 'axios'
import Filter from './components/Filter'
import Notification from './components/Notification'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import personServices from './services/personServices'
import './index.css'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    axios.get('http://localhost:3001/persons')
    .then(response => setPersons(response.data))
  }, [])

  const showNotification = (msg, status) => {
    setNotification({ msg, status })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const handleExistingPerson = existingPerson => {
    if (newNumber.length && newNumber !== existingPerson.number) {
      const isUpdateNumber = window.confirm(
        `${existingPerson.name} is already added to phonebook, replace the old number with a new one?`
      )

      if (isUpdateNumber) {
        personServices.updatePerson(existingPerson.id, {
          ...existingPerson,
          number: newNumber
        }).then(response => {
          setPersons(persons.map(person => (
            person.id === response.id ? response : person
          )))
          showNotification(`Updated number for ${response.name}`, true)
          setNewName('')
          setNewNumber('')
        })
        .catch(() => {
          showNotification(`Information of ${existingPerson.name} has already been removed from server`, false)
          setPersons(persons.filter(person => person.id !== existingPerson.id))
        })
      }
    } else {
      alert(`${newName} is already added to phonebook`)
    }
  }

  const handleAddPerson = event => {
    event.preventDefault()
    const existingPerson = persons.find(person => {
      return person.name === newName
    })
    
    if (existingPerson) {
      handleExistingPerson(existingPerson)
      return
    }
    const newPerson = {
      name: newName,
      number: newNumber
    }
    personServices.addPerson(newPerson).then(response => {
      setPersons([...persons, response])
      showNotification(`Added ${response.name}`, true)
    })
    setNewName('')
    setNewNumber('')
  }

  const handleDeletePerson = id => {
    personServices.deletePerson(id).then(response => {
        setPersons(persons.filter(person => {
          return person.id !== response.id
      }))
    })
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification
        msg={notification && notification.msg}
        status={notification && notification.status} 
      />
      <Filter filter={filter} setFilter={setFilter} />
      <h3>Add a new</h3>
      <PersonForm
        addPerson={handleAddPerson}
        newName={newName}
        setNewName={setNewName}
        newNumber={newNumber}
        setNewNumber={setNewNumber}
      />
      <h3>Numbers</h3>
      <Persons
        persons={persons}
        filter={filter}
        handleDeletePerson={handleDeletePerson}
      />
    </div>
  )
}

export default App