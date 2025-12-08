
export const HarryCards = ({ data }) => {

    return (
        <div className="cards-wrapper">
            <ul className="cards">
                {data.map(item => {
                    const houseName = item.house || 'no-house';
                    const changingBorder = `card card-${houseName.toLowerCase()}`;

                    return (
                        <li key={item.id} className={changingBorder}>
                            <p className={` status ${item.alive ? 'alive-person' : 'dead-person'}`}> {item.alive ? 'Alive' : 'Dead'}</p>
                            <img src={item.image} alt={`image of ${item.name}`} />
                            <div className="card-text">
                                <p>Name: {item.name}</p>
                                <p>Species: {item.species}</p>
                                <p>D.O.B: {item.dateOfBirth}</p>
                                <p>Gender: {item.gender}</p>
                                <p>Ancestry: {item.ancestry}</p>
                                <p>House: {item.house}</p>

                            </div>
                        </li>)
                })}
            </ul>
        </div>
    )
}