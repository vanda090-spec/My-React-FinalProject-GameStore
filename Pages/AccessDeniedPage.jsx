import { Link } from "react-router-dom"

export default function AccessDeniedPage() {

    return (
        <>
            <h1>403 - Access Denied</h1>
            <p>You do not have permission to access this page.</p>
            <Link to={"/"}> Back to home</Link>
        </>
    )
}