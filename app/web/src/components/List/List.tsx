import type { List_prop } from "../../models/props/List.prop";

export const List = function (props:List_prop) {
    return (
        <div className="list-container">
            {props.zeneszamok.map((zeneszam)=>(
                
            ))}
        </div>
    )
}