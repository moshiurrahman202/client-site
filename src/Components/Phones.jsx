import { Link, useLoaderData } from "react-router";

const Phones = () => {
    const phones = useLoaderData()
    return (
        <div>
            <h1>This is all phones component length: {phones.length} !!</h1>
            {
                phones.map(phone => <li key={phone.id}><Link to={`/phone/${phone.id}`}>{phone.name}</Link></li>)
            }
        </div>
    );
};

export default Phones;