function Icon(prop){
    return (
        <div className="flex justify-center items-center">
            <p className="text-slate-300 text-4xl">{prop.icon}</p>
            <div className="flex flex-col ms-2 w-35">
                <p className="font-bold text-slate-300">{prop.text} <span className="block font-light text-sm">{prop.subText}</span></p>
            </div>
        </div>
    )
}

export default Icon