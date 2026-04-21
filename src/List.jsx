import { ListItem } from "./ListItem"
export function List(props){
    return(
        <main>
            <ul>
            {props.item.map((item, index) => (
            <ListItem 
                key={item.id} 
                item = {item} />  
            ))}
            </ul>
        </main>
    )
    
}

