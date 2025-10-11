function UserRoommatesSection({ roommates }) {
    return (
        <div>
            <h4>Roommates:</h4>
            {roommates.length > 0 ? (
                <ul>
                    {roommates.map(roommate => (
                        <li key={roommate.id}>{roommate.name}</li>
                    ))}
                </ul>
            ) : (
                <p>No roommates</p>
            )}
        </div>
    );
}

export default UserRoommatesSection;