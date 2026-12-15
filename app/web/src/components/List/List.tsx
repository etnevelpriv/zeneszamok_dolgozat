import type { List_prop } from "../../models/props/List.prop";
import { Card } from "../Card/Card";

export const List = function (props: List_prop) {
    return (
        <div className="list-container">
            <div className="row row-cols-2 g-4">
                {props.zeneszamok.map((zeneszam) => (
                    <div className="col" key={zeneszam.id}>
                        <Card  zeneszam={zeneszam} setLoadingFunc={props.setLoadingFunc} setErrMessFunc={props.setErrMessFunc} setSuccMessFunc={props.setSuccMessFunc}></Card>
                    </div>
                ))}
            </div>
        </div>
    )
}