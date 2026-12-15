import type { List_prop } from "../../models/props/List.prop";
import { Card } from "../Card/Card";

export const List = function (props:List_prop) {
    return (
        <div className="list-container">
            {props.zeneszamok.map((zeneszam)=>(
                <Card key={zeneszam.id} zeneszam={zeneszam} setLoadingFunc={props.setLoadingFunc} setErrMessFunc={props.setErrMessFunc}></Card>
            ))}
        </div>
    )
}