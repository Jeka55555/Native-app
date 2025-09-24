import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { IDefaulIconProps } from "./UserIcon";

const MailIcon = ({ color, size }: IDefaulIconProps) => {
  return (
    <Svg width={size || 20} height={size || 20} fill="none" viewBox="0 0 20 20">
      <Path
        fill={color || "#DBDBDB"}
        d="M16.667 3.333H3.333c-.916 0-1.658.75-1.658 1.667l-.008 10c0 .917.75 1.667 1.666 1.667h13.334c.916 0 1.666-.75 1.666-1.667V5c0-.917-.75-1.667-1.666-1.667m0 3.334L10 10.833 3.333 6.667V5L10 9.167 16.667 5z"
      />
    </Svg>
  );
};

export default MailIcon;
