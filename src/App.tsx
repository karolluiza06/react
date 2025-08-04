import './App.css';
import Greeting from './componentes/Greeting';
import ListContainer from './componentes/ListContainer';
import Countdown from './componentes/Countdown';
import Random from './componentes/Random';
import ToggleText from './componentes/ToggleText';
import CheckText from './componentes/CheckText';

const App = () => {
  return (
    <div className="app-outer">
      <div className="app-container">
        <main className="main-container">
          <section className="section-container">
            <Greeting name="Karol" age={19} />
          </section>

          <section className="section-container">
            <h2 className="section-title">Lista de matérias</h2>
            <ListContainer />
          </section>

          <section className="section-container">
            <Countdown />
          </section>

          <section className="section-container">
            <h2 className="section-title">Sorteador de Números</h2>
            <Random />
          </section>

          <section className="section-container">
            <h2 className="section-title">Texto Alternável</h2>
            <ToggleText />
          </section>

          <section className="section-container">
            <h2 className="section-title">Lista de Tarefas</h2>
            <CheckText />
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;
