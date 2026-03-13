export function Name () {
    const image = "https://i.imgur.com/7vQD0fPs.jpg";
    const description = "Photoshop";
    const name = "Soubhagya Kumar Mishra";
    return (
        <>
        <h1>Hello, {name}</h1>
        <p>Welcome to My World.</p>
        <img
        className="avatar"
        src={image} alt={description} />
        </>
    );
}

export default function ToDoList () {
    return (
        <Name/>
    );
}