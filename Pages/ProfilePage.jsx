import { useProfile } from "../Hooks/useProfile";


export default function ProfilePage() {

    const { user, loading, error } = useProfile()

    if (loading) {
        return <h1>Loading...</h1>
    }
    if (error) {
        return <h1>{error}</h1>
    }
    if (user === null) {
        return <h1>Profile not found</h1>
    }
    return (
        <>
            <h1>{user.userName} Profile</h1>
            <h1>User ID:{user.userID}</h1>
            <h1>Name:{user.userName}</h1>
            <h1>Email:{user.userEmail}</h1>
            <h1>Phone:{user.userPhone}</h1>
            <h1>Country:{user.userCountry}</h1>
        </>
    )
}

