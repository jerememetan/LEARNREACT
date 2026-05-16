import { Link } from 'react-router-dom'; // Optional: Use for internal routing

export default function NotFound(){
    return (
        <div>
            Error: Page not found
            <div>
            <Link to="/1">Go Back to Page 1</Link>
            </div>

        </div>

    )
}