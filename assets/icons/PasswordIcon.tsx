import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { IDefaulIconProps } from "./UserIcon";

const PasswordIcon = ({ color, size }: IDefaulIconProps) => {
  return (
    <Svg width={size || 20} height={size || 20} fill="none" viewBox="0 0 20 20">
      <Path
        fill={color || "#DBDBDB"}
        d="M10 14.167a1.667 1.667 0 100-3.334 1.667 1.667 0 000 3.334m5-7.5a1.667 1.667 0 011.667 1.666v8.334A1.667 1.667 0 0115 18.333H5a1.667 1.667 0 01-1.667-1.666V8.333A1.667 1.667 0 015 6.667h.833V5a4.167 4.167 0 018.334 0v1.667zM10 2.5A2.5 2.5 0 007.5 5v1.667h5V5A2.5 2.5 0 0010 2.5"
      />
    </Svg>
  );
};

export default PasswordIcon;
