import { Still } from "remotion";
import { PaylasimGorseli } from "./PaylasimGorseli";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still id="PaylasimGorseli" component={PaylasimGorseli} width={1200} height={630} />
    </>
  );
};
