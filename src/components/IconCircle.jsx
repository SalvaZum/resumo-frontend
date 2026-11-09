function IconCircle(prop){
    return(
        <div className="w-full md:w-23 flex flex-col justify-center items-center">
            <p className="text-white text-2xl flex justify-center items-center bg-indigo-950 border border-indigo-700 w-20 h-20 rounded-full">{prop.icon}</p>
            <p className="text-white font-bold text-sm my-2">{prop.text}</p>
            <p className="text-sm text-slate-400">{prop.subtext}</p>
        </div>
    )
}
export default IconCircle