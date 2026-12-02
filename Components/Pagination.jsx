
import { Button } from '@mui/material';

export default function Pagination({currentPage, totalPage, setCurrentPage}) {
    

    return (
        <>
            <Button disabled={currentPage===1} onClick={()=>setCurrentPage(currentPage-1) } >Previous</Button>
            <h1>Page:{currentPage} out of {totalPage} </h1>
            <Button disabled={currentPage===totalPage} onClick={()=>setCurrentPage(currentPage+1)}>Next</Button>
        </>
    )

}