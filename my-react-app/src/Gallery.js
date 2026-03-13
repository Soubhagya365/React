export function Profile () {
    return (
        <>
        <img src="https://i.imgur.com/MK3eW3As.jpg" alt="Scientist" />
        <h1>Albert Einstein</h1>
        </>
    )
}

export default function Gallery () {
    return (
        <>
        <h1>Silu</h1>
        <Profile/>
        <Profile/>
        <Profile/>
        </>
    );
}