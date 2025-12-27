import CounterTitle from "./Components/CounterTitle";
import UserList from "./Components/UserList";
import TimerToggle from "./Components/TimerToggle";
import UserSearch from "./Components/UserSearch";
import CounterAuto from "./Components/CounterAuto";
import SearchUserList from "./Components/SearchUserList";
import ToggleApiData from "./Components/ToggleApiData";
import RandomQuote from "./Components/RandomQuote";



function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Mini Projects 10-12</h1>

      <CounterTitle />
      <UserList />
      <TimerToggle />
      <UserSearch />
      <CounterAuto />
      <SearchUserList />
      <ToggleApiData/>
      <RandomQuote/>
      
      

    </div>
  );
}


export default App;