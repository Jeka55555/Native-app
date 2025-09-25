import * as React from "react";
import Svg, { Circle, Path } from "react-native-svg";

const VerificationIcon = () => {
  return (
    <Svg width={122} height={122} viewBox="0 0 122 122" fill="none">
      <Circle cx={61} cy={61} r={61} fill="#60B5FA" fillOpacity={0.16} />
      <Circle cx={61} cy={61} r={46} fill="#60B5FA" />
      <Path
        d="M61 68.5a3 3 0 100-6 3 3 0 000 6zM70 55a3 3 0 013 3v15a3 3 0 01-3 3H52a3 3 0 01-3-3V58a3 3 0 013-3h1.5v-3a7.5 7.5 0 0115 0v3H70zm-9-7.5a4.5 4.5 0 00-4.5 4.5v3h9v-3a4.5 4.5 0 00-4.5-4.5z"
        fill="#fff"
      />
    </Svg>
  );
};

export default VerificationIcon;
