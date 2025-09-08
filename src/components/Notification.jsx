const Notification = ({ msg, status }) => {
    if (msg === null) return

    return (
        <div className={`status ${status ? 'success' : 'error'}`}>
            <p style={{margin: '0'}}>{msg}</p>
        </div>
    )
}

export default Notification