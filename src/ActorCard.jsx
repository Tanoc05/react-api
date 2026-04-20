function ActorCard(props){

    return (
        <>
            <div className="w-[350px] rounded-md bg-slate-600 text-white text-center p-5">
                <p id="nome" className="mb-2 text-lg">{props.actor.name}</p>
                <div className="flex flex-col gap-2 items-center">
                    <img className="rounded-sm w-48 h-72 object-cover" src={props.actor.image} alt="" />
                    <div className="flex gap-3">
                        <span>{props.actor.birth_year}</span>
                        <span>{props.actor.nationality}</span>
                    </div>
                    <p className="text-sm">{props.actor.biography}</p>
                    <div className="text-red-400">

                        <p className="font-bold">Known Forå</p>
                        <p>{props.actor.known_for ? props.actor.known_for : props.actor.most_famous_movies}</p>
                    </div>
                    <div className="text-amber-300">
                        <p>Awards</p>
                        <div className="flex gap-2">
                            {props.actor.awards.map(aw => (
                            <span>{aw}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ActorCard;