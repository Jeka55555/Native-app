import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { IDefaulIconProps } from "./UserIcon";
const EyeIcon = ({ color, size }: IDefaulIconProps) => {
  return (
    <Svg width={size || 18} height={size || 18} fill="none" viewBox="0 0 18 18">
      <Path
        fill={color || "#DBDBDB"}
        d="M9 6.75a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5m0 6a3.75 3.75 0 110-7.5 3.75 3.75 0 010 7.5m0-9.375C5.25 3.375 2.047 5.707.75 9c1.297 3.293 4.5 5.625 8.25 5.625S15.953 12.293 17.25 9C15.953 5.707 12.75 3.375 9 3.375"
      />
    </Svg>
  );
};

export default EyeIcon;
