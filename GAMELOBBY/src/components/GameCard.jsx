function GameCard({ title, description, number }) {
    return (
        <article className="game-card">
            <span className="game-number">{number}</span>

            <div>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>

            <button>Play Game</button>
        </article>
    );
}

export default GameCard;