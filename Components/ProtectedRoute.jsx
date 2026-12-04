import { Navigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';


export default function ProtectedRoute({ children, allowedRoles }) {


    const { token, role } = useAuth()
    
    if (!token || !role ) {
        return <Navigate to="/login" replace />
    }
    if(!allowedRoles.includes(role)){
        return <Navigate to="/access-denied" replace />
    }

    return children
}