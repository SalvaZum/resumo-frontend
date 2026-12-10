import { useState, useEffect, useMemo } from "react"

export function usePagination({ resuemenesFiltrados }){
    const [current, setCurrentPage] = useState(1)
    const RESULTS_PER_PAGE = 8
    const totalPages = Math.ceil(resuemenesFiltrados.length / RESULTS_PER_PAGE)

    useEffect(() => {
        if (current > totalPages) {
            setCurrentPage(1);
        }
    }, [current, totalPages]);

    function onPageChange(page){
        setCurrentPage(page)
    }

    const pagesResults = useMemo(()=>{
        return resuemenesFiltrados.slice(
        (current - 1) * RESULTS_PER_PAGE,
        current * RESULTS_PER_PAGE
        )
    }, [resuemenesFiltrados, current])

    return { current, totalPages, onPageChange, pagesResults }
}