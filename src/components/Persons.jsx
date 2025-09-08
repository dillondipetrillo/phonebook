import Person from './Person'

const Persons = ({
    persons,
    filter,
    handleDeletePerson
}) => {
    return (
        <>
            {persons.filter(p => {
                return p.name.toLowerCase().includes(filter.toLowerCase())
            }).map(person => {
                return (
                    <Person
                        key={person.id}
                        person={person}
                        handleDeletePerson={handleDeletePerson}
                    />
                )
            })}
        </>
    )
}

export default Persons