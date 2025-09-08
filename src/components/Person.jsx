const Person = ({ person, handleDeletePerson }) => {
    const handleClickDelete = () => {
        const confirmDelete = window.confirm(
            `Delete ${person.name}?`
        )
        if (confirmDelete) {
            handleDeletePerson(person.id)
        }
    }

    return (
        <div>
            {person.name}{' '}{person.number}{' '}
            <button
                onClick={handleClickDelete}
            >
                delete
            </button>
        </div>
    )
}

export default Person