import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { wingsLogoColor, wingsLogoWhite } from '../assets/images';
import Sizer from '../helpers/Sizer';

const WingsLogo = ({ variant = 'color', height = 32, style }) => {
  const source = variant === 'white' ? wingsLogoWhite : wingsLogoColor;
  const logoHeight = Sizer.vSize(height);
  const logoWidth = Sizer.hSize(height * 3.75);

  return (
    <Image
      source={source}
      style={[styles.logo, { height: logoHeight, width: logoWidth }, style]}
      resizeMode="contain"
    />
  );
};

export default WingsLogo;

const styles = StyleSheet.create({
  logo: {},
});
