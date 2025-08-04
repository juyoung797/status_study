import ColorButton from "./components/ColorButton";
import ColorButtonCLSX from "./components/ColorButtonCLSX";
import ColorButtonCLSX2 from "./components/ColorButtonCLSX2";
import FocusInput from "./components/FocusInput";
import FullStateButton from "./components/FullStateButton";
import GroupHoverCard from "./components/GroupHoverCard";
import HoverButton from "./components/HoverButton";
import PressEffectButton from "./components/PressEffectButton";

const App = () => {
  return (
  <>
    <div className="bg-red-100 min-h-screen flex justify-center items-center">
      {/* <ColorButton /> */}
      {/* <ColorButtonCLSX isPrimary={true}/> */}
      {/* <ColorButtonCLSX isPrimary={false}/> */}
      <div className="bg-red-100 min-h-screen flex justify-center items-center">
      <ColorButtonCLSX2 variant="outline" colorScheme="red" size="sm" isDisabled={true}>
        버튼 A
      </ColorButtonCLSX2>
      <ColorButtonCLSX2 variant="ghost" colorScheme="gray" size="lg">
        버튼 B
      </ColorButtonCLSX2>
      <ColorButtonCLSX2 isDisabled={true}>ColorButtonCLSX2 C</ColorButtonCLSX2>
      <ColorButtonCLSX2 variant="solid" colorScheme="blue" size="lg">
        ColorButtonCLSX2 D
      </ColorButtonCLSX2>
    </div>
      {/* <FocusInput /> */}
      {/* <FullStateButton /> */}
      {/* <GroupHoverCard /> */}
      {/* <HoverButton /> */}
      {/* <PressEffectButton /> */}
    </div>
  </>
  );
};

export default App;