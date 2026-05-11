export default function ToolTip({ text }: { text: string }) {
    return (
        <div className="tooltip"> Hola
            <span className="tooltiptext">{text}</span>
        </div>
    );
}