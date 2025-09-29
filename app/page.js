import WelcomeCard from "./components/WelcomeCard";
import TogglePanel from "./components/TogglePanel";
import FormExample from "./components/FormExample";

export default function HomePage() {
  return (
    <>
      <div className="h1">Home</div>
      <div className="grid">
        <WelcomeCard name="Student" />
        <TogglePanel />
        <FormExample />
      </div>
    </>
  );
}
