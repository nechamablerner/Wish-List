// export function ListItem(props){
//     return(
//         <div className = "list-item">
//             <h3>{props.listData.title}</h3>
//         </div>
//     )
// }

// export function ListItem(props) {
//     return (
//         <div>
//             <h6> {props.item.id}</h6>
//             <p>Item: {props.item.value}</p>
//         </div>
//     );
// }

export function ListItem(props) {
    return (
        <li>
            <h6> {props.item.id}</h6>
            <p>Item: {props.item.value}</p>
        </li>
    );
}