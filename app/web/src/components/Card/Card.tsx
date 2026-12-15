import type { Card_prop } from "../../models/props/Card.prop";

export const Card = function (props: Card_prop) {
    return (
        <div className="card">
            <div className="card-body">
                <h5 className="card-title">{props.zeneszam.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{props.zeneszam.artist}</h6>
                <p className="card-text">Lejatszasok szama: {props.zeneszam.plays}</p>
                <p className="card-text">Korszak: {props.zeneszam.releaseYear < 2000 ? "OldSchool" : "NewSchool"}</p>
                <p className="card-text">Magyar: {props.zeneszam.isHungarian ? "Igen" : "Nem"}</p>
                <button onClick={async () => {
                    try {
                        props.setLoadingFunc(true)
                        const magyarsag = !props.zeneszam.isHungarian
                        const rawResp = await fetch(`http://localhost:3000/zeneszamok/${props.zeneszam.id}`, {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                isHungarian: magyarsag
                            })
                        })
                        if (!rawResp.ok) {
                            throw new Error("Hiba történt a magyarsag beallitasa soran.")
                        }
                        props.setSuccMessFunc("Sikeres magyarsag modositas")
                    } catch (err: Error | any) {
                        err.message ? props.setErrMessFunc(err.message) : props.setErrMessFunc("Ismeretlen hiba történt")
                    } finally {
                        props.setLoadingFunc(false)
                    }
                }} className="btn btn-primary">Magyarság allitasa</button>
                <button onClick={async () => {
                    try {
                        console.log("elkezdodott")
                        props.setLoadingFunc(true)
                        const lejatszasokSzama = props.zeneszam.plays + 1
                        const rawResp = await fetch(`http://localhost:3000/zeneszamok/${props.zeneszam.id}`, {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                plays: lejatszasokSzama
                            })
                        })
                        if (!rawResp.ok) {
                            throw new Error("Hiba történt a lejatszasok szamanak novelese soran.")
                        }
                        props.setSuccMessFunc("Sikeres lejatszas noveles")

                    } catch (err: Error | any) {
                        console.log("hiba")
                        err.message ? props.setErrMessFunc(err.message) : props.setErrMessFunc("Ismeretlen hiba történt")
                    } finally {
                        props.setLoadingFunc(false)
                    }
                }} className="btn btn-secondary">Lejatszas novelese</button>
                <button onClick={async () => {
                    try {
                        props.setLoadingFunc(true)
                        const lejatszasokSzama = props.zeneszam.plays - 1
                        const rawResp = await fetch(`http://localhost:3000/zeneszamok/${props.zeneszam.id}`, {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                plays: lejatszasokSzama
                            })
                        })
                        if (!rawResp.ok) {
                            throw new Error("Hiba történt a lejatszasok szamanak csokkentese soran.")
                        }
                        props.setSuccMessFunc("Sikeres lejatszas csokkentes")
                    } catch (err: Error | any) {
                        err.message ? props.setErrMessFunc(err.message) : props.setErrMessFunc("Ismeretlen hiba történt")
                    } finally {
                        props.setLoadingFunc(false)
                    }
                }} className="btn btn-secondary">Lejatszas csokkentese</button>
            </div>
        </div>
    )
}