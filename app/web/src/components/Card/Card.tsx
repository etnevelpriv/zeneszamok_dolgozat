import type { Card_prop } from "../../models/props/Card.prop";

export const Card = function (props: Card_prop) {
    return (
        <div className="card">
            <div className="card-body">
                <h5 className="card-title">{props.zeneszam.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{props.zeneszam.artist}</h6>
                <p className="card-text">Lejatszasok szama: {props.zeneszam.plays}</p>
                <p className="card-text">Korszak: {props.zeneszam.releaseYear < 2000 ? "OldSchool" : "NewSchool"}</p>
                <p className="card-text">Magyar: {props.zeneszam.releaseYear ? "Igen" : "Nem"}</p>
                <button onClick={(e)=>{
                    
                }} className="btn btn-primary">Magyarság allitasa</button>
                <button className="btn btn-secondary">Lejatszas novelese</button>
                <button className="btn btn-secondary">Lejatszas csokkentese</button>
            </div>
        </div>
    )
}