import {useState, useEffect, useMemo} from 'react';

const users = [
    {
        id: 1,
        name: 'John Doe',
        age: 25,
        email: 'john@example.com',
        phone: '555-0101',
    },
    {
        id: 2,
        name: 'Jane Smith',
        age: 30,
        email: 'jane@example.com',
        phone: '555-0102',
    },
    {
        id: 3,
        name: 'Bob Johnson',
        age: 35,
        email: 'bob@example.com',
        phone: '555-0103',
    },
    {
        id: 4,
        name: 'Alice Brown',
        age: 28,
        email: 'alice@example.com',
        phone: '555-0104',
    },
]; // ...1000

const usersAddresses = [
    {
        id: 1,
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        userIds: [1, 2],
    },
    {
        id: 2,
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90210',
        userIds: [3],
    },
    {
        id: 3,
        street: '789 Pine Rd',
        city: 'Chicago',
        state: 'IL',
        zipCode: '60601',
        userIds: [4],
    },
    {
        id: 4,
        street: '321 Elm St',
        city: 'Miami',
        state: 'FL',
        zipCode: '33101',
        userIds: [],
    },
    // ...1000
];

function UsersList() {
    const [usersData, setUsersData] = useState([]);
    const [addressesData, setAddressesData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                const [usersData, addressesData] = await Promise.all([
                    Promise.resolve(users),
                    Promise.resolve(usersAddresses)
                ]);
                setUsersData(usersData);
                setAddressesData(addressesData);
            } catch (error) {
                console.error('Error loading data: ', error);
            } finally {
                setLoading(false);
            }
        };

        void loadData();
    }, []); // 1

    const addressByUserId = useMemo(() => {
        const usersMap = {}
        for (const address of addressesData) {
            for (const id of address.userIds) {
                usersMap[id] = address;
            }
        }
        return usersMap;
    }, [addressesData]);

    const userById = useMemo(() => {
        const usersMap = {};
        for (const user of usersData) {
            usersMap[user.id] = user;
        }
        return usersMap;
    }, [usersData]);

    const getRoommates = userId => {
        const address = addressByUserId[userId];
        if (!address) {
            return [];
        }
        return address.userIds
            .filter(id => id !== userId)
            .map(id => userById[id])
            .filter(Boolean)
    };

    if (loading) {
        return <div>Loading users...</div>;
    }

    return (
        <div>
            {usersData.map(user => {
                const address = addressByUserId[user.id];
                const roommates = getRoommates(user.id);

                return (
                    <div key={user.id} className={'userInfo'}>
                        <h3>{user.name}</h3>
                        <p>Age: {user.age}</p>
                        <p>Email: {user.email}</p>
                        <p>Phone: {user.phone}</p>

                        {address ? (
                            <div>
                                <h4>Address:</h4>
                                <p>
                                    {address.street}, {address.city}, {address.state}{' '}
                                    {address.zipCode}
                                </p>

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
                        ) : (
                            <p>No address found</p>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

export default UsersList;
