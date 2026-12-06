import { useState, useEffect } from "react"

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

    const pagesResults = resuemenesFiltrados.slice(
        (current - 1) * RESULTS_PER_PAGE,
        current * RESULTS_PER_PAGE
    )

    return { current, totalPages, onPageChange, pagesResults }
}