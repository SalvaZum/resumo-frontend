function Pagination({ current, totalPages = 10, onPageChange }){
    // CONFIGURACION DATOS PAGINATION
    const pages = Array.from({ length: totalPages}, (_, i) => i + 1)

    const isFirstPage = current === 1
    const isLastPage = current === totalPages

    const stylePrevBtn = isFirstPage ? {PointerEvent: 'none', opacity:'0.5'} : "p-3 w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center"
    const styleNextBtn = isLastPage ? {PointerEvent: 'none', opacity:'0.5'} : "p-3 w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center"


    function handleNext(e){
        e.preventDefault();
        if (!isLastPage){
            onPageChange(current + 1)
        }
    }
    function handlePrev(e){
        e.preventDefault();
        if (!isFirstPage){
            onPageChange(current - 1)
        }
    }
    function handleChangePage(e, page){
        e.preventDefault();
        if (page !== current){
            onPageChange(page)
        }
    }

    return(
        <>
            <ul className="w-full flex justify-center gap-4 mb-10">
                <button onClick={handlePrev} className={stylePrevBtn}>←</button>
                
                {pages.map(page=>(
                    <li key={page} onClick={(e)=>handleChangePage(e, page)} className={page === current ? "p-3 w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center" : "p-3 w-10 h-10 rounded-xl bg-slate-400 text-white flex items-center justify-center"}>{page}</li>
                ))}

                <button onClick={handleNext} className={styleNextBtn}>→</button>
            </ul>
        </>
    )
}
export default Pagination