declare module 'react-compare-image' {
  import { ComponentType } from 'react';

  interface ReactCompareImageProps {
    leftImage: string;
    rightImage: string;
    leftImageLabel?: string;
    rightImageLabel?: string;
    sliderLineColor?: string;
    sliderLineWidth?: number;
    handleSize?: number;
    hover?: boolean;
    skeleton?: React.ReactNode;
    autoReloadSpan?: number;
    autoReloadSpanMs?: number;
  }

  const ReactCompareImage: ComponentType<ReactCompareImageProps>;
  export default ReactCompareImage;
}
