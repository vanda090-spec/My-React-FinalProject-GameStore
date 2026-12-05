
import { Button } from '@mui/material';

export default function Pagination({ currentPage, totalPage, setCurrentPage }) {

    const buttonStyle = {
        color: "var(--color-primary)",
        borderColor: "var(--color-primary)",
        borderRadius: "8px",
        textTransform: "none",
        padding: "8px 20px",

        "&:hover": {
            backgroundColor: "var(--color-primary)",
            color: "white",
            borderColor: "var(--color-primary)"
        },

        "&.Mui-disabled": {
            color: "var(--color-muted)",
            borderColor: "var(--color-border)",
            opacity: 0.5
        }
    }

    return (
        <div className="flex flex-col items-center gap-4 mt-8">

            <div className="flex items-center gap-4">
                <Button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}
                    variant="outlined"
                    sx={buttonStyle}>Previous</Button>
                <p className="text-muted text-sm"> Page {currentPage} of {totalPage} </p>
                <Button disabled={currentPage === totalPage} onClick={() => setCurrentPage(currentPage + 1)}
                    variant="outlined"
                    sx={buttonStyle}>Next</Button>
            </div>

        </div>
    )

}