import { useLocation } from "react-router-dom";

export default function HomePage() {
    const location=useLocation()
    return (
        <>
        <h1>{location.state?.message}</h1>
        <h1>Home Page</h1>
        </>
    );
}

