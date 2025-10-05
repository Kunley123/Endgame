import { clsx } from 'clsx'


export default function Languages(props) {
    const wrongGuessCount = props.wrongGuessCount
    const isLanguageLost = props.index < wrongGuessCount

    const className = clsx("chip", isLanguageLost && "lost")
    return (
        //if you dont want to use clsx()
        //className={`chip ${isLanguageLost ? 'lost' : ""}`
        <span className={className}
            style={{ backgroundColor: props.backgroundColor, color: props.color }}>
            {props.name}
        </span>
    )
}