interface HangmanFigureProps {
    mistakes: number;
}

const HEAD = <circle cx ="150" cy="90" r = "20" stroke="black" strokeWidth="4" fill="none" key="head"/>;
const BODY = <line x1="150" y1="110" x2="150" y2="170" stroke="black" strokeWidth="4" key="body"/>;
const LEFT_ARM = <line x1="150" y1="130" x2="110" y2="160" stroke="black" strokeWidth="4" key="left-arm"/>;
const RIGHT_ARM = <line x1="150" y1="130" x2="190" y2="160" stroke="black" strokeWidth="4" key="right-arm"/>;
const LEFT_LEG = <line x1="150" y1="170" x2="110" y2="220" stroke="black" strokeWidth="4" key="left-leg"/>;
const RIGHT_LEG = <line x1="150" y1="170" x2="190" y2="220" stroke="black" strokeWidth="4" key="right-leg"/>;

const BODY_PARTS =[HEAD,BODY,LEFT_ARM,RIGHT_ARM,LEFT_LEG,RIGHT_LEG];

export default function HangmanFigure({mistakes}: HangmanFigureProps) {
    return (
        <div className="flex justify-center mb-2">
            <svg height="250" width="200" className="bg-transparent">
                <line x1="10" y1="240" x2 ="90" y2 = "240" stroke="black" strokeWidth="6"/>
                <line x1="50" y1="240" x2 ="50" y2 = "20" stroke="black" strokeWidth="6"/>
                <line x1="50" y1="20" x2 ="150" y2 = "20" stroke="black" strokeWidth="6"/>
                <line x1="150" y1="20" x2 ="150" y2 = "70" stroke="black" strokeWidth="6"/>
                {BODY_PARTS.slice(0,mistakes)}
            </svg>
            </div>
    );
}
