import { useLoaderData } from "react-router";


const Phone = () => {
    const phone =useLoaderData()
    return (
        <div>
            <h1>This is phone component!!!</h1>
            <h1>{phone.name}</h1>
            <img src={phone.image} />
            <p>{phone.description}</p>
        </div>
    );
};

export default Phone;