

export function ListItem(props) {
    return (
        <li>
            <h6> {props.item.id}</h6>
            <p>Item: {props.item.value}</p>
        </li>
    );
}