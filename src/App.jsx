import {useContext} from "react";
import {BrowserRouter} from "react-router-dom";

import styles from "./App.module.css";
import {LoadingContext} from "./context/LoadingProvider.jsx";
import NavigationBar from "./components/NavigationBar/NavigationBar.jsx";
import AppRoute from "./routes/AppRoute.jsx";
import Motto from "./components/Motto/Motto.jsx";
import Loading from "./components/Loading/Loading.jsx";

function App () {
  const {isLoading} = useContext(LoadingContext);

  return (
    <>
      {
        // todo wrap with BrowserRouter and render the necessary components
        <div className={styles["app"]}>
          <header className={styles["app__header"]}>
            todo
          </header>

          <main className={styles["app__main"]}>
            todo
          </main>

          <footer className={styles["app__footer"]}>
            todo
          </footer>
        </div>
      }

      {
        // todo render Loading based on its condition
      }
    </>
  );
}

export default App;
