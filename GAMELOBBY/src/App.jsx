import Header from "./components/Header";
import Welcome from "./components/Welcome";
import GameCard from "./components/GameCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
    return (
        <>
            <Header />

            <main>
                <Welcome />

                <section className="games" id="games">
                    <div className="games-heading">
                        <span>GAME COLLECTION</span>
                        <h2>Choose Your Game</h2>
                    </div>

                    <div className="game-container">
                        <GameCard
                            number="01"
                            title="Tic Tac Toe"
                            description="Challenge your strategy and defeat your opponent."
                        />

                        <GameCard
                            number="02"
                            title="Rock Paper Scissors"
                            description="Test your luck and make the winning move."
                        />

                        <GameCard
                            number="03"
                            title="Memory Match"
                            description="Train your memory by matching hidden cards."
                        />
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default App;