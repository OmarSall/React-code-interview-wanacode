function UserAddressSection({address}) {
    if (!address) {
        return <p>No address found</p>
    }

    return (
        <div>
            <h4>Address:</h4>
            <p>
                {address.street}, {address.city}, {address.state}{' '}
                {address.zipCode}
            </p>
        </div>
    );
}
export default UserAddressSection;